import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// netlify publishes build/, keep CRA's output dir
export default defineConfig({
  plugins: [react()],
  build: { outDir: "build" },
});
