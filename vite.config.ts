import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  build: {
    target: isSsrBuild ? "es2022" : "modules", // the prerender step runs in Node
    manifest: true, // read by scripts/prerender.mjs
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            // Code every page uses goes in two files; each page's own content stays separate.
            manualChunks(id) {
              if (/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return "motion";
              if (/node_modules\/lucide-react\/|\/src\/(components|lib)\//.test(id)) return "shared";
            },
          },
        },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
