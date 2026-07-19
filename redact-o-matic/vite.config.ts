import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

const repoBase = process.env.VITE_BASE_PATH ?? "/doubao-seed-evolving-prompt-redactor/";

export default defineConfig({
  base: process.env.CI ? repoBase : "/",
  build: {
    sourcemap: "hidden",
  },
  plugins: [
    react({
      babel: {
        plugins: ["react-dev-locator"],
      },
    }),
    tsconfigPaths(),
  ],
});
