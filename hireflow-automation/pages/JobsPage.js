/**
 * Page Object for the HireFlow Job Listings and Search page (/jobs).
 * Encapsulates search input, location/job type filters, and job card locators.
 */
class JobsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: 'Find Your Next Tech Role' });
    this.keywordInput = page.getByLabel('Job Title or Keyword');
    this.locationSelect = page.getByLabel('Location');
    this.jobTypeSelect = page.getByLabel('Job Type');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.clearFiltersLink = page.getByRole('link', { name: 'Clear Filters' });
    this.resultsCount = page.getByTestId('results-count');
    this.jobCards = page.getByTestId('job-card');
    this.noJobsMessage = page.getByTestId('no-jobs-message');
  }

  async goto() {
    await this.page.goto('/jobs');
  }

  async searchByKeyword(keyword) {
    await this.keywordInput.fill(keyword);
    await this.searchButton.click();
  }

  async filterByLocation(location) {
    await this.locationSelect.selectOption(location);
    await this.searchButton.click();
  }

  async filterByJobType(jobType) {
    await this.jobTypeSelect.selectOption(jobType);
    await this.searchButton.click();
  }

  async searchAndFilter({ keyword = '', location = '', jobType = '' }) {
    if (keyword) {
      await this.keywordInput.fill(keyword);
    }
    if (location) {
      await this.locationSelect.selectOption(location);
    }
    if (jobType) {
      await this.jobTypeSelect.selectOption(jobType);
    }
    await this.searchButton.click();
  }

  async clearFilters() {
    await this.clearFiltersLink.click();
  }

  /**
   * Returns the job card matching a specific job title.
   * @param {string} jobTitle
   */
  getJobCardByTitle(jobTitle) {
    return this.jobCards.filter({
      has: this.page.getByRole('heading', { name: jobTitle, exact: true })
    });
  }

  /**
   * Opens the Job Details page for a given job title.
   * @param {string} jobTitle
   */
  async openJobDetails(jobTitle) {
    const card = this.getJobCardByTitle(jobTitle);
    await card.getByRole('link', { name: 'View Details' }).click();
  }
}

module.exports = { JobsPage };
