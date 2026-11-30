// The smoke set of WF3 (EPIC-11 spec, sections 2.8 and 2.9): Playwright opens the
// test screen of the static build, served on E2E_BASE_URL, against the stack of
// `compose.yaml`. The CI job `e2e-smoke` starts the stack and sets
// E2E_RELEASE_VERSION to the release version the API container reports.
import { expect, type Page } from "@playwright/test";

/** The origin of the API the build talks to (NEXT_PUBLIC_API_URL of the build). */
export const API_URL = (process.env.E2E_API_URL || "http://localhost:8000").replace(/\/+$/, "");

/** The release version the stack's health check answers; the mock example says "0.1.0". */
export function releaseVersion(): string {
  const version = process.env.E2E_RELEASE_VERSION;
  if (!version) {
    throw new Error(
      "E2E_RELEASE_VERSION is not set: set it to the RELEASE_VERSION of the stack's api " +
        "container (`docker compose exec -T api printenv RELEASE_VERSION`).",
    );
  }
  return version;
}

/**
 * Opens the test screen and checks that it shows the stack's own answer to
 * `GET /v1/health`: status `ok` and the stack's release version, and no error.
 * It fails on an empty page, a loading page, or an error.
 */
export async function expectTestScreenShowsStack(page: Page, timeout = 15_000): Promise<void> {
  const version = releaseVersion();
  await page.goto("/health");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1, name: "Health" })).toBeVisible({ timeout });
  await expect(main.locator("dt:text-is('Status') + dd")).toHaveText("ok", { timeout });
  await expect(main.locator("dt:text-is('Version') + dd")).toHaveText(version, { timeout });
  await expect(main.getByRole("alert")).toHaveCount(0);
}
