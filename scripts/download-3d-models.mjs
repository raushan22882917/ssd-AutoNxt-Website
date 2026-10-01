import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MODELS_DIR = path.join(__dirname, "../public/3dmodel");

const DRIVE_MODELS = {
  "battery.glb": "1HLdqLQjJeMUHuzyzY_22OZXDfZSUEl6C",
  "bucket.glb":  "1o507ZrSE6oL9lLZSPpw-5Y0jM4zqSUN6",
  "catcher.glb": "19g5OVvaK00DmkEFBZQJYGXqDg7vT8J1g",
  "h55c2.glb":   "1xWbPQncVoC_TW1z11ejEkAJLMVtQVMAI",
  "loader.glb":  "17CtGYFE5Rz3TauUE3HnCYV4cIuYwKTro",
  "motor.glb":   "118Vtp0N_JsngB-YoisI2bN1MRAdFSEyA",
  "x45.glb":     "1d-4e6cB2R2DPBby70LS5UkqFYc_uoVSX",
  "x45h2.glb":   "1R1cPyYJRyqL7vx3LnSDohwIMd2LnRKWA",
};

if (!fs.existsSync(MODELS_DIR)) {
  fs.mkdirSync(MODELS_DIR, { recursive: true });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302 || res.statusCode === 303) {
        return downloadFile(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: status code ${res.statusCode}`));
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on("finish", () => {
        file.close(resolve);
      });
      file.on("error", (err) => {
        fs.unlink(dest, () => reject(err));
      });
    }).on("error", reject);
  });
}

async function syncModels() {
  console.log("Checking and syncing 3D models from Google Drive...");
  for (const [filename, fileId] of Object.entries(DRIVE_MODELS)) {
    const filePath = path.join(MODELS_DIR, filename);
    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1000000) {
      console.log(`✓ ${filename} already exists (${(fs.statSync(filePath).size / 1024 / 1024).toFixed(2)} MB), skipping.`);
      continue;
    }
    console.log(`⬇ Downloading ${filename} from Google Drive...`);
    const url = `https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`;
    try {
      await downloadFile(url, filePath);
      console.log(`✓ ${filename} successfully downloaded.`);
    } catch (err) {
      console.error(`✗ Error downloading ${filename}:`, err.message);
    }
  }
  console.log("3D models sync complete.");
}

syncModels();
