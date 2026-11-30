import { defineConfig, devices } from "@playwright/test";
import { tmpdir } from "node:os";
import { join } from "node:path";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30_000,
  forbidOnly: Boolean(process.env.CI),
  outputDir: join(tmpdir(), "rs-studio-playwright", String(process.pid)),
  projects: [
    {
      name: "chromium-mobile",
      use: {
        ...devices["Pixel 7"],
        serviceWorkers: "block",
      },
    },
  ],
});
