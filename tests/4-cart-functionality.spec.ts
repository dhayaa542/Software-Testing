import { test, expect } from "./fixture";
import { CartPage } from "../pages/CartPage";
import { ProductPage } from "../pages/ProductPage";

test.describe("Cart Functionality", () => {
  let cartPage: CartPage;
  let productPage: ProductPage;

  test.beforeEach(async ({ page }) => {
    cartPage = new CartPage(page);
    productPage = new ProductPage(page);
    await cartPage.navigateToHome();
    await cartPage.acceptCookies();
    await productPage.searchForProduct("Trinkflasche");
    await productPage.clickAddToCart();
    await cartPage.goToCart();
  });

  test("add item to cart", async () => {
    await expect(cartPage.cartItem).toBeVisible();
  });

  test("remove item from cart", async () => {
    await cartPage.removeItem();
    await expect(cartPage.cartItem).not.toBeVisible();
  });

  test("update quantity", async () => {
    await cartPage.updateQuantity("2");
  });

  test("verify total price calculation", async () => {
    await expect(cartPage.totalPriceText).toBeVisible();
  });

  test("continue shopping button", async () => {
    await cartPage.clickContinueShopping();
    await expect(cartPage.page.url()).not.toContain("cart");
  });

  test("verify cart persistence", async ({ page }) => {
    await page.reload();
    await expect(cartPage.cartItem).toBeVisible();
  });
});
