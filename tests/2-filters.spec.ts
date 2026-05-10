import { test, expect } from "./fixture";
import { SearchAndFilterPage } from "../pages/SearchAndFilterPage";
import { NavigationComponent } from "../pages/NavigationComponent";

test.describe("Filters", () => {
  let searchAndFilterPage: SearchAndFilterPage;
  let navigationComponent: NavigationComponent;

  test.beforeEach(async ({ page }) => {
    searchAndFilterPage = new SearchAndFilterPage(page);
    navigationComponent = new NavigationComponent(page);
    await searchAndFilterPage.navigateToHome();
    await searchAndFilterPage.acceptCookies();
    await searchAndFilterPage.searchAndStayOnResults("Schuhe");
  });

  test("filter by size", async () => {
    await searchAndFilterPage.filterBySize("40");
    await expect(searchAndFilterPage.clearFiltersButton.first()).toBeVisible({ timeout: 100000 });
  });

  test("filter by color", async () => {
    await searchAndFilterPage.filterByColor("Schwarz");
    await expect(searchAndFilterPage.clearFiltersButton.first()).toBeVisible({ timeout: 10000 });
  });

  test("filter by price", async () => {
    await searchAndFilterPage.filterByPrice("0", "40");
    await expect(searchAndFilterPage.clearFiltersButton.first()).toBeVisible({ timeout: 10000 });
  });

  test("clear filters", async () => {
    await searchAndFilterPage.filterBySize("L");
    await searchAndFilterPage.page.waitForTimeout(10000);
    await searchAndFilterPage.clearAllFilters();
    await expect(searchAndFilterPage.page.url()).not.toContain("size");
  });
});
