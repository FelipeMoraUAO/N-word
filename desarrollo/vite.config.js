import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  root: fileURLToPath(new URL("./app", import.meta.url)),
  publicDir: fileURLToPath(new URL("./public", import.meta.url)),
  resolve: {
    alias: { "/src": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    rollupOptions: {
      output: {
        entryFileNames: "assets/js/[name]-[hash].js",
        chunkFileNames: "assets/js/[name]-[hash].js",
        assetFileNames: (asset) => asset.name?.endsWith(".css")
          ? "assets/css/[name]-[hash][extname]"
          : "assets/images/[name]-[hash][extname]",
      },
      input: {
        index: fileURLToPath(new URL("./app/index.html", import.meta.url)),
        sorpresa: fileURLToPath(new URL("./app/sorpresa.html", import.meta.url)),
      },
    },
    outDir: fileURLToPath(new URL("./dist", import.meta.url)),
    emptyOutDir: true,
  },
  // Permite publicar en el dominio principal o dentro de una subcarpeta.
  base: "./",
  esbuild: { jsx: "automatic" },
});
