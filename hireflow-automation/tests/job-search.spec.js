const { test, expect } = require('@playwright/test');
const { JobsPage } = require('../pages/JobsPage');
const { searchData } = require('../test-data/jobs');

test.describe('Job Search and Filters', () => {
  test.beforeEach(async ({ page }) => {
    const jobsPage = new JobsPage(page);
    await jobsPage.goto();
  });

  test('should display all job listings initially', async ({ page }) => {
    const jobsPage = new JobsPage(page);

    await expect(jobsPage.pageHeading).toBeVisible();
    await expect(jobsPage.jobCards).toHaveCount(6);
    await expect(jobsPage.resultsCount).toHaveText('Showing 6 jobs');
  });

  test('should search jobs by title', async ({ page }) => {
    const jobsPage = new JobsPage(page);

    await jobsPage.searchByKeyword(searchData.titleKeyword);

    await expect(jobsPage.jobCards).toHaveCount(1);
    await expect(jobsPage.resultsCount).toHaveText('Showing 1 job');
    await expect(jobsPage.getJobCardByTitle(searchData.titleKeyword)).toBeVisible();
  });

  test('should show empty state when searching with an invalid keyword', async ({ page }) => {
    const jobsPage = new JobsPage(page);

    await jobsPage.searchByKeyword(searchData.invalidKeyword);

    await expect(jobsPage.jobCards).toHaveCount(0);
    await expect(jobsPage.resultsCount).toHaveText('Showing 0 jobs');
    await expect(jobsPage.noJobsMessage).toBeVisible();
    await expect(jobsPage.noJobsMessage).toContainText('No jobs found matching your search criteria.');
  });

  test('should filter jobs by location', async ({ page }) => {
    const jobsPage = new JobsPage(page);

    await jobsPage.filterByLocation(searchData.locationFilter);

    await expect(jobsPage.jobCards).toHaveCount(2);
    await expect(jobsPage.resultsCount).toHaveText('Showing 2 jobs');

    const cardCount = await jobsPage.jobCards.count();
    for (let i = 0; i < cardCount; i++) {
      await expect(jobsPage.jobCards.nth(i)).toContainText(searchData.locationFilter);
    }
  });

  test('should filter jobs by job type', async ({ page }) => {
    const jobsPage = new JobsPage(page);

    await jobsPage.filterByJobType(searchData.jobTypeFilter);

    await expect(jobsPage.jobCards).toHaveCount(1);
    await expect(jobsPage.getJobCardByTitle(searchData.internshipJobTitle)).toBeVisible();
    await expect(jobsPage.jobCards.first()).toContainText(searchData.jobTypeFilter);
  });

  test('should verify combined search results and clear filters', async ({ page }) => {
    const jobsPage = new JobsPage(page);

    await jobsPage.searchAndFilter({
      keyword: searchData.partialKeyword,
      location: searchData.locationFilter
    });

    await expect(jobsPage.jobCards).toHaveCount(1);
    await expect(jobsPage.getJobCardByTitle(searchData.titleKeyword)).toBeVisible();

    await jobsPage.clearFilters();
    await expect(jobsPage.jobCards).toHaveCount(6);
    await expect(jobsPage.resultsCount).toHaveText('Showing 6 jobs');
  });
});
