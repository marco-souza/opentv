/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";
import path from "path";

export default getViteConfig({
  test: {
    // Vitest configuration options
    ui: true,
    globals: true,
    environment: "happy-dom",
    alias: {
      "@/": path.resolve(__dirname, "./src/"),
    },
  },
});
