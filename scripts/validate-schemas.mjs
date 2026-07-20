import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, "../dist");

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach((f) => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      callback(dirPath);
    }
  });
}

console.log("Starting automated Schema.org JSON-LD graph validation...");

let hasErrors = false;
const htmlFiles = [];

if (!fs.existsSync(distDir)) {
  console.error(`Dist directory "${distDir}" not found! Make sure you build and prerender first.`);
  process.exit(1);
}

walkDir(distDir, (filePath) => {
  if (filePath.endsWith(".html")) {
    htmlFiles.push(filePath);
  }
});

console.log(`Found ${htmlFiles.length} HTML files to validate.`);

htmlFiles.forEach((filePath) => {
  const relativePath = path.relative(distDir, filePath);
  const content = fs.readFileSync(filePath, "utf-8");

  // Regex to extract schema JSON-LD script
  const schemaMatch = content.match(/<script\s+[^>]*id=["']seo-schema-script["'][^>]*>([\s\S]*?)<\/script>/i);
  if (!schemaMatch) {
    // Some pages might not have schemas (e.g., simple admin/fallback pages), but main ones should.
    // If it has no schema, just continue.
    return;
  }

  const rawJson = schemaMatch[1].trim();
  if (!rawJson) {
    console.error(`❌ [${relativePath}] Schema script block is empty!`);
    hasErrors = true;
    return;
  }

  let graphData;
  try {
    graphData = JSON.parse(rawJson);
  } catch (err) {
    console.error(`❌ [${relativePath}] Failed to parse JSON-LD schema:`, err.message);
    hasErrors = true;
    return;
  }

  // 1. Root structure validation
  if (graphData["@context"] !== "https://schema.org") {
    console.error(`❌ [${relativePath}] Root context must be "https://schema.org"`);
    hasErrors = true;
  }

  if (!Array.isArray(graphData["@graph"])) {
    console.error(`❌ [${relativePath}] Root element must contain a "@graph" array`);
    hasErrors = true;
    return;
  }

  const graph = graphData["@graph"];
  const definedIds = new Set();
  const referencedIds = new Set();

  // Helper to recursively scan definitions and references
  function scanGraph(obj) {
    if (!obj || typeof obj !== "object") return;
    if (Array.isArray(obj)) {
      obj.forEach(scanGraph);
      return;
    }

    // Check if it's a definition
    if (obj["@type"] && obj["@id"]) {
      definedIds.add(obj["@id"]);
    } else if (obj["@id"] && !obj["@type"]) {
      // It's a reference
      referencedIds.add(obj["@id"]);
    }

    // Recurse into properties
    for (const key in obj) {
      if (key !== "@id" && key !== "@type") {
        scanGraph(obj[key]);
      }
    }
  }

  // 2. Scan entities
  graph.forEach((entity, index) => {
    const type = entity["@type"];
    const id = entity["@id"];

    if (!type) {
      console.error(`❌ [${relativePath}] Entity at index ${index} is missing "@type"`);
      hasErrors = true;
    }

    if (id) {
      if (definedIds.has(id)) {
        console.error(`❌ [${relativePath}] Duplicate "@id" definition found: "${id}"`);
        hasErrors = true;
      }
      definedIds.add(id);
    }

    // Check Organization specific fields
    if (type === "Organization") {
      if (!entity.name) {
        console.error(`❌ [${relativePath}] Organization schema is missing "name"`);
        hasErrors = true;
      }
      if (!entity.url) {
        console.error(`❌ [${relativePath}] Organization schema is missing "url"`);
        hasErrors = true;
      }
      // Check for placeholder social links in organization
      if (entity.sameAs) {
        entity.sameAs.forEach((url) => {
          if (url === "https://x.com" || url === "https://instagram.com") {
            console.error(`❌ [${relativePath}] Organization contains placeholder sameAs link: "${url}"`);
            hasErrors = true;
          }
        });
      }
    }

    // Check LocalBusiness specific fields
    if (type === "AutomotiveBusiness") {
      if (entity.parentOrganization && entity.parentOrganization["@id"] !== "https://www.autonxt.in/#organization") {
        console.error(`❌ [${relativePath}] AutomotiveBusiness parentOrganization must point to "#organization"`);
        hasErrors = true;
      }
    }

    // Check WebPage specific fields
    if (type === "WebPage" || type === "AboutPage" || type === "ContactPage" || type === "CollectionPage") {
      if (entity.isPartOf && entity.isPartOf["@id"] !== "https://www.autonxt.in/#website") {
        console.error(`❌ [${relativePath}] WebPage isPartOf must point to "#website"`);
        hasErrors = true;
      }
      if (entity.publisher && entity.publisher["@id"] !== "https://www.autonxt.in/#organization") {
        console.error(`❌ [${relativePath}] WebPage publisher must point to "#organization"`);
        hasErrors = true;
      }
    }

    // Check Product specific fields
    if (type === "Product") {
      if (entity.brand && entity.brand["@id"] !== "https://www.autonxt.in/#brand") {
        console.error(`❌ [${relativePath}] Product brand must point to "#brand"`);
        hasErrors = true;
      }
      if (entity.manufacturer && entity.manufacturer["@id"] !== "https://www.autonxt.in/#organization") {
        console.error(`❌ [${relativePath}] Product manufacturer must point to "#organization"`);
        hasErrors = true;
      }
    }

    // Extract all definitions and references recursively from the entity properties
    for (const key in entity) {
      if (key !== "@id" && key !== "@type") {
        scanGraph(entity[key]);
      }
    }
  });

  // 3. Reference validation
  // Verify all @id references point to defined nodes, except for global base URLs and stable global fragments
  const allowedExternalIds = new Set([
    "https://www.autonxt.in",
    "https://www.autonxt.in/",
    "https://www.autonxt.in/#organization",
    "https://www.autonxt.in/#website",
    "https://www.autonxt.in/#localbusiness",
    "https://www.autonxt.in/#brand",
    "https://www.autonxt.in/#logo",
    "https://www.autonxt.in/#person/kaustubh-dhonde",
    "https://www.autonxt.in/#person/pankaj-goyal",
    "https://schema.org/InStock",
    "https://schema.org/PreOrder",
    "https://schema.org/OutOfStock"
  ]);

  referencedIds.forEach((refId) => {
    if (!definedIds.has(refId) && !allowedExternalIds.has(refId)) {
      // Allow external URLs if they belong to outer domains or pages not in current graph, but flag local fragment mismatches
      if (refId.startsWith("https://www.autonxt.in") && refId.includes("#") && !definedIds.has(refId)) {
        console.error(`❌ [${relativePath}] Broken local fragment @id reference found: "${refId}"`);
        hasErrors = true;
      }
    }
  });
});

if (hasErrors) {
  console.error("❌ Schema.org JSON-LD Graph Validation FAILED with errors.");
  process.exit(1);
} else {
  console.log("✅ Schema.org JSON-LD Graph Validation passed successfully with 0 errors!");
  process.exit(0);
}
