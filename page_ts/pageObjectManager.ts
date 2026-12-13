import { Home } from "./Home";
import { LoginPage } from "./LoginPage";
import { CartPage } from "./CartPage";
import type { Page } from "@playwright/test";
// One class to manage all the pages object in one place.
// With this manager i have all the page objects that I need everywhere.

export class PageObjectManager {
  private page: Page;
  private home: Home;
  private loginPage: LoginPage;
  private cartPage: CartPage;

  constructor(page: Page) {
    this.page = page;
    this.home = new Home(page);
    this.loginPage = new LoginPage(page);
    this.cartPage = new CartPage(page);
  }

  getLoginPage() {
    return this.loginPage;
  }

  getHomePage() {
    return this.home;
  }

  getCartPage() {
    return this.cartPage;
  }
}
