import { test, expect } from '@playwright/test';
import { validUser } from '../data/users';
import { LoggedInPage } from '../pages/LoggedInPage';
import { LoginPage } from '../pages/LoginPage';

/**
 * Session validation.
 *
 * This practice site does not keep a real server session or auth cookie.
 * "Logged in" only means the browser is on the success page.
 * The useful check is therefore: the success screen survives a refresh,
 * and after logout a refresh still shows the login form.
 */
test('Success screen survives refresh until the user logs out', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const loggedInPage = new LoggedInPage(page);

  await loginPage.goto();
  await loginPage.loginSuccessfully(validUser.username, validUser.password);
  await loggedInPage.expectLoggedIn();

  // Reload asks the browser to request the same URL again.
  await page.reload();
  await loggedInPage.expectLoggedIn();

  await loggedInPage.logout();
  await expect(loginPage.usernameInput).toBeVisible();

  await page.reload();
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loggedInPage.logoutLink).toBeHidden();
});
