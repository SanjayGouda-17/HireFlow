const { test, expect } = require('@playwright/test');
const { JobsPage } = require('../pages/JobsPage');
const { JobDetailsPage } = require('../pages/JobDetailsPage');
const { expectedJobDetails } = require('../test-data/jobs');
const { loginAsDemoUser } = require('../utils/authHelper');

test.describe('Job Details', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDemoUser(page);
    const jobsPage = new JobsPage(page);
    await jobsPage.goto();
  });

  test('should open a job listing and verify title, company, and description', async ({ page }) => {
    const jobsPage = new JobsPage(page);
    const jobDetailsPage = new JobDetailsPage(page);

    await jobsPage.openJobDetails(expectedJobDetails.title);

    await expect(page).toHaveURL(/\/jobs\/job-101$/);
    await expect(jobDetailsPage.jobTitle).toHaveText(expectedJobDetails.title);
    await expect(jobDetailsPage.companyName).toHaveText(expectedJobDetails.company);
    await expect(jobDetailsPage.locationBadge).toHaveText(expectedJobDetails.location);
    await expect(jobDetailsPage.jobTypeBadge).toHaveText(expectedJobDetails.jobType);
    await expect(jobDetailsPage.description).toContainText(expectedJobDetails.descriptionSnippet);
    await expect(jobDetailsPage.applyNowLink).toBeVisible();
  });
});
