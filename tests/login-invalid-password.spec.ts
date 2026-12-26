import { test } from '@playwright/test';
import { invalidPassword } from '../data/users';
import { LoginPage } from '../pages/LoginPage';

/**
 * Negative password test.
 * Username is the real student account, so the site gets past the username check
 * and then rejects the password: "Your password is invalid!"
 */
test('Login should fail with invalid password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(invalidPassword.username, invalidPassword.password);
  await loginPage.expectError('Your password is invalid!');
});
