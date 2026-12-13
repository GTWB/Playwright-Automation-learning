// @ts-check
/// <reference types="node" />
import { defineConfig } from "@playwright/test";
import fs from "node:fs";

fs.existsSync(".env")
  ? process.loadEnvFile(".env") // Load credentials from the local .env file (not committed)
  : null;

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
        headless: true,
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
      },
    },
  ],

  reporter: "html",
});
