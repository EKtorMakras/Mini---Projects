// filepath: /home/emakras/Desktop/Roarr-Custom-Logger/vite.config.js
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  root: "usage",
  build: {
    outDir: "../dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "usage/index.html"),
      },
    },
  },
  resolve: {
    alias: {
      // Add any aliases you need here
    },
  },
  optimizeDeps: {
    include: ["roarr"],
  },
});
