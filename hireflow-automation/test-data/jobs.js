// Test data for job search, filtering, and job details verification.

const searchData = {
  titleKeyword: 'Senior QA Automation Engineer',
  partialKeyword: 'QA',
  invalidKeyword: 'BlockchainAstronautXYZ123',
  locationFilter: 'Bengaluru',
  jobTypeFilter: 'Internship',
  internshipJobTitle: 'QA Intern'
};

const expectedJobDetails = {
  title: 'Senior QA Automation Engineer',
  company: 'FinPulse Technologies',
  location: 'Bengaluru',
  jobType: 'Full-Time',
  descriptionSnippet: 'Senior QA Automation Engineer to build reliable, maintainable browser test suites'
};

module.exports = {
  searchData,
  expectedJobDetails
};
