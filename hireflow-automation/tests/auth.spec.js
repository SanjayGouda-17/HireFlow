const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { validUser, invalidLoginCases } = require('../test-data/users');
const { loginAsDemoUser } = require('../utils/authHelper');

test.describe('Authentication', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should log in successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.login(validUser.email, validUser.password);

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(dashboardPage.welcomeHeading).toContainText(`Welcome back, ${validUser.fullName}`);
    await expect(dashboardPage.navUserName).toHaveText(validUser.fullName);
  });

  test('should show error message when logging in with wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { email, password, expectedError } = invalidLoginCases.wrongPassword;

    await loginPage.login(email, password);

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.errorAlert).toBeVisible();
    await expect(loginPage.errorAlert).toHaveText(expectedError);
  });

  test('should show error message when logging in with unknown email', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { email, password, expectedError } = invalidLoginCases.unknownEmail;

    await loginPage.login(email, password);

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.errorAlert).toHaveText(expectedError);
  });

  test('should show validation error when submitting empty credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { email, password, expectedError } = invalidLoginCases.emptyCredentials;

    await loginPage.login(email, password);

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.errorAlert).toHaveText(expectedError);
  });

  test('should log out successfully and protect authenticated pages', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Log in using the reusable helper first
    await loginAsDemoUser(page);
    await loginPage.logout();

    await expect(page).toHaveURL(/\/login\?loggedOut=1$/);
    await expect(loginPage.statusBanner).toHaveText('You have been logged out successfully.');

    // Verify protected routes redirect back to login after logout
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login$/);
  });
});
