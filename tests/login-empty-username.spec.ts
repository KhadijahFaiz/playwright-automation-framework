import { test } from '@playwright/test';
import { validUser } from '../data/users';
import { LoginPage } from '../pages/LoginPage';

/**
 * Empty username, valid password.
 * fill('') clears the field. The site treats a blank username as invalid.
 */
test('Login should fail when username is empty', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('', validUser.password);
  await loginPage.expectError('Your username is invalid!');
});
