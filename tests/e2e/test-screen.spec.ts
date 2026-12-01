import { test } from "@playwright/test";

import { expectTestScreenShowsStack } from "./smoke";

test("WF3-1 the smoke set opens the test screen against the stack and passes", async ({ page }) => {
  await expectTestScreenShowsStack(page);
});
