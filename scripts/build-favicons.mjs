import fs from "fs";
import path from "path";
import sharp from "sharp";

const publicDir = path.resolve("public");
const artifactsDir = "C:\\Users\\rk170\\.gemini\\antigravity-ide\\brain\\833c13cd-57d6-4baa-9aac-c4ededf1cb14";

async function generateFavicons() {
  const blackLogoBuf = fs.readFileSync(path.join(publicDir, "small-logo-black.png"));

  // Crop top & bottom bars from PNG to isolate pure circular emblem
  const blackCropped = await sharp(blackLogoBuf).extract({ left: 100, top: 40, width: 1187, height: 1187 }).png().toBuffer();

  const blackBase64 = blackCropped.toString("base64");

  // Pure White Circle Badge with NO extra outer circle stroke
  const universalSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <circle cx="256" cy="256" r="248" fill="#ffffff" />
  <image href="data:image/png;base64,${blackBase64}" x="32" y="32" width="448" height="448" />
</svg>`;

  fs.writeFileSync(path.join(publicDir, "favicon.svg"), universalSvg);

  // Rasterize 512x512 PNG with clean white circle badge
  const universal512 = await sharp(Buffer.from(universalSvg)).resize(512, 512).png().toBuffer();

  // Export ALL favicon sizes including 64x64 and 96x96
  fs.writeFileSync(path.join(publicDir, "favicon-512.png"), universal512);
  await sharp(universal512).resize(192, 192).toFile(path.join(publicDir, "favicon-192.png"));
  await sharp(universal512).resize(180, 180).toFile(path.join(publicDir, "apple-touch-icon.png"));
  await sharp(universal512).resize(96, 96).toFile(path.join(publicDir, "favicon-96.png"));
  await sharp(universal512).resize(64, 64).toFile(path.join(publicDir, "favicon-64.png"));
  await sharp(universal512).resize(48, 48).toFile(path.join(publicDir, "favicon-48.png"));
  await sharp(universal512).resize(32, 32).toFile(path.join(publicDir, "favicon-32x32.png"));
  await sharp(universal512).resize(16, 16).toFile(path.join(publicDir, "favicon-16x16.png"));
  await sharp(universal512).resize(32, 32).toFile(path.join(publicDir, "favicon.ico"));

  console.log("Successfully generated all favicon sizes including favicon-64.png and favicon-96.png!");
}

generateFavicons().catch(console.error);
