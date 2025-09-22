import { test, expect } from "@playwright/test";
import { waitForHydration } from "../utils/nuxt";

test.beforeEach("Visit precheckin services", ({ page }) => page.goto(`/`));
test.beforeEach("Wait for hydration", waitForHydration);

test("has title", async ({ page }) => {
  await expect(page.getByTestId("totalAmount")).toContainText("76.25");
});
