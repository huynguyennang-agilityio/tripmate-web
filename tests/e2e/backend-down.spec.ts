import { expect, test } from "@playwright/test";

import { API_URL, expectTestScreenShowsStack } from "./smoke";

test("WF3-2 with the backend down the smoke check fails and does not pass on an empty page", async ({
  page,
}) => {
  // The backend is down: every request to the API fails at the network level.
  await page.route(`${API_URL}/**`, (route) => route.abort("connectionrefused"));

  await expect(expectTestScreenShowsStack(page, 5_000)).rejects.toThrow();

  // The screen says it could not read the health check; it is not left empty.
  await expect(page.getByRole("main").getByRole("alert")).toBeVisible();
});
