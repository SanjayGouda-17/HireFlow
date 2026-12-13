// Test data for job application form positive and negative test scenarios.

const validApplication = {
  fullName: 'Aarav Sharma',
  email: 'aarav.qa@example.com',
  phone: '9876543210',
  experience: '4',
  portfolioUrl: 'https://linkedin.com/in/aarav-sharma-qa',
  coverLetter:
    'I have four years of experience building maintainable Playwright and JavaScript automation frameworks.'
};

const invalidApplicationInput = {
  fullName: 'Aarav Sharma',
  email: 'not-an-email',
  phone: '12345',
  experience: '-2',
  portfolioUrl: 'ftp://invalid-link',
  coverLetter: 'Too short'
};

module.exports = {
  validApplication,
  invalidApplicationInput
};
