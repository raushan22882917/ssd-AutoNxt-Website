import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import fs from "fs";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";

const glbMimePlugin = (): Plugin => ({
  name: "glb-mime-type-plugin",
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url && req.url.endsWith(".glb")) {
        const filePath = path.join(__dirname, "dist", req.url.split("?")[0]);
        if (fs.existsSync(filePath)) {
          res.setHeader("Content-Type", "model/gltf-binary");
          return fs.createReadStream(filePath).pipe(res);
        }
      }
      next();
    });
  },
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url && req.url.endsWith(".glb")) {
        const filePath = path.join(__dirname, "public", req.url.split("?")[0]);
        if (fs.existsSync(filePath)) {
          res.setHeader("Content-Type", "model/gltf-binary");
          return fs.createReadStream(filePath).pipe(res);
        }
      }
      next();
    });
  }
});

export default defineConfig({
  assetsInclude: ["**/*.glb", "**/*.gltf"],
  plugins: [
    react(),
    tailwindcss(),
    glbMimePlugin(),
    // Auto-compresses all images at production build time
    ViteImageOptimizer({
      jpg:  { quality: 80 },
      jpeg: { quality: 80 },
      png:  { quality: 80 },
      webp: { quality: 82 },
      svg: {
        plugins: [
          { name: 'preset-default' },
          'removeViewBox',
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      "@assets": path.resolve(__dirname, "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(__dirname),
  build: {
    outDir: path.resolve(__dirname, "dist"),
    emptyOutDir: true,
    chunkSizeWarningLimit: 1000,
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-motion": ["framer-motion"],
          "vendor-query": ["@tanstack/react-query"],
          "vendor-ui": ["@radix-ui/react-dialog", "@radix-ui/react-select", "@radix-ui/react-tooltip"],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
    allowedHosts: [".ngrok-free.app"],
    proxy: {
      "/api/n8n-chat": {
        target: "https://autonxt.app.n8n.cloud",
        changeOrigin: true,
        secure: true,
        rewrite: (p) =>
          p.replace(
            /^\/api\/n8n-chat/,
            "/webhook/1b0b4ec9-24d5-40e0-aced-f9d107f81a86/chat"
          ),
      },
      "/api/n8n-form-callback": {
        target: "https://autonxt.app.n8n.cloud",
        changeOrigin: true,
        secure: true,
        rewrite: (p) => p.replace(/^\/api\/n8n-form-callback/, "/webhook/autonxt-form-callback"),
      },
      "/api/n8n-schedule-meeting": {
        target: "https://autonxt.app.n8n.cloud",
        changeOrigin: true,
        secure: true,
        rewrite: (p) =>
          p.replace(/^\/api\/n8n-schedule-meeting/, "/webhook/autonxt-schedule-meeting"),
      },
      "/api/n8n-session-report": {
        target: "https://autonxt.app.n8n.cloud",
        changeOrigin: true,
        secure: true,
        rewrite: (p) =>
          p.replace(/^\/api\/n8n-session-report/, "/webhook/autonxt-session-report"),
      },
    },
  },
  preview: {
    port: 4173,
    host: true,
  },
});
