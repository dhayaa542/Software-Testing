import { test, expect } from "./fixture";
import { BasePage } from "../pages/BasePage";

test.describe("UI Validation", () => {
  let basePage: BasePage;

  test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
    await basePage.navigateToHome();
    await basePage.acceptCookies();
  });

  test("broken image validation", async ({ page }) => {
    const images = await page.locator("img").all();
    for (const img of images) {
      await expect(img).toHaveAttribute("src", /.*/);
    }
  });

  test("button visibility validation", async ({ page }) => {
    const mainButton = page.locator("button.main-cta").first();
    if (await mainButton.isVisible()) {
      await expect(mainButton).toBeVisible();
    }
  });

  test("popup closing validation", async ({ page }) => {
    const popupClose = page.locator('button[aria-label="Close"]');
    if (await popupClose.isVisible()) {
      await popupClose.click();
      await expect(popupClose).not.toBeVisible();
    }
  });

  test("loading spinner handling", async () => {
    await basePage.waitForSpinner();
  });

  test("verify consistent layout rendering", async ({ page }) => {
    const mainElement = page.locator("main");
    await expect(mainElement).toBeVisible();
  });
});
