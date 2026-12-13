/**
 * Page Object for the HireFlow Job Details page (/jobs/:id).
 */
class JobDetailsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.jobTitle = page.locator('article h1');
    this.companyName = page.getByTestId('job-company');
    this.locationBadge = page.getByTestId('job-location');
    this.jobTypeBadge = page.getByTestId('job-type');
    this.description = page.getByTestId('job-description');
    this.applyNowLink = page.getByRole('link', { name: 'Apply Now' });
    this.alreadyAppliedBadge = page.getByTestId('already-applied-badge');
    this.backToJobsLink = page.getByRole('link', { name: /Back to Job Listings/i });
  }

  async clickApplyNow() {
    await this.applyNowLink.click();
  }
}

module.exports = { JobDetailsPage };
