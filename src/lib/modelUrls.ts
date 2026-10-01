/**
 * Centralized resolver for 3D model (.glb) assets.
 * Models are synced from Google Drive via `scripts/download-3d-models.mjs`
 * and kept in .gitignore so they never bloat Bitbucket.
 */

export function getModelUrl(src: string): string {
  // Always serve local/cached same-origin /3dmodel/<model>.glb for instant load and zero CORS errors
  return src;
}
