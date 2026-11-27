import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  expect: {
    timeout: 15_000,
  },
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3099",
    channel: "chrome",
    headless: true,
    viewport: { width: 1280, height: 800 },
  },
  webServer: {
    command: "npm run start -- -p 3099",
    url: "http://127.0.0.1:3099/login",
    reuseExistingServer: true,
    timeout: 90_000,
  },
});
