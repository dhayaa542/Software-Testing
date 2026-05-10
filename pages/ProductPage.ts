import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage {
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly imageGallery: Locator;
  readonly sizeSelector: Locator;
  readonly colorSelector: Locator;
  readonly addToCartButton: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.locator("h1");
    this.productPrice = page.locator(".price, [class*='price']").first();
    this.imageGallery = page.locator('img:not([alt*="Newsletter"]):not([alt=""])').filter({ state: 'visible' }).first();
    this.sizeSelector = page.getByText(/Größe/i).filter({ state: 'visible' }).first();
    this.colorSelector = page.getByText(/Farbe/i).filter({ state: 'visible' }).first();
    this.addToCartButton = page.locator('button:has-text("Warenkorb")').filter({ state: 'visible' }).first();
    this.searchInput = page.locator('input[type="search"]');
  }

  async searchForProduct(productName: string) {
    await this.searchInput.first().waitFor({ state: "visible" });
    await this.searchInput.first().fill(productName);
    await this.searchInput.first().press("Enter");
    await this.page.waitForLoadState("domcontentloaded");
    await this.page
      .locator('a[href*="/p/"]')
      .first()
      .click()
      .catch(() => {});
    await this.page.waitForLoadState("domcontentloaded");
  }

  async selectSize(sizeText: string) {
    await this.page
      .locator(`text=${sizeText}`)
      .first()
      .click()
      .catch(() => {});
  }

  async clickAddToCart() {
    await this.addToCartButton
      .first()
      .waitFor({ state: "visible", timeout: 5000 })
      .catch(() => {});
    await this.addToCartButton
      .first()
      .click()
      .catch(() => {});
    await this.page.waitForTimeout(3000);
  }
}
