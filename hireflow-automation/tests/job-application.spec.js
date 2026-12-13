const { test, expect } = require('@playwright/test');
const { JobsPage } = require('../pages/JobsPage');
const { JobDetailsPage } = require('../pages/JobDetailsPage');
const { JobApplyPage } = require('../pages/JobApplyPage');
const { expectedJobDetails } = require('../test-data/jobs');
const { validApplication, invalidApplicationInput } = require('../test-data/applications');
const { loginAsDemoUser } = require('../utils/authHelper');

test.describe('Job Application', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDemoUser(page);

    const jobsPage = new JobsPage(page);
    const jobDetailsPage = new JobDetailsPage(page);

    await jobsPage.goto();
    await jobsPage.openJobDetails(expectedJobDetails.title);
    await jobDetailsPage.clickApplyNow();
    await expect(page).toHaveURL(/\/jobs\/job-101\/apply$/);
  });

  test('should submit a valid application and verify confirmation', async ({ page }) => {
    const jobApplyPage = new JobApplyPage(page);

    await jobApplyPage.submitApplication(validApplication);

    await expect(jobApplyPage.confirmationSection).toBeVisible();
    await expect(jobApplyPage.confirmationBanner).toHaveText('Application Submitted Successfully!');
    await expect(jobApplyPage.confirmationSection).toContainText(validApplication.fullName);
    await expect(jobApplyPage.confirmationSection).toContainText(expectedJobDetails.title);
    await expect(jobApplyPage.confirmationSection).toContainText(expectedJobDetails.company);
    await expect(jobApplyPage.confirmationReference).toHaveText(/^HF-2026-\d{4}$/);
  });

  test('should validate required fields when submitting an empty application', async ({ page }) => {
    const jobApplyPage = new JobApplyPage(page);

    await jobApplyPage.submit();

    await expect(jobApplyPage.formErrorAlert).toHaveText(
      'Please fix the highlighted errors before submitting.'
    );
    await expect(jobApplyPage.fullNameError).toHaveText('Full name is required.');
    await expect(jobApplyPage.emailError).toHaveText('Email address is required.');
    await expect(jobApplyPage.phoneError).toHaveText('Phone number is required.');
    await expect(jobApplyPage.experienceError).toHaveText('Years of experience is required.');
    await expect(jobApplyPage.coverLetterError).toHaveText('Cover letter is required.');
  });

  test('should show field validation errors for invalid form input', async ({ page }) => {
    const jobApplyPage = new JobApplyPage(page);

    await jobApplyPage.submitApplication(invalidApplicationInput);

    await expect(jobApplyPage.formErrorAlert).toBeVisible();
    await expect(jobApplyPage.emailError).toHaveText('Please enter a valid email address.');
    await expect(jobApplyPage.phoneError).toHaveText(
      'Please enter a valid 10 to 15 digit phone number.'
    );
    await expect(jobApplyPage.experienceError).toHaveText(
      'Experience must be a number between 0 and 50.'
    );
    await expect(jobApplyPage.portfolioError).toHaveText(
      'Portfolio URL must start with http:// or https://.'
    );
    await expect(jobApplyPage.coverLetterError).toHaveText(
      'Cover letter must be at least 20 characters.'
    );
  });
});
