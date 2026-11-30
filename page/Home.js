export class Home {
  constructor(page) {
    this.productsTitle = page.locator(".card");
    this.addToCartButton = page.getByRole("button", { name: " Add To Cart" });
    this.viewProductButton = page.getByRole("button", { name: " View" });
    this.cartLabelNumber = page
      .getByRole("button", { name: "Cart" })
      .first()
      .locator("label");
    this.cartButton = page.getByRole("button", { name: "Cart" }).first();
  }

  async addProductToCart(productName) {
    await this.productsTitle.first().waitFor();
    const selectedProduct = await this.productsTitle
      .filter({
        hasText: `${productName}`,
      })
      .getByRole("button", { name: "Add To Cart" });

    await selectedProduct.click();
  }

  async viewProduct(productName) {
    const selectedProduct = await this.productsTitle.filter({
      hasText: productName,
    });
    await selectedProduct.viewProduct.click();
  }

  async checkCartLabelNumber() {
    console.log(await this.cartLabelNumber.textContent());
  }
}
