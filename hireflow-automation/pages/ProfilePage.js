/**
 * Page Object for the HireFlow Candidate Profile page (/profile).
 */
class ProfilePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Candidate Profile' });
    this.summaryCard = page.getByTestId('profile-summary-card');
    this.displayName = page.getByTestId('profile-display-name');
    this.displayHeadline = page.getByTestId('profile-display-headline');
    this.displayLocation = page.getByTestId('profile-display-location');
    this.displaySkills = page.getByTestId('profile-display-skills');

    this.fullNameInput = page.getByLabel(/Full Name/i);
    this.emailInput = page.getByLabel(/Email Address/i);
    this.phoneInput = page.getByLabel(/Phone Number/i);
    this.locationInput = page.getByLabel(/Location/i);
    this.headlineInput = page.getByLabel(/Headline/i);
    this.skillsInput = page.getByLabel(/Skills/i);
    this.bioInput = page.getByLabel(/Bio/i);
    this.saveButton = page.getByRole('button', { name: 'Save Profile' });

    this.successBanner = page.getByRole('status');
    this.errorAlert = page.getByRole('alert');
  }

  async goto() {
    await this.page.goto('/profile');
  }

  async updateProfile(data) {
    await this.fullNameInput.fill(data.fullName);
    await this.phoneInput.fill(data.phone);
    await this.locationInput.fill(data.location);
    await this.headlineInput.fill(data.headline);
    await this.skillsInput.fill(data.skills);
    await this.bioInput.fill(data.bio);
    await this.saveButton.click();
  }
}

module.exports = { ProfilePage };
