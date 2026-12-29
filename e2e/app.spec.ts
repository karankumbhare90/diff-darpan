import { test, expect } from "@playwright/test";

test.describe("DiffDarpan core routes", () => {
  test("sign-in page renders OAuth options", async ({ page }) => {
    await page.goto("/sign-in");
    await expect(page.getByText(/DiffDarpan/i)).toBeVisible();
    await expect(
      page.getByRole("button", { name: /github|google/i }).first()
    ).toBeVisible();
  });

  for (const route of [
    "/repositories",
    "/reviews",
    "/rules",
    "/settings",
    "/analytics",
  ]) {
    test(`${route} responds without server error`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBeLessThan(500);
      await expect(page.locator("body")).toBeVisible();
    });
  }
});
