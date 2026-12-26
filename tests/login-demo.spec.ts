import { test } from '@playwright/test';
import { validUser } from '../data/users';
import { LoggedInPage } from '../pages/LoggedInPage';
import { LoginPage } from '../pages/LoginPage';

/**
 * Positive login.
 * The test only describes the scenario. Locators live in the page objects.
 */
test('Successful login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const loggedInPage = new LoggedInPage(page);

  await loginPage.goto();
  await loginPage.loginSuccessfully(validUser.username, validUser.password);
  await loggedInPage.expectLoggedIn();
});
