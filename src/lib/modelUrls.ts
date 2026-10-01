/**
 * Centralized mapping for 3D model (.glb) assets.
 * Serves 3D models from Google Drive cloud storage with full CORS support (CORS=*),
 * keeping the Git repository lightweight (< 50MB) and avoiding Bitbucket storage limits.
 */

export const REMOTE_MODEL_URLS: Record<string, string> = {
  "/3dmodel/battery.glb": "https://drive.usercontent.google.com/download?id=1HLdqLQjJeMUHuzyzY_22OZXDfZSUEl6C&export=download&confirm=t",
  "/3dmodel/bucket.glb":  "https://drive.usercontent.google.com/download?id=1o507ZrSE6oL9lLZSPpw-5Y0jM4zqSUN6&export=download&confirm=t",
  "/3dmodel/catcher.glb": "https://drive.usercontent.google.com/download?id=19g5OVvaK00DmkEFBZQJYGXqDg7vT8J1g&export=download&confirm=t",
  "/3dmodel/h55c2.glb":   "https://drive.usercontent.google.com/download?id=1xWbPQncVoC_TW1z11ejEkAJLMVtQVMAI&export=download&confirm=t",
  "/3dmodel/loader.glb":  "https://drive.usercontent.google.com/download?id=17CtGYFE5Rz3TauUE3HnCYV4cIuYwKTro&export=download&confirm=t",
  "/3dmodel/motor.glb":   "https://drive.usercontent.google.com/download?id=118Vtp0N_JsngB-YoisI2bN1MRAdFSEyA&export=download&confirm=t",
  "/3dmodel/x45.glb":     "https://drive.usercontent.google.com/download?id=1d-4e6cB2R2DPBby70LS5UkqFYc_uoVSX&export=download&confirm=t",
  "/3dmodel/x45h2.glb":   "https://drive.usercontent.google.com/download?id=1R1cPyYJRyqL7vx3LnSDohwIMd2LnRKWA&export=download&confirm=t",
};

/**
 * Resolves a model path to its external cloud Google Drive URL if configured,
 * or falls back to the local path.
 */
export function getModelUrl(src: string): string {
  if (REMOTE_MODEL_URLS[src]) {
    return REMOTE_MODEL_URLS[src];
  }

  // Also match without leading slash or filename only
  const normalized = src.startsWith("/") ? src : `/${src}`;
  if (REMOTE_MODEL_URLS[normalized]) {
    return REMOTE_MODEL_URLS[normalized];
  }

  return src;
}
