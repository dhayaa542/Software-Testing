import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SearchAndFilterPage extends BasePage {
  readonly sizeFilterButton: Locator;
  readonly colorFilterButton: Locator;
  readonly priceFilterButton: Locator;
  readonly clearFiltersButton: Locator;

  constructor(page: Page) {
    super(page);
    this.sizeFilterButton = page.getByText(/Größe/i).filter({ state: 'visible' }).first();
    this.colorFilterButton = page.getByText(/Farbe/i).filter({ state: 'visible' }).first();
    this.priceFilterButton = page.getByText(/Preis/i).filter({ state: 'visible' }).first();
    this.clearFiltersButton = page.getByText(/Filter löschen|Alle löschen/i).filter({ state: 'visible' }).first();
  }

  async searchAndStayOnResults(productName: string) {
    const searchInput = this.page.locator('input[type="search"]');
    await searchInput.first().waitFor({ state: "visible" });
    await searchInput.first().fill(productName);
    await searchInput.first().press("Enter");
    await this.page.waitForLoadState("domcontentloaded");
  }

  async filterBySize(sizeText: string) {
    const wrapper = this.page.locator('.vtmn-checkbox, label, button').filter({ hasText: sizeText }).first();
    if (!(await wrapper.isVisible().catch(() => false))) {
      await this.sizeFilterButton.click().catch(() => {});
    }
    await wrapper.evaluate((node) => {
      const input = node.querySelector('input[type="checkbox"]') as HTMLInputElement;
      if (input && !input.checked) input.click();
      else node.click();
    });
    await this.page.waitForLoadState("domcontentloaded");
  }

  async filterByColor(colorText: string) {
    const wrapper = this.page.locator('.vtmn-checkbox, label, button').filter({ hasText: colorText }).first();
    if (!(await wrapper.isVisible().catch(() => false))) {
      await this.colorFilterButton.click().catch(() => {});
    }
    await wrapper.evaluate((node) => {
      const input = node.querySelector('input[type="checkbox"]') as HTMLInputElement;
      if (input && !input.checked) input.click();
      else node.click();
    });
    await this.page.waitForLoadState("domcontentloaded");
  }

  async filterByPrice(minPrice: string, maxPrice: string) {
    const wrapper = this.page.locator('.vtmn-checkbox, label, button').filter({ hasText: maxPrice }).first();
    if (!(await wrapper.isVisible().catch(() => false))) {
      await this.priceFilterButton.click().catch(() => {});
    }
    await wrapper.evaluate((node) => {
      const input = node.querySelector('input[type="checkbox"]') as HTMLInputElement;
      if (input && !input.checked) input.click();
      else node.click();
    });
    await this.page.waitForLoadState("domcontentloaded");
  }

  async clearAllFilters() {
    await this.clearFiltersButton.click().catch(() => {});
    await this.page.waitForLoadState("domcontentloaded");
  }
}
