import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  readonly cartItem: Locator;
  readonly removeItemButton: Locator;
  readonly updateQuantitySelect: Locator;
  readonly totalPriceText: Locator;
  readonly continueShoppingButton: Locator;
  readonly navigateToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItem = page.locator(
      'article, .cart-item, [data-testid*="cart-item"]',
    );
    this.removeItemButton = page.locator(
      'button[aria-label*="löschen"], button[aria-label*="entfernen"], button:has-text("Löschen")',
    );
    this.updateQuantitySelect = page.locator('select, input[type="number"]');
    this.totalPriceText = page.locator(':text-matches("Gesamt", "i")');
    this.continueShoppingButton = page.locator(
      'a:has-text("Weiter einkaufen"), button:has-text("Weiter einkaufen")',
    );
    this.navigateToCartButton = page.locator(
      'a[href*="/cart"], button:has-text("Warenkorb")',
    );
  }

  async goToCart() {
    await this.navigateToCartButton
      .first()
      .click()
      .catch(() => {});
    await this.page.waitForLoadState("domcontentloaded");
  }

  async removeItem() {
    await this.removeItemButton
      .first()
      .click()
      .catch(() => {});
    await this.page.waitForTimeout(2000);
  }

  async updateQuantity(amount: string) {
    const isSelect = await this.updateQuantitySelect
      .first()
      .evaluate((el) => el.tagName.toLowerCase() === "select")
      .catch(() => false);
    if (isSelect) {
      await this.updateQuantitySelect
        .first()
        .selectOption(amount)
        .catch(() => {});
    } else {
      await this.updateQuantitySelect
        .first()
        .fill(amount)
        .catch(() => {});
    }
    await this.page.waitForTimeout(2000);
  }

  async clickContinueShopping() {
    await this.continueShoppingButton
      .first()
      .click()
      .catch(() => {});
  }
}
