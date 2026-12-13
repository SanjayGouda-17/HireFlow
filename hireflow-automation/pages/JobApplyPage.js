/**
 * Page Object for the HireFlow Job Application Form page (/jobs/:id/apply).
 */
class JobApplyPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.fullNameInput = page.getByLabel(/Full Name/i);
    this.emailInput = page.getByLabel(/Email Address/i);
    this.phoneInput = page.getByLabel(/Phone Number/i);
    this.experienceInput = page.getByLabel(/Years of Experience/i);
    this.portfolioInput = page.getByLabel(/Portfolio or LinkedIn URL/i);
    this.coverLetterInput = page.getByLabel(/Cover Letter/i);
    this.submitButton = page.getByRole('button', { name: 'Submit Application' });

    this.formErrorAlert = page.getByRole('alert');
    this.fullNameError = page.getByTestId('error-fullName');
    this.emailError = page.getByTestId('error-email');
    this.phoneError = page.getByTestId('error-phone');
    this.experienceError = page.getByTestId('error-experience');
    this.portfolioError = page.getByTestId('error-portfolioUrl');
    this.coverLetterError = page.getByTestId('error-coverLetter');

    this.confirmationSection = page.getByTestId('application-confirmation');
    this.confirmationBanner = page.getByRole('status');
    this.confirmationReference = page.getByTestId('confirmation-reference');
    this.viewDashboardLink = page.getByRole('link', { name: 'View on Dashboard' });
  }

  async fillApplicationForm(data) {
    if (data.fullName !== undefined) {
      await this.fullNameInput.fill(data.fullName);
    }
    if (data.email !== undefined) {
      await this.emailInput.fill(data.email);
    }
    if (data.phone !== undefined) {
      await this.phoneInput.fill(data.phone);
    }
    if (data.experience !== undefined) {
      await this.experienceInput.fill(String(data.experience));
    }
    if (data.portfolioUrl !== undefined) {
      await this.portfolioInput.fill(data.portfolioUrl);
    }
    if (data.coverLetter !== undefined) {
      await this.coverLetterInput.fill(data.coverLetter);
    }
  }

  async submit() {
    await this.submitButton.click();
  }

  async submitApplication(data) {
    await this.fillApplicationForm(data);
    await this.submit();
  }
}

module.exports = { JobApplyPage };
