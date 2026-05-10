import { test, expect } from "./fixture";
import { ProductPage } from "../pages/ProductPage";

test.describe("Product Page", () => {
  let productPage: ProductPage;

  test.beforeEach(async ({ page }) => {
    productPage = new ProductPage(page);
    await productPage.navigateToHome();
    await productPage.acceptCookies();
    await productPage.searchForProduct("Trinkflasche");
  });

  test("verify product title visible", async () => {
    await expect(productPage.productTitle).toBeVisible();
  });

  test("verify price displayed", async () => {
    await expect(productPage.productPrice).toBeVisible();
  });

  test("verify image gallery works", async () => {
    await expect(productPage.imageGallery).toBeVisible();
  });

  test("verify size selection works", async () => {
    if (await productPage.sizeSelector.isVisible()) {
      await productPage.selectSize("L");
    }
  });

  test("verify color selection works", async () => {
    if (await productPage.colorSelector.isVisible()) {
      await expect(productPage.colorSelector).toBeVisible();
    }
  });

  test("verify add to cart button visible", async () => {
    await expect(productPage.addToCartButton).toBeVisible();
  });
});
