# HireFlow – Playwright QA Automation Framework (JavaScript / CommonJS)

A beginner-friendly, intermediate-level end-to-end (E2E) test automation framework built with **Playwright Test** and **JavaScript (CommonJS)** using the **Page Object Model (POM)** pattern.

---

## 1. Application Under Test

This repository includes a lightweight, standalone local web application (`../hireflow-demo-app`) built specifically for QA automation practice. No external database, Docker container, or internet access is required.

Supported workflows:
- **Authentication**: Candidate login, invalid login validation, and logout
- **Job Search & Filters**: Search by keyword/title, invalid keyword empty state, filter by location and job type
- **Job Details**: View full job title, company, metadata, and job description
- **Job Application Form**: Submit valid applications, validate required fields, validate invalid inputs, and verify confirmation details
- **Candidate Profile**: View saved profile details, edit profile fields, and verify persistence
- **Candidate Dashboard**: Verify application summary counts, applied jobs table, and hiring status badges (`Submitted`, `Under Review`, `Shortlisted`)

**Demo Candidate Credentials:**
- **Email:** `candidate@hireflow.demo`
- **Password:** `HireFlow123!`

---

## 2. Project Structure

```text
HireFlow/
├── hireflow-demo-app/             # Lightweight local Node.js job portal demo app
│   ├── data/jobs.js               # Seeded job listings, demo user, and initial state
│   ├── public/styles.css          # Clean UI styling
│   ├── views/pages.js             # Semantic HTML page templates
│   ├── server.js                  # Built-in Node.js HTTP server (port 3000)
│   └── package.json
│
└── hireflow-automation/           # Playwright QA Automation Framework
    ├── pages/                     # Page Object Model (POM) classes
    │   ├── DashboardPage.js
    │   ├── JobApplyPage.js
    │   ├── JobDetailsPage.js
    │   ├── JobsPage.js
    │   ├── LoginPage.js
    │   └── ProfilePage.js
    ├── tests/                     # Independent test specs organized by feature
    │   ├── auth.spec.js
    │   ├── dashboard.spec.js
    │   ├── job-application.spec.js
    │   ├── job-details.spec.js
    │   ├── job-search.spec.js
    │   └── profile.spec.js
    ├── test-data/                 # Separated test inputs and expected values
    │   ├── applications.js
    │   ├── jobs.js
    │   └── users.js
    ├── utils/                     # Reusable helpers
    │   └── authHelper.js
    ├── playwright.config.js       # Playwright config (Chromium default, reports, webServer)
    ├── package.json
    └── README.md
```

---

## 3. Prerequisites

- **Node.js** (v18 or later recommended)
- **npm**
- Playwright browsers installed (Chromium is default; Firefox and WebKit are optional)

---

## 4. Setup Instructions

1. Open a terminal and navigate to the automation folder:
   ```bash
   cd hireflow-automation
   ```
2. Install project dependencies:
   ```bash
   npm install
   ```
3. (If browsers are not yet installed on your machine) install Playwright browsers:
   ```bash
   npx playwright install
   ```

---

## 5. Running the Tests

Playwright is configured with `webServer` in `playwright.config.js`, so it **automatically starts and stops** the local `hireflow-demo-app` server when you run tests.

### Run all tests (Chromium - default)
```bash
npm test
```

### Run tests in headed mode (watch the browser)
```bash
npm run test:headed
```

### Run a single test file
```bash
npx playwright test tests/auth.spec.js
```

### Run optional browsers (Firefox / WebKit / All)
```bash
npm run test:firefox
npm run test:webkit
npm run test:all-browsers
```

### Run the local demo app manually (optional)
If you want to explore the HireFlow portal manually in your browser:
```bash
cd ../hireflow-demo-app
npm start
```
Then open `http://127.0.0.1:3000`.

---

## 6. Viewing Reports, Screenshots, and Traces

- **HTML Report**: Generated automatically in `playwright-report/` after every test run. Open it with:
  ```bash
  npm run report
  ```
- **Screenshots on Failure**: Automatically captured (`screenshot: 'only-on-failure'`) and attached inside the HTML report and `test-results/`.
- **Traces on Failure**: Automatically retained (`trace: 'retain-on-failure'`) so you can inspect DOM snapshots, console logs, and network requests in Playwright Trace Viewer.

---

## 7. Key Design Practices Used

- **Page Object Model (POM)**: Separates page locators and user actions (`pages/`) from test assertions (`tests/`) and test inputs (`test-data/`).
- **Web-First Assertions**: Uses `await expect(locator).toBeVisible()`, `toHaveText()`, `toHaveValue()`, and `toHaveURL()` so Playwright automatically waits and retries until conditions are met.
- **Semantic Locators**: Prefers `getByRole`, `getByLabel`, and `getByTestId` over brittle CSS/XPath chains.
- **Test Independence**: Each test runs in an isolated browser context with its own server session cookie, so tests can run in any order or in parallel without interfering with one another.
- **Reusable Login Helper**: `beforeEach` hooks call `loginAsDemoUser(page)` from `utils/authHelper.js` to avoid duplicating login steps.
