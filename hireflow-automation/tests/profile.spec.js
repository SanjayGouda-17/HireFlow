const { test, expect } = require('@playwright/test');
const { ProfilePage } = require('../pages/ProfilePage');
const { validUser, updatedProfile } = require('../test-data/users');
const { loginAsDemoUser } = require('../utils/authHelper');

test.describe('Candidate Profile', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDemoUser(page);
    const profilePage = new ProfilePage(page);
    await profilePage.goto();
  });

  test('should view candidate profile information', async ({ page }) => {
    const profilePage = new ProfilePage(page);

    await expect(profilePage.heading).toBeVisible();
    await expect(profilePage.displayName).toHaveText(validUser.fullName);
    await expect(profilePage.emailInput).toHaveValue(validUser.email);
    await expect(profilePage.displayLocation).toHaveText('Bengaluru');
    await expect(profilePage.displayHeadline).toContainText('QA Automation Engineer');
  });

  test('should update profile information and verify saved data persists after reload', async ({
    page
  }) => {
    const profilePage = new ProfilePage(page);

    await profilePage.updateProfile(updatedProfile);

    await expect(profilePage.successBanner).toHaveText('Profile updated successfully!');
    await expect(profilePage.displayName).toHaveText(updatedProfile.fullName);
    await expect(profilePage.displayLocation).toHaveText(updatedProfile.location);
    await expect(profilePage.displayHeadline).toHaveText(updatedProfile.headline);
    await expect(profilePage.displaySkills).toHaveText(updatedProfile.skills);

    // Reload the page to verify the updated profile was persisted in the session
    await page.reload();

    await expect(profilePage.fullNameInput).toHaveValue(updatedProfile.fullName);
    await expect(profilePage.phoneInput).toHaveValue(updatedProfile.phone);
    await expect(profilePage.locationInput).toHaveValue(updatedProfile.location);
    await expect(profilePage.headlineInput).toHaveValue(updatedProfile.headline);
    await expect(profilePage.skillsInput).toHaveValue(updatedProfile.skills);
    await expect(profilePage.bioInput).toHaveValue(updatedProfile.bio);
  });
});
