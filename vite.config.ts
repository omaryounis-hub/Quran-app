import { defineConfig } from "vite";

export default defineConfig({
  base: "./", // relative base: works under https://<user>.github.io/<repo>/
  build: { target: "es2022", outDir: "dist" },
  optimizeDeps: { exclude: ["onnxruntime-web"] },
  // No COOP/COEP needed: Tilawa runs single-threaded (threads: 1) on web.
});
