// Import Playwright's testing functions.
// 'test' defines a test case; 'expect' verifies the app behaves correctly.
import { test, expect } from '@playwright/test';

/**
 * Test Case 1 – Positive Login (from practicetestautomation.com)
 *
 * Playwright gives us a fresh browser `page` for each test automatically.
 * We never need to open/close the browser ourselves.
 */
test('Successful login', async ({ page }) => {
  // Step 1: Navigate to the login page and wait until it loads.
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Step 2 & 3: Fill in valid credentials.
  // locator('#username') finds an element by its HTML id attribute.
  await page.locator('#username').fill('student');
  await page.locator('#password').fill('Password123');

  // Step 4: Click Submit using an accessibility-friendly selector.
  // getByRole is preferred over raw CSS when possible – it mirrors how users interact.
  await page.getByRole('button', { name: 'Submit' }).click();

  // Step 5: Verify we landed on the success page (URL contains this path).
  await expect(page).toHaveURL(/logged-in-successfully/);

  // Step 6: Multiple assertions – confirm success message text is shown.
  // toContainText accepts a substring, so we don't need the exact full sentence.
  await expect(page.locator('body')).toContainText('Congratulations');
  await expect(page.locator('body')).toContainText('successfully logged in');

  // Step 7: Verify the Log out button is visible (proves we are authenticated).
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
});
