export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartContainer = page.locator(".cart");
    this.cartItemContainer = page.locator(".cartWrap");
    this.itemTitle = this.cartItemContainer.locator("h3");
    this.checkOutButton = page.getByRole("button", { name: "Checkout" });
  }

  async placeOrder() {
    await this.checkOutButton.click();
    await this.page
      .locator("[placeholder='Select Country']")
      .pressSequentially("united");
    await this.page.locator(".ta-results").waitFor();

    const countryArr = await this.page.locator(".ta-results button").all();

    for (const country of countryArr) {
      const textContent = await country.textContent();
      // console.log(textContent);
      if (textContent === " United Kingdom") {
        await country.click();
        break;
      }
    }

    await this.page.locator(".actions .action__submit").click();
  }
}
