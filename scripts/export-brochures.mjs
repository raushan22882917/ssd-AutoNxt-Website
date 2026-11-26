/**
 * Exports the digital brochure of every model to a PDF (one slide per page).
 * Needs the site running (dev or preview):
 *
 *   npx vite --port 5199 &
 *   node scripts/export-brochures.mjs http://localhost:5199
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = process.argv[2] || "http://localhost:5199";
const slugs = ["x45h2", "x45c2", "x55c2", "x55s2", "x55s4", "x27v4", "x42c2", "x42v2"];
const outDir = path.join(root, "public/brochures");
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || "chrome" });
const page = await browser.newPage({ viewport: { width: 1123, height: 794 } });
for (const slug of slugs) {
  await page.goto(`${base}/product/brochure/${slug}?print=1`, { waitUntil: "networkidle" });
  await page.waitForSelector("[data-slide]");
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
  await page.waitForTimeout(600);
  const file = path.join(outDir, `AutoNxt-${slug.toUpperCase()}-Brochure.pdf`);
  await page.pdf({ path: file, width: "1123px", height: "794px", printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  console.log("wrote", path.relative(root, file));
}
await browser.close();
