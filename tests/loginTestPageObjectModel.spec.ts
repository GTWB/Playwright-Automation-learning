/// <reference types="node" />
import { expect, test } from "@playwright/test";
import { PageObjectManager } from "../page_ts/pageObjectManager.ts";
import { assertionText } from "../assertions_ts/AssertionConfg.ts";
// Import data parametrization
import data from "../tests/utils/loginTestPageObjectModelTestData.json";

// Using for loop to loop through all the json data
for (const dataObj of data) {
  test(`@POM E2E test Using Page Object Model ${dataObj.product}`, async ({
    page,
  }) => {
    const pageObjManager = new PageObjectManager(page);
    const loginPage = pageObjManager.getLoginPage();
    await loginPage.openWebSite(`${process.env.LOGINPAGE_BASE_URL}`);

    // Using json data for parametrization
    await loginPage.login(
      `${process.env[dataObj.email]}`,
      process.env[dataObj.password],
    );

    await expect(page.locator("a.blinkingText")).toContainText(
      assertionText.blinkingText,
    );

    const home = pageObjManager.getHomePage();
    // Using json data for parametrization
    await home.addProductToCart(dataObj.product);
    await expect(home.getCartLabelNumber()).toHaveText("1");
    await home.getCartButton().click();

    const cartPage = pageObjManager.getCartPage();
    await cartPage.placeOrder();
    await expect(page.locator(".title").first()).toHaveText(
      dataObj.expectedProductTitle,
    );
  });
}
