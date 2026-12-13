const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../pages/DashboardPage');
const { JobsPage } = require('../pages/JobsPage');
const { JobDetailsPage } = require('../pages/JobDetailsPage');
const { JobApplyPage } = require('../pages/JobApplyPage');
const { expectedJobDetails } = require('../test-data/jobs');
const { validApplication } = require('../test-data/applications');
const { loginAsDemoUser } = require('../utils/authHelper');

test.describe('Candidate Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDemoUser(page);
  });

  test('should display applied jobs and their current application statuses', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await expect(dashboardPage.totalStat).toHaveText('2');
    await expect(dashboardPage.reviewStat).toHaveText('1');
    await expect(dashboardPage.shortlistedStat).toHaveText('1');

    await expect(dashboardPage.getApplicationRowByJobTitle('SDET - Playwright & API')).toBeVisible();
    await expect(dashboardPage.getStatusForJob('SDET - Playwright & API')).toHaveText(
      'Under Review'
    );

    await expect(dashboardPage.getApplicationRowByJobTitle('QA Intern')).toBeVisible();
    await expect(dashboardPage.getStatusForJob('QA Intern')).toHaveText('Shortlisted');
  });

  test('should show newly submitted application on dashboard with Submitted status', async ({
    page
  }) => {
    const jobsPage = new JobsPage(page);
    const jobDetailsPage = new JobDetailsPage(page);
    const jobApplyPage = new JobApplyPage(page);
    const dashboardPage = new DashboardPage(page);

    // Apply for a new job
    await jobsPage.goto();
    await jobsPage.openJobDetails(expectedJobDetails.title);
    await jobDetailsPage.clickApplyNow();
    await jobApplyPage.submitApplication(validApplication);

    await expect(jobApplyPage.confirmationBanner).toHaveText('Application Submitted Successfully!');

    // Navigate to Dashboard and verify the new application appears with status "Submitted"
    await jobApplyPage.viewDashboardLink.click();
    await expect(page).toHaveURL(/\/dashboard$/);

    await expect(dashboardPage.totalStat).toHaveText('3');
    await expect(dashboardPage.submittedStat).toHaveText('1');
    await expect(dashboardPage.getApplicationRowByJobTitle(expectedJobDetails.title)).toBeVisible();
    await expect(dashboardPage.getStatusForJob(expectedJobDetails.title)).toHaveText('Submitted');
  });
});
