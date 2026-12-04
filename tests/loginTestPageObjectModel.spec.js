import { expect, test } from "@playwright/test";
import { PageObjectManager } from "../page/pageObjectManager.js";
import { homePage } from "../assertions/assertionConfg.js";

test.only("E2E test Using Page Object Model", async ({ page }) => {
  const pageObjManager = new PageObjectManager(page);
  const loginPage = pageObjManager.getLoginPage();
  await loginPage.openWebSite(process.env.LOGINPAGE_BASE_URL);

  await loginPage.login(process.env.USER_EMAIL, process.env.USER_PASSWORD);

  await expect(page.locator("a.blinkingText")).toContainText(
    homePage.blinkingText,
  );

  const home = pageObjManager.getHomePage();
  await home.addProductToCart("ZARA COAT 3");
  await expect(home.cartLabelNumber).toHaveText("1");
  await home.cartButton.click();

  const cartPage = pageObjManager.getCartPage();
  await cartPage.placeOrder();
  await expect(page.locator(".title").first()).toHaveText("ZARA COAT 3");
});
