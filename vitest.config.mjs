import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  // El proyecto tiene JSX dentro de archivos .js (Next lo permite), por eso
  // el `include`: sin él, Vite no parsea esos archivos.
  plugins: [react({ include: /src\/.*\.(js|jsx)$/ })],
  oxc: { jsx: "automatic", lang: "jsx" },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.mjs"],
    include: ["src/**/*.test.{js,jsx,mjs}"],
  },
});
