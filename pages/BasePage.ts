import { Page, Locator } from "@playwright/test";

export class BasePage {
  readonly page: Page;
  readonly cookieAcceptButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cookieAcceptButton = page.locator(
      'button:has-text("Zustimmen"), button:has-text("Akzeptieren"), #didomi-notice-agree-button',
    );
  }

  async navigateToHome() {
    await this.page.goto("/");
    await this.page.waitForLoadState("domcontentloaded");
  }

  async acceptCookies() {
    try {
      const cookieBtn = this.page.locator('#didomi-notice-agree-button, button:has-text("Alle akzeptieren")');
      await cookieBtn.first().waitFor({ state: "visible", timeout: 15000 });
      await cookieBtn.first().click({ force: true });
      await this.page.locator('#didomi-host').waitFor({ state: "hidden", timeout: 10000 });
    } catch (error) {}
  }

  async waitForSpinner() {
    const spinner = this.page.locator(".loading-spinner, .vtmn-loader");
    if (
      await spinner
        .first()
        .isVisible()
        .catch(() => false)
    ) {
      await spinner.first().waitFor({ state: "hidden", timeout: 10000 });
    }
  }
}
