import { defineConfig } from "vitest/config";

// Must match the GitHub repository name for Project Pages (https://user.github.io/<repo>/).
export default defineConfig({
  base: "/d3/",
  test: {
    environment: "jsdom",
    globals: false,
  },
});
