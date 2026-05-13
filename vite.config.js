import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// A relative base keeps the app working on localhost and GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
