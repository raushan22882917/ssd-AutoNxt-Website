/**
 * Exports the digital brochure of every model to a PDF (one page of the book per page).
 * Needs the site running (dev or preview):
 *
 *   npx vite --port 5199 &
 *   node scripts/export-brochures.mjs http://localhost:5199           all languages
 *   node scripts/export-brochures.mjs http://localhost:5199 hi mr te  only these
 */
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = process.argv[2] || "http://localhost:5199";
const slugs = ["x45h2", "x45c2", "x55c2", "x55s2", "x55s4", "x27v4", "x42c2", "x42v2"];
const langs = process.argv.length > 3 ? process.argv.slice(3) : ["en", "hi", "mr", "te"];
const outDir = path.join(root, "public/brochures");
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || "chrome" });
await Promise.all(langs.map(async (lang) => {
  const context = await browser.newContext({ viewport: { width: 560, height: 760 } });
  // Chrome stores WebP pictures uncompressed in a PDF but keeps JPEG as it is, so photos are handed over as JPEG
  await context.route("**/images/**/*.webp", async (route) => {
    const file = path.join(root, "public", decodeURIComponent(new URL(route.request().url()).pathname));
    const image = sharp(file).resize({ width: 1120, withoutEnlargement: true });
    const { hasAlpha } = await sharp(file).metadata();
    await (hasAlpha
      ? route.fulfill({ contentType: "image/png", body: await image.resize({ width: 800 }).png().toBuffer() })
      : route.fulfill({ contentType: "image/jpeg", body: await image.jpeg({ quality: 80, mozjpeg: true }).toBuffer() }));
  });
  const page = await context.newPage();
  for (const slug of slugs) {
    await page.goto(`${base}/product/brochure/${slug}?print=1&lang=${lang}`, { waitUntil: "networkidle" });
    await page.waitForSelector("[data-page]");
    await page.waitForFunction((l) => document.documentElement.lang === l, lang);
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))]));
    await page.waitForTimeout(600);
    const file = path.join(outDir, `AutoNxt-${slug.toUpperCase()}-Brochure${lang === "en" ? "" : `-${lang}`}.pdf`);
    await page.pdf({ path: file, width: "560px", height: "760px", printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    console.log("wrote", path.relative(root, file));
  }
}));
await browser.close();
