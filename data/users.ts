/**
 * Test data lives outside the tests so credentials are not copy-pasted
 * into every spec. When a password changes, you update it in one place.
 *
 * These values come from the public practice site:
 * https://practicetestautomation.com/practice-test-login/
 */
export const validUser = {
  username: 'student',
  password: 'Password123',
};

export const invalidUser = {
  username: 'incorrectUser',
  password: 'Password123',
};

export const invalidPassword = {
  username: 'student',
  password: 'incorrectPassword',
};
