import { expect, type Locator, type Page } from '@playwright/test';

/**
 * The screen shown after a successful login.
 * Keeping it separate from LoginPage matches the real app: two different URLs.
 */
export class LoggedInPage {
  readonly logoutLink: Locator;

  constructor(private readonly page: Page) {
    this.logoutLink = page.getByRole('link', { name: 'Log out' });
  }

  /** Several checks together prove the user actually reached the success screen. */
  async expectLoggedIn() {
    // A regex is used so the assertion still passes if query params are added later.
    await expect(this.page).toHaveURL(/logged-in-successfully/);
    await expect(this.page.locator('body')).toContainText('Congratulations');
    await expect(this.page.locator('body')).toContainText('successfully logged in');
    await expect(this.logoutLink).toBeVisible();
  }

  async logout() {
    await this.logoutLink.click();
  }
}
