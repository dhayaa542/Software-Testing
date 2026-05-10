import { test, expect } from "./fixture";
import { NavigationComponent } from "../pages/NavigationComponent";

test.describe("Navigation", () => {
  let navigationComponent: NavigationComponent;

  test.beforeEach(async ({ page }) => {
    navigationComponent = new NavigationComponent(page);
    await navigationComponent.navigateToHome();
    await navigationComponent.acceptCookies();
  });

  test("navigate to men category", async ({ page }) => {
    await navigationComponent.navigateToMen();
    await expect(page).toHaveTitle(/.*Herren.*/i);
  });

  test("navigate to women category", async ({ page }) => {
    await navigationComponent.navigateToWomen();
    await expect(page).toHaveTitle(/.*Damen.*/i);
  });

  test("navigate to sale page", async ({ page }) => {
    await navigationComponent.navigateToSale();
    await expect(page.locator("main").first()).toBeVisible();
  });

  test("verify breadcrumb navigation", async () => {
    await navigationComponent.navigateToMen();
    await expect(navigationComponent.breadcrumbNavigation).toBeVisible();
  });

  test("verify mobile hamburger menu", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(navigationComponent.mobileHamburgerMenu).toBeVisible();
    await navigationComponent.openMobileMenu();
  });
});
