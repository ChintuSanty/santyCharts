import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      // More specific aliases must come before the package entry so `santycharts/styles.css` does not resolve under `index.ts`.
      { find: "santycharts/styles.css", replacement: path.resolve(root, "../src/styles.css") },
      { find: "santycharts", replacement: path.resolve(root, "../src/index.ts") },
    ],
  },
  server: {
    port: 5174,
  },
});
