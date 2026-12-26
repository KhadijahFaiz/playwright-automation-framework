import { test, expect } from '@playwright/test';
import { validUser } from '../data/users';
import { LoggedInPage } from '../pages/LoggedInPage';
import { LoginPage } from '../pages/LoginPage';

/**
 * Logout returns the user to the login form.
 * Arrange = log in. Act = click Log out. Assert = the form is back.
 */
test('User can log out after successful login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const loggedInPage = new LoggedInPage(page);

  await loginPage.goto();
  await loginPage.loginSuccessfully(validUser.username, validUser.password);
  await loggedInPage.expectLoggedIn();

  await loggedInPage.logout();

  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.submitButton).toBeVisible();
  await expect(page).not.toHaveURL(/logged-in-successfully/);
});
