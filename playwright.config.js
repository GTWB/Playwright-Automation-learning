// @ts-check
import { defineConfig } from "@playwright/test";

// Load credentials from the local .env file (not committed)
process.loadEnvFile(".env");

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",
  timeout: 100_000,
  expect: {
    timeout: 100_000,
  },

  projects: [
    {
      name: "chrome",
      use: {
        browserName: "chromium",
        headless: false,
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
      },
    },
  ],

  reporter: "html",
});
