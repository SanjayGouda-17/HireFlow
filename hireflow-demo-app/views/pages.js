// HTML view renderers for the HireFlow demo portal.
// Uses simple template strings and HTML escaping so there are zero template-engine dependencies.

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderLayout({ title, user, activeNav, body }) {
  const navAuthSection = user
    ? `
      <a href="/jobs" class="${activeNav === 'jobs' ? 'active' : ''}">Jobs</a>
      <a href="/dashboard" class="${activeNav === 'dashboard' ? 'active' : ''}">Dashboard</a>
      <a href="/profile" class="${activeNav === 'profile' ? 'active' : ''}">Profile</a>
      <span class="user-pill" data-testid="nav-user-name">${escapeHtml(user.fullName)}</span>
      <form action="/logout" method="POST" style="display:inline;">
        <button type="submit" class="btn btn-danger-outline">Logout</button>
      </form>
    `
    : `
      <a href="/jobs" class="${activeNav === 'jobs' ? 'active' : ''}">Jobs</a>
      <a href="/login" class="${activeNav === 'login' ? 'active' : ''}">Login</a>
    `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} | HireFlow</title>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <header class="navbar">
    <div class="container navbar-inner">
      <a href="/jobs" class="brand">HireFlow</a>
      <nav class="nav-links" aria-label="Main navigation">
        ${navAuthSection}
      </nav>
    </div>
  </header>

  <main class="container">
    ${body}
  </main>

  <footer class="footer">
    <div class="container">
      HireFlow Demo Job Portal &mdash; Local QA Automation Practice Environment
    </div>
  </footer>
