import { test } from '@playwright/test';
import { invalidUser } from '../data/users';
import { LoginPage } from '../pages/LoginPage';

/**
 * Negative username test from the practice site.
 * The password is valid on purpose, so a failure can only be caused by the username.
 * The site checks the username first and shows: "Your username is invalid!"
 */
test('Login should fail with invalid username', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(invalidUser.username, invalidUser.password);
  await loginPage.expectError('Your username is invalid!');
});
