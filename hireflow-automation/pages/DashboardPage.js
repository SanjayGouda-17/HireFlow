/**
 * Page Object for the HireFlow Candidate Dashboard page (/dashboard).
 */
class DashboardPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.welcomeHeading = page.locator('h1');
    this.navUserName = page.getByTestId('nav-user-name');
    this.totalStat = page.getByTestId('stat-total');
    this.submittedStat = page.getByTestId('stat-submitted');
    this.reviewStat = page.getByTestId('stat-review');
    this.shortlistedStat = page.getByTestId('stat-shortlisted');
    this.applicationRows = page.getByTestId('application-row');
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async goto() {
    await this.page.goto('/dashboard');
  }

  /**
   * Returns the table row for a specific applied job title.
   * @param {string} jobTitle
   */
  getApplicationRowByJobTitle(jobTitle) {
    return this.applicationRows.filter({
      has: this.page.getByRole('link', { name: jobTitle, exact: true })
    });
  }

  /**
   * Returns the status badge inside the row for a specific applied job title.
   * @param {string} jobTitle
   */
  getStatusForJob(jobTitle) {
    return this.getApplicationRowByJobTitle(jobTitle).getByTestId('application-status');
  }
}

module.exports = { DashboardPage };
