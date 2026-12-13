// Test data for authentication and candidate profile scenarios.

const validUser = {
  email: 'candidate@hireflow.demo',
  password: 'HireFlow123!',
  fullName: 'Aarav Sharma'
};

const invalidLoginCases = {
  wrongPassword: {
    email: 'candidate@hireflow.demo',
    password: 'WrongPassword999',
    expectedError: 'Invalid email or password.'
  },
  unknownEmail: {
    email: 'nobody@hireflow.demo',
    password: 'HireFlow123!',
    expectedError: 'Invalid email or password.'
  },
  emptyCredentials: {
    email: '',
    password: '',
    expectedError: 'Email and password are required.'
  }
};

const updatedProfile = {
  fullName: 'Aarav Sharma QA',
  phone: '9988776655',
  location: 'Pune',
  headline: 'Lead QA Automation Engineer (Playwright)',
  skills: 'JavaScript, Playwright, REST API Testing, CI/CD',
  bio: 'Updated bio: Building clean, reliable test automation suites for web portals.'
};

module.exports = {
  validUser,
  invalidLoginCases,
  updatedProfile
};
