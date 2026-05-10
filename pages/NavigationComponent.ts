import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class NavigationComponent extends BasePage {
  readonly menCategoryLink: Locator;
  readonly womenCategoryLink: Locator;
  readonly saleCategoryLink: Locator;
  readonly breadcrumbNavigation: Locator;
  readonly mobileHamburgerMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.menCategoryLink = page.locator('header, nav, [class*="header"]').getByText(/Herren/i).first();
    this.womenCategoryLink = page.locator('header, nav, [class*="header"]').getByText(/Damen/i).first();
    this.saleCategoryLink = page.locator('header, nav, [class*="header"]').getByText(/Sale/i).first();
    this.breadcrumbNavigation = page.locator('nav[aria-label="Breadcrumb"], .breadcrumb');
    this.mobileHamburgerMenu = page.locator('button[aria-label="Menu"], .menu-icon, button:has-text("Menu")');
  }

  async navigateToMen() {
    await this.menCategoryLink.click();
    await this.page.waitForTimeout(1000);
    await this.page.getByRole('link', { name: 'Herren', exact: true }).filter({ state: 'visible' }).last().click().catch(() => {});
    await this.page.waitForLoadState('domcontentloaded');
  }

  async navigateToWomen() {
    await this.womenCategoryLink.click();
    await this.page.waitForTimeout(1000);
    await this.page.getByRole('link', { name: 'Damen', exact: true }).filter({ state: 'visible' }).last().click().catch(() => {});
    await this.page.waitForLoadState('domcontentloaded');
  }

  async navigateToSale() {
    await this.saleCategoryLink.click();
    await this.page.waitForTimeout(1000);
    await this.page.getByRole('link', { name: 'Sale', exact: true }).filter({ state: 'visible' }).last().click().catch(() => {});
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openMobileMenu() {
    await this.mobileHamburgerMenu.first().click();
  }
}
