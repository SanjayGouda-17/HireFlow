const { LoginPage } = require('../pages/LoginPage');
const { validUser } = require('../test-data/users');

/**
 * Reusable helper to log in as the default demo candidate.
 * Ideal for calling inside test.beforeEach hooks to keep tests clean and DRY.
 */
async function loginAsDemoUser(page) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(validUser.email, validUser.password);
  await page.waitForURL('**/dashboard');
}

module.exports = {
  loginAsDemoUser
};
