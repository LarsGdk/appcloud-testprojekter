import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Same shape as an older Lovable export: plain Vite + React, output in dist/.
export default defineConfig({
  plugins: [react()],
  build: { outDir: "dist" },
});
