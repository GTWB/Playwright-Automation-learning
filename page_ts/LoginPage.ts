import type { Page, Locator } from "@playwright/test";

export class LoginPage {
  private page: Page;
  private userEmail: Locator;
  private password: Locator;
  private loginButton: Locator;
  private forgotPasswordLink: Locator;
  private incorrectMailOrPasswordLocator: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userEmail = page.locator("#userEmail");
    this.password = page.locator("#userPassword");
    this.loginButton = page.locator("#login");
    this.forgotPasswordLink = page.locator("a.forgot-password-link");
    this.incorrectMailOrPasswordLocator = page.locator('[role="alert"]');
  }

  async openWebSite(url: string) {
    await this.page.goto(url);
  }

  async login(email: string, password: any) {
    await this.userEmail.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
