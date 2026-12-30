/**
 * Generates one tractor image per AutoNxt model from the same base photo:
 * the old hood decal is erased and the model name is re-drawn in the same place
 * and perspective. Output: public/images/products/models/<slug>.webp (+ .png for PDFs).
 *
 *   node scripts/generate-model-images.mjs            all models
 *   node scripts/generate-model-images.mjs H55C2      only the named ones
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = path.join(root, "public/images/products/h55c2.png"); // 2000×1414, transparent bg
const OUT = path.join(root, "public/images/products/models");

const MODELS = ["X45H2", "X45C2", "X55C2", "X55S2", "X55S4", "X27V4", "X42C2", "X42V2", "H55C2"]
  .filter((name) => process.argv.length < 3 || process.argv.includes(name));

// Region of the old "X25H4" decal on the base image.
const BOX = { x0: 960, y0: 645, x1: 1115, y1: 730 };

const { data, info } = await sharp(BASE).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: C } = info;
const px = (x, y) => (y * W + x) * C;

// 1. Mask = whitish decal pixels in the box, dilated.
const mask = new Uint8Array(W * H);
for (let y = BOX.y0; y < BOX.y1; y++) {
  for (let x = BOX.x0; x < BOX.x1; x++) {
    const i = px(x, y);
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    if (r > 140 && g > 170 && b > 200) mask[y * W + x] = 1; // light, desaturated-blue → text
  }
}
const R = 4;
const dil = new Uint8Array(W * H);
for (let y = BOX.y0 - R; y < BOX.y1 + R; y++)
  for (let x = BOX.x0 - R; x < BOX.x1 + R; x++) {
    if (!mask[y * W + x]) continue;
    for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) dil[(y + dy) * W + x + dx] = 1;
  }

// 2. Inpaint: average of nearest clean pixel left/right and up/down (panel is a smooth gradient).
const clean = Buffer.from(data);
const nearest = (x, y, dx, dy) => {
  for (let k = 1; k < 40; k++) {
    const xx = x + dx * k, yy = y + dy * k;
    if (xx < 0 || yy < 0 || xx >= W || yy >= H) return null;
    if (!dil[yy * W + xx]) {
      const i = px(xx, yy);
      return { r: data[i], g: data[i + 1], b: data[i + 2], d: k };
    }
  }
  return null;
};
for (let y = BOX.y0 - R; y < BOX.y1 + R; y++) {
  for (let x = BOX.x0 - R; x < BOX.x1 + R; x++) {
    if (!dil[y * W + x]) continue;
    const ns = [nearest(x, y, -1, 0), nearest(x, y, 1, 0), nearest(x, y, 0, -1), nearest(x, y, 0, 1)].filter(Boolean);
    if (!ns.length) continue;
    let wr = 0, wg = 0, wb = 0, ws = 0;
    for (const n of ns) {
      const w = 1 / n.d;
      wr += n.r * w; wg += n.g * w; wb += n.b * w; ws += w;
    }
    const i = px(x, y);
    clean[i] = wr / ws; clean[i + 1] = wg / ws; clean[i + 2] = wb / ws;
  }
}
const cleanPng = await sharp(clean, { raw: { width: W, height: H, channels: C } }).png().toBuffer();
fs.mkdirSync(OUT, { recursive: true });
await sharp(cleanPng).toFile(path.join(OUT, "_clean.png"));

// 3. Draw the new name with the same perspective as the original decal.
const decal = (name) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <g transform="matrix(1 -0.24 -0.23 1 975 717)">
    <text x="0" y="0" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="300"
          font-size="43" letter-spacing="1" fill="#ffffff" fill-opacity="0.93">${name}</text>
  </g>
</svg>`;

for (const name of MODELS) {
  const slug = name.toLowerCase();
  const composed = await sharp(cleanPng).composite([{ input: Buffer.from(decal(name)) }]).png().toBuffer();
  await sharp(composed).trim().toFile(path.join(OUT, `${slug}.png`));
  await sharp(composed).trim().resize({ width: 1200 }).webp({ quality: 85 }).toFile(path.join(OUT, `${slug}.webp`));
  console.log("generated", slug);
}
fs.rmSync(path.join(OUT, "_clean.png"));
