import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "slide-deck",
    compatibilityDate: "2026-12-17",
    observability: {
      enabled: true,
    },
  },
});
