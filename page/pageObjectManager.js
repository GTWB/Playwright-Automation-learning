import { Home } from "./Home";
import { LoginPage } from "./LoginPage";
import { CartPage } from "./CartPage";

// One class to manage all the pages object in one place.
// With this manager i have all the page objects that I need everywhere.

export class PageObjectManager {
  constructor(page) {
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
