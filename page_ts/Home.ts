import type { Page, Locator } from "@playwright/test";

export class Home {
  private readonly productsTitle: Locator;
  private readonly addToCartButton: Locator;

  private readonly cartLabelNumber: Locator;
  private readonly cartButton: Locator;

  constructor(page: Page) {
    this.productsTitle = page.locator(".card");
    this.addToCartButton = page.getByRole("button", { name: " Add To Cart" });

    this.cartLabelNumber = page
      .getByRole("button", { name: "Cart" })
      .first()
      .locator("label");
    this.cartButton = page.getByRole("button", { name: "Cart" }).first();
  }

  async addProductToCart(productName: string) {
    await this.productsTitle.first().waitFor();
    const selectedProduct = this.productsTitle
      .filter({
        hasText: `${productName}`,
      })
      .getByRole("button", { name: "Add To Cart" });

    await selectedProduct.click();
  }

  async viewProduct(productName: string) {
    const selectedProduct = this.productsTitle
      .filter({
        hasText: productName,
      })
      .getByRole("button", { name: " View" });
    await selectedProduct.click();
  }

  async checkCartLabelNumber() {
    console.log(await this.cartLabelNumber.textContent());
  }

  getCartLabelNumber() {
    return this.cartLabelNumber;
  }

  getCartButton() {
    return this.cartButton;
  }
}
