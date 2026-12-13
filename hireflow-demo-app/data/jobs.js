// Seed data for the local HireFlow demo job portal.
// Each browser session receives its own copy of candidate profile and applications
// so automated tests remain completely independent.

const DEMO_USER = {
  email: 'candidate@hireflow.demo',
  password: 'HireFlow123!',
  fullName: 'Aarav Sharma'
};

const JOBS = [
  {
    id: 'job-101',
    title: 'Senior QA Automation Engineer',
    company: 'FinPulse Technologies',
    location: 'Bengaluru',
    jobType: 'Full-Time',
    salary: '₹18–24 LPA',
    postedDate: '2026-12-01',
    summary: 'Lead end-to-end test automation with Playwright and JavaScript across core fintech web apps.',
    description:
      'FinPulse Technologies is looking for a Senior QA Automation Engineer to build reliable, maintainable browser test suites using Playwright and JavaScript. You will collaborate closely with product engineers to catch regressions early and improve release confidence.',
    responsibilities: [
      'Design and maintain Page Object Model test suites in Playwright.',
      'Automate authentication, checkout, and dashboard regression flows.',
      'Integrate automated HTML test reports into CI pipelines.',
      'Mentor junior QA engineers on locator strategy and debugging traces.'
    ],
    requirements: [
      '3+ years of experience in web UI test automation.',
      'Strong proficiency in JavaScript and async/await.',
      'Hands-on experience with Playwright or Cypress.'
    ]
  },
  {
    id: 'job-102',
    title: 'Junior Frontend Developer',
    company: 'CloudCart Labs',
    location: 'Remote',
    jobType: 'Full-Time',
    salary: '₹8–12 LPA',
    postedDate: '2026-12-03',
    summary: 'Build accessible, responsive e-commerce storefronts using modern HTML, CSS, and JavaScript.',
    description:
      'CloudCart Labs builds high-conversion storefronts for growing retail brands. As a Junior Frontend Developer, you will craft clean UI components, ensure semantic HTML accessibility, and write unit and UI tests.',
    responsibilities: [
      'Implement responsive web interfaces with clean HTML and CSS.',
      'Collaborate with UX designers to refine interactive forms and filters.',
      'Fix cross-browser layout bugs across Chromium, Firefox, and WebKit.'
    ],
    requirements: [
      '1+ year of frontend web development experience.',
      'Solid grasp of HTML5, CSS3, and ES6 JavaScript.',
      'Attention to detail and accessibility standards.'
    ]
  },
  {
    id: 'job-103',
    title: 'Backend Node.js Engineer',
    company: 'FinPulse Technologies',
    location: 'Hyderabad',
    jobType: 'Full-Time',
    salary: '₹15–20 LPA',
    postedDate: '2026-12-04',
    summary: 'Develop resilient REST APIs and background job processors in Node.js.',
    description:
      'Join our Hyderabad platform team to architect scalable Node.js services powering real-time payment workflows and candidate notifications.',
    responsibilities: [
      'Design clean RESTful endpoints and input validation middleware.',
      'Optimize service latency and write comprehensive integration tests.',
      'Partner with QA engineers to improve API observability.'
    ],
    requirements: [
      '2+ years building production Node.js applications.',
      'Experience with HTTP, authentication cookies, and relational data modeling.'
    ]
  },
  {
    id: 'job-104',
    title: 'QA Intern',
    company: 'PixelCraft Studio',
    location: 'Remote',
    jobType: 'Internship',
    salary: '₹25,000 / month',
    postedDate: '2026-12-06',
    summary: 'Learn manual and automated QA testing on real client web portals.',
    description:
      'PixelCraft Studio offers a structured 6-month QA Internship for aspiring test automation engineers. You will write test cases, log bug reports, and automate smoke suites using Playwright.',
    responsibilities: [
      'Execute manual exploratory tests on new UI features.',
      'Automate smoke test scenarios with Playwright Test.',
      'Document reproducible steps and attach failure screenshots.'
    ],
    requirements: [
      'Basic knowledge of JavaScript and HTML.',
      'Strong curiosity for finding edge cases and UI bugs.'
    ]
  },
  {
    id: 'job-105',
    title: 'Product Designer',
    company: 'NovaHealth Systems',
    location: 'Mumbai',
    jobType: 'Contract',
    salary: '₹12–16 LPA',
    postedDate: '2026-12-08',
    summary: 'Design intuitive patient and clinician dashboards on a 6-month contract.',
    description:
      'NovaHealth Systems is modernizing clinical scheduling workflows. We need a contract Product Designer to simplify multi-step forms and design clear status dashboards.',
    responsibilities: [
      'Create wireframes and interactive prototypes for web portals.',
      'Conduct usability reviews with healthcare coordinators.',
      'Deliver clear component specs to frontend and QA teams.'
    ],
    requirements: [
      '2+ years of product design experience for B2B web apps.',
      'Portfolio demonstrating form usability and dashboard design.'
    ]
  },
  {
    id: 'job-106',
    title: 'SDET - Playwright & API',
    company: 'AeroPay Solutions',
    location: 'Bengaluru',
    jobType: 'Part-Time',
    salary: '₹10–14 LPA',
    postedDate: '2026-12-10',
    summary: 'Part-time Software Development Engineer in Test focused on Playwright E2E and API checks.',
    description:
      'AeroPay Solutions is seeking a part-time SDET to strengthen automated quality gates across our merchant onboarding and payout portals.',
    responsibilities: [
      'Build data-driven Playwright tests for merchant onboarding.',
      'Maintain reusable test utilities and environment configs.',
      'Triage nightly test runs and trace artifacts.'
    ],
    requirements: [
      '2+ years in test automation with Playwright or similar frameworks.',
      'Comfortable reading HTML reports and Playwright traces.'
    ]
  }
];

function createDefaultProfile() {
  return {
    fullName: DEMO_USER.fullName,
    email: DEMO_USER.email,
    phone: '9876543210',
    location: 'Bengaluru',
    headline: 'QA Automation Engineer (Playwright & JavaScript)',
    skills: 'JavaScript, Playwright, Page Object Model, Manual Testing',
    bio: 'Passionate QA engineer focused on building clean, reliable end-to-end test automation frameworks.'
  };
}

function createDefaultApplications() {
  return [
    {
      referenceId: 'HF-2026-1001',
      jobId: 'job-106',
      jobTitle: 'SDET - Playwright & API',
      company: 'AeroPay Solutions',
      location: 'Bengaluru',
      appliedDate: '2026-12-11',
      status: 'Under Review'
    },
    {
      referenceId: 'HF-2026-1002',
      jobId: 'job-104',
      jobTitle: 'QA Intern',
      company: 'PixelCraft Studio',
      location: 'Remote',
      appliedDate: '2026-12-12',
      status: 'Shortlisted'
    }
  ];
}

module.exports = {
  DEMO_USER,
  JOBS,
  createDefaultProfile,
  createDefaultApplications
};
