import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { chromium } from "playwright";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");
const distDir = path.resolve(rootDir, "dist");
const sitemapPath = path.resolve(rootDir, "public", "sitemap.xml");

// Helper to wait
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  console.log("Starting static prerendering...");

  // 1. Read sitemap to find all URLs
  if (!fs.existsSync(sitemapPath)) {
    console.error("sitemap.xml not found! Skipping prerendering.");
    return;
  }
  const sitemapContent = fs.readFileSync(sitemapPath, "utf-8");
  const locRegex = /<loc>(https:\/\/www\.autonxt\.in[^<]+)<\/loc>/g;
  const urls = [];
  let match;
  while ((match = locRegex.exec(sitemapContent)) !== null) {
    urls.push(match[1]);
  }

  // Always include home page even if match misses
  if (!urls.includes("https://www.autonxt.in")) {
    urls.unshift("https://www.autonxt.in");
  }

  if (urls.length === 0) {
    console.log("No URLs found in sitemap.xml to prerender.");
    return;
  }
  console.log(`Found ${urls.length} URLs in sitemap.xml`);

  // 2. Start express server to serve built files
  const app = express();
  app.use(express.static(distDir));

  // Single Page Application routing fallback for the static server
  app.use((req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });

  const port = 3002;
  const server = app.listen(port, async () => {
    console.log(`Prerender server running on http://localhost:${port}`);

    // 3. Launch headless browser
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    for (const originUrl of urls) {
      const urlObj = new URL(originUrl);
      const relativePath = urlObj.pathname;
      const targetUrl = `http://localhost:${port}${relativePath}`;
      
      console.log(`Prerendering: ${relativePath} (${targetUrl})`);

      try {
        await page.goto(targetUrl, { waitUntil: "networkidle" });
        // Let any final client-side React rendering/mounting finish
        await sleep(1500);

        // Fetch fully rendered HTML content
        const html = await page.content();

        // Make CSS non-render-blocking
        let modifiedHtml = html;
        const cssRegex = /<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g;
        modifiedHtml = modifiedHtml.replace(cssRegex, (match, href) => {
          return `<link rel="preload" href="${href}" as="style"><link rel="stylesheet" href="${href}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${href}"></noscript>`;
        });

        // 4. Write back to file system
        let outputFilePath;
        if (relativePath === "/" || relativePath === "") {
          outputFilePath = path.join(distDir, "index.html");
        } else {
          const folderPath = path.join(distDir, relativePath);
          if (!fs.existsSync(folderPath)) {
            fs.mkdirSync(folderPath, { recursive: true });
          }
          outputFilePath = path.join(folderPath, "index.html");
        }

        fs.writeFileSync(outputFilePath, modifiedHtml, "utf-8");
        console.log(`Saved: ${outputFilePath}`);
      } catch (err) {
        console.error(`Failed to prerender: ${relativePath}`, err);
      }
    }

    // Clean up
    await browser.close();
    server.close(() => {
      console.log("Prerender server closed. Prerendering complete!");
      process.exit(0);
    });
  });
}

run().catch((err) => {
  console.error("Prerendering failed:", err);
  process.exit(1);
});
