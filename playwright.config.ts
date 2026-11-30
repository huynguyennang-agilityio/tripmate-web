import { defineConfig, devices } from "@playwright/test";

// The smoke set of WF3 (EPIC-11 spec, sections 2.8 and 2.9; test-strategy.md,
// level E). It runs against the static build in `out/`, served the way the
// production static site serves it (scripts/serve-static.mjs), with the stack
// of `compose.yaml` behind it. Build first (`npm run build`), start the stack
// (`docker compose up --wait`), then `npm run test:e2e`.
// The tests are `tests/e2e/*.spec.ts`, which Vitest's `*.test.ts(x)` pattern
// leaves out.
const port = Number(process.env.E2E_PORT || 3000);

export default defineConfig({
  testDir: "tests/e2e",
  testMatch: "**/*.spec.ts",
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: process.env.E2E_BASE_URL || `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: "node scripts/serve-static.mjs",
        env: { PORT: String(port) },
        url: `http://localhost:${port}`,
        reuseExistingServer: !process.env.CI,
      },
});
