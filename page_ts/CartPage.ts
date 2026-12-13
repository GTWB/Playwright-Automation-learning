import type { Page, Locator } from "@playwright/test";

export class CartPage {
  private page: Page;
  private cartContainer: Locator;
  private cartItemContainer: Locator;
  private itemTitle: Locator;
  private checkOutButton: Locator;
  private selectCountry: Locator;
  private countryList: Locator;
  private placeOrderBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartContainer = page.locator(".cart");
    this.cartItemContainer = page.locator(".cartWrap");
    this.itemTitle = this.cartItemContainer.locator("h3");
    this.checkOutButton = page.getByRole("button", { name: "Checkout" });
    this.selectCountry = page.locator("[placeholder='Select Country']");
    this.countryList = page.locator(".ta-results");
    this.placeOrderBtn = page.locator(".actions .action__submit");
  }

  async placeOrder() {
    await this.checkOutButton.click();
    await this.selectCountry.pressSequentially("united");
    await this.countryList.waitFor();

    const countryArr: Locator[] = await this.page
      .locator(".ta-results button")
      .all();

    for (const country of countryArr) {
      const textContent = await country.textContent();
      // console.log(textContent);
      if (textContent === " United Kingdom") {
        await country.click();
        break;
      }
    }

    await this.placeOrderBtn.click();
  }
}
