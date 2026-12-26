import { test, expect } from '@playwright/test';

/**
 * Logout test – verifies a logged-in user can sign out and return to the login page.
 *
 * This is an "end-to-end flow" test: it chains login → logout → verify state.
 * Real projects often split setup (login) into reusable helpers – we'll do that in Phase 2 (POM).
 */
test('User can log out after successful login', async ({ page }) => {
  // --- ARRANGE: log in first ---
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.locator('#username').fill('student');
  await page.locator('#password').fill('Password123');
  await page.getByRole('button', { name: 'Submit' }).click();

  // Confirm login succeeded before testing logout.
  await expect(page).toHaveURL(/logged-in-successfully/);
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();

  // --- ACT: click Log out ---
  await page.getByRole('link', { name: 'Log out' }).click();

  // --- ASSERT: we should be back on the login page ---
  // After logout, the login form fields should be visible again.
  await expect(page.locator('#username')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();

  // The success page URL should no longer be active.
  await expect(page).not.toHaveURL(/logged-in-successfully/);
});
