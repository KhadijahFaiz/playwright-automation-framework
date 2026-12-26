import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * Both fields left blank.
 * The site still reports the username first. It does not show two errors at once.
 */
test('Login should fail when both fields are empty', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('', '');
  await loginPage.expectError('Your username is invalid!');
});
