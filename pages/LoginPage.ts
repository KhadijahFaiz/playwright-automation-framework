import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Page Object Model (POM)
 * -----------------------
 * A page object is a class that represents one screen of the application.
 * Tests call methods like login() instead of repeating locators everywhere.
 *
 * Why companies use this:
 * - If the username field's id changes, you fix it here once.
 * - Tests read like user steps: open the page, log in, check the error.
 */
export class LoginPage {
  // Locators are stored as fields so every method uses the same selectors.
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    // #username means "element whose id is username".
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    // getByRole uses the button's accessible name, the same text a user sees.
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.errorMessage = page.locator('#error');
  }

  /**
   * Open the practice login page.
   * The domain comes from baseURL in playwright.config.ts, so this path stays short.
   */
  async goto() {
    await this.page.goto('/practice-test-login/');
  }

  /**
   * Fill both fields and submit.
   * Pass an empty string when a scenario should leave a field blank.
   */
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  /**
   * Use this for a login that should succeed.
   * The public practice site sometimes rejects student / Password123 and shows
   * "Your username is invalid!" when many browsers hit it at once.
   * If the success URL does not appear, the form is submitted one more time.
   */
  async loginSuccessfully(username: string, password: string) {
    await this.login(username, password);

    const reachedSuccessPage = await this.page
      .waitForURL(/logged-in-successfully/, { timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    if (!reachedSuccessPage) {
      await this.login(username, password);
    }
  }

  /** Negative tests all check the same red error banner, with different text. */
  async expectError(message: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(message);
  }
}
