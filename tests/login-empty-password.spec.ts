import { test } from '@playwright/test';
import { validUser } from '../data/users';
import { LoginPage } from '../pages/LoginPage';

/**
 * Valid username, empty password.
 * Because the username is accepted, the error now talks about the password.
 */
test('Login should fail when password is empty', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(validUser.username, '');
  await loginPage.expectError('Your password is invalid!');
});
