import { defineConfig } from "vitest/config";

// Project Pages: must match repo name. CI uses `yarn build:pages` (--mode github-pages).
const pagesBase = "/d3/";

export default defineConfig(({ mode }) => ({
  base: mode === "github-pages" ? pagesBase : "/",
  test: {
    environment: "jsdom",
    globals: false,
  },
}));