</body>
</html>`;
}

function renderLoginPage({ user, error = '', emailValue = '', infoMessage = '' }) {
  return renderLayout({
    title: 'Login',
    user,
    activeNav: 'login',
    body: `
      <section class="auth-wrapper">
        <div class="card">
          <h1>Sign in to HireFlow</h1>
          <p style="color: var(--muted); margin-top: 0;">Access your candidate profile, applications, and dashboard.</p>

          <div class="demo-hint">
            <strong>Demo Candidate Account:</strong><br />
            Email: <code>candidate@hireflow.demo</code><br />
            Password: <code>HireFlow123!</code>
          </div>

          ${infoMessage ? `<div class="alert alert-success" role="status">${escapeHtml(infoMessage)}</div>` : ''}
          ${error ? `<div class="alert alert-error" role="alert">${escapeHtml(error)}</div>` : ''}

          <form action="/login" method="POST" novalidate>
            <div class="form-group">
              <label for="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value="${escapeHtml(emailValue)}"
                autocomplete="username"
              />
            </div>

            <div class="form-group">
              <label for="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autocomplete="current-password"
              />
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%;">Sign In</button>
          </form>
        </div>
      </section>
    `
  });
}

function renderJobsPage({ user, jobs, filters, locations, jobTypes }) {
  const locationOptions = locations
    .map(
      (loc) =>
        `<option value="${escapeHtml(loc)}" ${filters.location === loc ? 'selected' : ''}>${escapeHtml(loc)}</option>`
    )
    .join('');

  const typeOptions = jobTypes
    .map(
      (type) =>
        `<option value="${escapeHtml(type)}" ${filters.jobType === type ? 'selected' : ''}>${escapeHtml(type)}</option>`
    )
    .join('');

  const jobCardsHtml =
    jobs.length > 0
      ? `<div class="jobs-grid" data-testid="jobs-list">
          ${jobs
            .map(
              (job) => `
            <article class="job-card" data-testid="job-card">
              <div>
                <h2>${escapeHtml(job.title)}</h2>
                <p class="job-company">${escapeHtml(job.company)}</p>
                <div class="job-meta">
                  <span class="badge">${escapeHtml(job.location)}</span>
                  <span class="badge">${escapeHtml(job.jobType)}</span>
                  <span class="badge">${escapeHtml(job.salary)}</span>
                </div>
                <p style="color: var(--muted); margin: 0;">${escapeHtml(job.summary)}</p>
              </div>
              <div>
                <a href="/jobs/${escapeHtml(job.id)}" class="btn btn-primary">View Details</a>
              </div>
            </article>
          `
            )
            .join('')}
        </div>`
      : `<div class="card" data-testid="no-jobs-message">
          <h2>No jobs found</h2>
          <p style="color: var(--muted);">No jobs found matching your search criteria. Try clearing your filters or using another keyword.</p>
          <a href="/jobs" class="btn btn-secondary">Reset Search</a>
        </div>`;

  return renderLayout({
    title: 'Job Listings',
    user,
    activeNav: 'jobs',
    body: `
      <section class="hero">
        <h1>Find Your Next Tech Role</h1>
        <p>Explore curated QA, Engineering, and Product opportunities on HireFlow.</p>
      </section>

      <section class="card">
        <form action="/jobs" method="GET" class="filter-bar" aria-label="Job search and filters">
          <div class="form-group">
            <label for="search-keyword">Job Title or Keyword</label>
            <input
              id="search-keyword"
              name="q"
              type="text"
              placeholder="Search by job title or keyword..."
              value="${escapeHtml(filters.q)}"
            />
          </div>

          <div class="form-group">
            <label for="filter-location">Location</label>
            <select id="filter-location" name="location">
              <option value="">All Locations</option>
              ${locationOptions}
            </select>
          </div>

          <div class="form-group">
            <label for="filter-job-type">Job Type</label>
            <select id="filter-job-type" name="jobType">
              <option value="">All Types</option>
              ${typeOptions}
            </select>
          </div>

          <button type="submit" class="btn btn-primary">Search</button>
          <a href="/jobs" class="btn btn-secondary">Clear Filters</a>
        </form>
      </section>

      <div class="results-meta">
        <span data-testid="results-count">Showing ${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'}</span>
      </div>

      ${jobCardsHtml}
    `
  });
}

function renderJobDetailsPage({ user, job, alreadyApplied }) {
  const responsibilitiesHtml = job.responsibilities.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const requirementsHtml = job.requirements.map((item) => `<li>${escapeHtml(item)}</li>`).join('');

  const applyActionHtml = alreadyApplied
    ? `<span class="badge badge-submitted" data-testid="already-applied-badge">Already Applied</span>`
    : `<a href="/jobs/${escapeHtml(job.id)}/apply" class="btn btn-primary">Apply Now</a>`;

  return renderLayout({
    title: job.title,
    user,
    activeNav: 'jobs',
    body: `
      <p><a href="/jobs">&larr; Back to Job Listings</a></p>
      <article class="card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:16px;">
          <div>
            <h1 style="margin:0 0 6px;">${escapeHtml(job.title)}</h1>
            <p class="job-company" data-testid="job-company" style="font-size:1.05rem;">${escapeHtml(job.company)}</p>
            <div class="job-meta">
              <span class="badge" data-testid="job-location">${escapeHtml(job.location)}</span>
              <span class="badge" data-testid="job-type">${escapeHtml(job.jobType)}</span>
              <span class="badge">${escapeHtml(job.salary)}</span>
              <span class="badge">Posted ${escapeHtml(job.postedDate)}</span>
            </div>
          </div>
          <div>
            ${applyActionHtml}
          </div>
        </div>

        <hr style="border:none; border-top:1px solid var(--border); margin:20px 0;" />

        <h2>Job Description</h2>
        <p data-testid="job-description">${escapeHtml(job.description)}</p>

        <h3>Key Responsibilities</h3>
        <ul>${responsibilitiesHtml}</ul>

        <h3>Requirements</h3>
        <ul>${requirementsHtml}</ul>
      </article>
    `
  });
}

function renderJobApplyPage({ user, job, values, errors = {}, formError = '', confirmation = null }) {
  if (confirmation) {
    return renderLayout({
      title: 'Application Submitted',
      user,
      activeNav: 'jobs',
      body: `
        <section class="card" data-testid="application-confirmation">
          <div class="alert alert-success" role="status">
            Application Submitted Successfully!
          </div>
          <h1>Thank you, ${escapeHtml(confirmation.applicantName)}!</h1>
          <p>Your application for <strong>${escapeHtml(job.title)}</strong> at <strong>${escapeHtml(job.company)}</strong> has been received.</p>
          <p><strong>Reference ID:</strong> <span data-testid="confirmation-reference">${escapeHtml(confirmation.referenceId)}</span></p>
          <p><strong>Status:</strong> <span class="badge badge-submitted">${escapeHtml(confirmation.status)}</span></p>
          <div style="display:flex; gap:12px; margin-top:20px;">
            <a href="/dashboard" class="btn btn-primary">View on Dashboard</a>
            <a href="/jobs" class="btn btn-secondary">Browse More Jobs</a>
          </div>
        </section>
      `
    });
  }

  return renderLayout({
    title: `Apply - ${job.title}`,
    user,
    activeNav: 'jobs',
    body: `
      <p><a href="/jobs/${escapeHtml(job.id)}">&larr; Back to ${escapeHtml(job.title)}</a></p>
      <section class="card">
        <h1>Apply for ${escapeHtml(job.title)}</h1>
        <p style="color: var(--muted); margin-top: 0;">${escapeHtml(job.company)} &bull; ${escapeHtml(job.location)} &bull; ${escapeHtml(job.jobType)}</p>

        ${formError ? `<div class="alert alert-error" role="alert">${escapeHtml(formError)}</div>` : ''}

        <form action="/jobs/${escapeHtml(job.id)}/apply" method="POST" novalidate>
          <div class="form-group">
            <label for="applicant-name">Full Name *</label>
            <input id="applicant-name" name="fullName" type="text" value="${escapeHtml(values.fullName)}" />
            ${errors.fullName ? `<div class="field-error" data-testid="error-fullName">${escapeHtml(errors.fullName)}</div>` : ''}
          </div>

          <div class="form-group">
            <label for="applicant-email">Email Address *</label>
            <input id="applicant-email" name="email" type="email" value="${escapeHtml(values.email)}" />
            ${errors.email ? `<div class="field-error" data-testid="error-email">${escapeHtml(errors.email)}</div>` : ''}
          </div>

          <div class="form-group">
            <label for="applicant-phone">Phone Number *</label>
            <input id="applicant-phone" name="phone" type="text" placeholder="e.g. 9876543210" value="${escapeHtml(values.phone)}" />
            ${errors.phone ? `<div class="field-error" data-testid="error-phone">${escapeHtml(errors.phone)}</div>` : ''}
          </div>

          <div class="form-group">
            <label for="applicant-experience">Years of Experience *</label>
            <input id="applicant-experience" name="experience" type="text" placeholder="e.g. 3" value="${escapeHtml(values.experience)}" />
            ${errors.experience ? `<div class="field-error" data-testid="error-experience">${escapeHtml(errors.experience)}</div>` : ''}
          </div>

          <div class="form-group">
            <label for="applicant-portfolio">Portfolio or LinkedIn URL (Optional)</label>
            <input id="applicant-portfolio" name="portfolioUrl" type="url" placeholder="https://linkedin.com/in/your-profile" value="${escapeHtml(values.portfolioUrl)}" />
            ${errors.portfolioUrl ? `<div class="field-error" data-testid="error-portfolioUrl">${escapeHtml(errors.portfolioUrl)}</div>` : ''}
          </div>

          <div class="form-group">
            <label for="applicant-cover-letter">Cover Letter *</label>
            <textarea id="applicant-cover-letter" name="coverLetter" rows="4" placeholder="Briefly explain why you are a good fit for this role...">${escapeHtml(values.coverLetter)}</textarea>
            ${errors.coverLetter ? `<div class="field-error" data-testid="error-coverLetter">${escapeHtml(errors.coverLetter)}</div>` : ''}
          </div>

          <button type="submit" class="btn btn-primary">Submit Application</button>
        </form>
      </section>
    `
  });
}

function renderProfilePage({ user, profile, successMessage = '', errorMessage = '' }) {
  return renderLayout({
    title: 'Candidate Profile',
    user,
    activeNav: 'profile',
    body: `
      <section class="card">
        <h1>Candidate Profile</h1>
        <p style="color: var(--muted); margin-top: 0;">Keep your contact details and skills up to date.</p>

        ${successMessage ? `<div class="alert alert-success" role="status">${escapeHtml(successMessage)}</div>` : ''}
        ${errorMessage ? `<div class="alert alert-error" role="alert">${escapeHtml(errorMessage)}</div>` : ''}

        <div class="card" style="background: var(--bg); margin-bottom: 20px;" data-testid="profile-summary-card">
          <h2 style="margin-top:0; font-size:1.1rem;" data-testid="profile-display-name">${escapeHtml(profile.fullName)}</h2>
          <p style="margin:4px 0;"><strong>Headline:</strong> <span data-testid="profile-display-headline">${escapeHtml(profile.headline)}</span></p>
          <p style="margin:4px 0;"><strong>Location:</strong> <span data-testid="profile-display-location">${escapeHtml(profile.location)}</span></p>
          <p style="margin:4px 0;"><strong>Skills:</strong> <span data-testid="profile-display-skills">${escapeHtml(profile.skills)}</span></p>
        </div>

        <form action="/profile" method="POST" novalidate>
          <div class="form-group">
            <label for="profile-full-name">Full Name *</label>
            <input id="profile-full-name" name="fullName" type="text" value="${escapeHtml(profile.fullName)}" />
          </div>

          <div class="form-group">
            <label for="profile-email">Email Address</label>
            <input id="profile-email" name="email" type="email" value="${escapeHtml(profile.email)}" readonly />
          </div>

          <div class="form-group">
            <label for="profile-phone">Phone Number *</label>
            <input id="profile-phone" name="phone" type="text" value="${escapeHtml(profile.phone)}" />
          </div>

          <div class="form-group">
            <label for="profile-location">Location *</label>
            <input id="profile-location" name="location" type="text" value="${escapeHtml(profile.location)}" />
          </div>

          <div class="form-group">
            <label for="profile-headline">Headline *</label>
            <input id="profile-headline" name="headline" type="text" value="${escapeHtml(profile.headline)}" />
          </div>

          <div class="form-group">
            <label for="profile-skills">Skills *</label>
            <input id="profile-skills" name="skills" type="text" value="${escapeHtml(profile.skills)}" />
          </div>

          <div class="form-group">
            <label for="profile-bio">Bio</label>
            <textarea id="profile-bio" name="bio" rows="3">${escapeHtml(profile.bio)}</textarea>
          </div>

          <button type="submit" class="btn btn-primary">Save Profile</button>
        </form>
      </section>
    `
  });
}

function getStatusBadgeClass(status) {
  if (status === 'Shortlisted') return 'badge-shortlisted';
  if (status === 'Under Review') return 'badge-review';
  return 'badge-submitted';
}

function renderDashboardPage({ user, applications }) {
  const totalCount = applications.length;
  const submittedCount = applications.filter((app) => app.status === 'Submitted').length;
  const reviewCount = applications.filter((app) => app.status === 'Under Review').length;
  const shortlistedCount = applications.filter((app) => app.status === 'Shortlisted').length;

  const rowsHtml =
    applications.length > 0
      ? applications
          .map(
            (app) => `
          <tr data-testid="application-row">
            <td><a href="/jobs/${escapeHtml(app.jobId)}">${escapeHtml(app.jobTitle)}</a></td>
            <td>${escapeHtml(app.company)}</td>
            <td>${escapeHtml(app.location)}</td>
            <td>${escapeHtml(app.appliedDate)}</td>
            <td><span class="badge ${getStatusBadgeClass(app.status)}" data-testid="application-status">${escapeHtml(app.status)}</span></td>
          </tr>
        `
          )
          .join('')
      : `<tr><td colspan="5">You have not applied to any jobs yet.</td></tr>`;

  return renderLayout({
    title: 'Candidate Dashboard',
    user,
    activeNav: 'dashboard',
    body: `
      <section style="margin-bottom: 20px;">
        <h1>Welcome back, ${escapeHtml(user.fullName)}</h1>
        <p style="color: var(--muted); margin-top: 0;">Track your submitted applications and hiring statuses.</p>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Total Applications</div>
          <div class="stat-value" data-testid="stat-total">${totalCount}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Submitted</div>
          <div class="stat-value" data-testid="stat-submitted">${submittedCount}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Under Review</div>
          <div class="stat-value" data-testid="stat-review">${reviewCount}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Shortlisted</div>
          <div class="stat-value" data-testid="stat-shortlisted">${shortlistedCount}</div>
        </div>
      </section>

      <section class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h2 style="margin:0;">Applied Jobs</h2>
          <a href="/jobs" class="btn btn-secondary">Browse Jobs</a>
        </div>
        <table>
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Company</th>
              <th>Location</th>
              <th>Applied Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody data-testid="applied-jobs-table-body">
            ${rowsHtml}
          </tbody>
        </table>
      </section>
    `
  });
}

module.exports = {
  renderLoginPage,
  renderJobsPage,
  renderJobDetailsPage,
  renderJobApplyPage,
  renderProfilePage,
  renderDashboardPage
};
