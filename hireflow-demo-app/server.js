const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { URL } = require('url');

const {
  DEMO_USER,
  JOBS,
  createDefaultProfile,
  createDefaultApplications
} = require('./data/jobs');

const {
  renderLoginPage,
  renderJobsPage,
  renderJobDetailsPage,
  renderJobApplyPage,
  renderProfilePage,
  renderDashboardPage
} = require('./views/pages');

const PORT = Number(process.env.PORT) || 3000;
const SESSION_COOKIE_NAME = 'hireflow_session';

// In-memory session store: sessionId -> { user, profile, applications }
const sessions = new Map();

function parseCookies(req) {
  const cookieHeader = req.headers.cookie || '';
  const cookies = {};

  for (const part of cookieHeader.split(';')) {
    const [rawKey, ...rawVal] = part.trim().split('=');
    if (!rawKey) continue;
    cookies[rawKey] = decodeURIComponent(rawVal.join('='));
  }

  return cookies;
}

function getSession(req) {
  const cookies = parseCookies(req);
  const sessionId = cookies[SESSION_COOKIE_NAME];
  if (!sessionId) return null;
  return sessions.get(sessionId) || null;
}

function createSession() {
  const sessionId = crypto.randomUUID();
  const sessionData = {
    user: {
      email: DEMO_USER.email,
      fullName: DEMO_USER.fullName
    },
    profile: createDefaultProfile(),
    applications: createDefaultApplications()
  };
  sessions.set(sessionId, sessionData);
  return { sessionId, sessionData };
}

function readFormBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
      if (body.length > 1e6) {
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => {
      const params = new URLSearchParams(body);
      const data = {};
      for (const [key, value] of params.entries()) {
        data[key] = value.trim();
      }
      resolve(data);
    });
    req.on('error', reject);
  });
}

function sendHtml(res, statusCode, html, extraHeaders = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'text/html; charset=utf-8',
    ...extraHeaders
  });
  res.end(html);
}

function redirect(res, location, extraHeaders = {}) {
  res.writeHead(302, {
    Location: location,
    ...extraHeaders
  });
  res.end();
}

function validateApplication(form) {
  const errors = {};

  if (!form.fullName) {
    errors.fullName = 'Full name is required.';
  }

  if (!form.email) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const normalizedPhone = (form.phone || '').replace(/[\s\-()]/g, '');
  if (!form.phone) {
    errors.phone = 'Phone number is required.';
  } else if (!/^\d{10,15}$/.test(normalizedPhone)) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }

  if (form.experience === '' || form.experience === undefined) {
    errors.experience = 'Years of experience is required.';
  } else {
    const expNum = Number(form.experience);
    if (Number.isNaN(expNum) || expNum < 0 || expNum > 50) {
      errors.experience = 'Experience must be a number between 0 and 50.';
    }
  }

  if (form.portfolioUrl && !/^https?:\/\/.+/.test(form.portfolioUrl)) {
    errors.portfolioUrl = 'Portfolio URL must start with http:// or https://.';
  }

  if (!form.coverLetter) {
    errors.coverLetter = 'Cover letter is required.';
  } else if (form.coverLetter.length < 20) {
    errors.coverLetter = 'Cover letter must be at least 20 characters.';
  }

  return errors;
}

const server = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url, `http://localhost:${PORT}`);
    const pathname = requestUrl.pathname;
    const method = req.method;
    const session = getSession(req);
    const currentUser = session ? session.user : null;

    // Health check endpoint for Playwright webServer readiness
    if (method === 'GET' && pathname === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok' }));
      return;
    }

    // Serve static CSS
    if (method === 'GET' && pathname === '/styles.css') {
      const cssPath = path.join(__dirname, 'public', 'styles.css');
      const css = fs.readFileSync(cssPath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/css; charset=utf-8' });
      res.end(css);
      return;
    }

    // Home -> Jobs
    if (method === 'GET' && pathname === '/') {
      redirect(res, '/jobs');
      return;
    }

    // Login GET
    if (method === 'GET' && pathname === '/login') {
      if (session) {
        redirect(res, '/dashboard');
        return;
      }
      const infoMessage =
        requestUrl.searchParams.get('loggedOut') === '1'
          ? 'You have been logged out successfully.'
          : '';
      sendHtml(res, 200, renderLoginPage({ user: null, infoMessage }));
      return;
    }

    // Login POST
    if (method === 'POST' && pathname === '/login') {
      const form = await readFormBody(req);
      const email = form.email || '';
      const password = form.password || '';

      if (!email || !password) {
        sendHtml(
          res,
          400,
          renderLoginPage({
            user: null,
            emailValue: email,
            error: 'Email and password are required.'
          })
        );
        return;
      }

      if (email !== DEMO_USER.email || password !== DEMO_USER.password) {
        sendHtml(
          res,
          401,
          renderLoginPage({
            user: null,
            emailValue: email,
            error: 'Invalid email or password.'
          })
        );
        return;
      }

      const { sessionId } = createSession();
      redirect(res, '/dashboard', {
        'Set-Cookie': `${SESSION_COOKIE_NAME}=${sessionId}; Path=/; HttpOnly; SameSite=Lax`
      });
      return;
    }

    // Logout POST
    if (method === 'POST' && pathname === '/logout') {
      const cookies = parseCookies(req);
      const sessionId = cookies[SESSION_COOKIE_NAME];
      if (sessionId) {
        sessions.delete(sessionId);
      }
      redirect(res, '/login?loggedOut=1', {
        'Set-Cookie': `${SESSION_COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`
      });
      return;
    }

    // Job Listings & Search
    if (method === 'GET' && pathname === '/jobs') {
      const q = (requestUrl.searchParams.get('q') || '').trim();
      const location = (requestUrl.searchParams.get('location') || '').trim();
      const jobType = (requestUrl.searchParams.get('jobType') || '').trim();

      const filteredJobs = JOBS.filter((job) => {
        const matchesKeyword =
          !q ||
          job.title.toLowerCase().includes(q.toLowerCase()) ||
          job.company.toLowerCase().includes(q.toLowerCase()) ||
          job.summary.toLowerCase().includes(q.toLowerCase());
        const matchesLocation = !location || job.location === location;
        const matchesJobType = !jobType || job.jobType === jobType;
        return matchesKeyword && matchesLocation && matchesJobType;
      });

      const locations = [...new Set(JOBS.map((j) => j.location))];
      const jobTypes = [...new Set(JOBS.map((j) => j.jobType))];

      sendHtml(
        res,
        200,
        renderJobsPage({
          user: currentUser,
          jobs: filteredJobs,
          filters: { q, location, jobType },
          locations,
          jobTypes
        })
      );
      return;
    }

    // Job Apply GET & POST: /jobs/:id/apply
    const applyMatch = pathname.match(/^\/jobs\/([^/]+)\/apply$/);
    if (applyMatch) {
      const jobId = applyMatch[1];
      const job = JOBS.find((j) => j.id === jobId);
      if (!job) {
        sendHtml(res, 404, '<h1>404 - Job Not Found</h1>');
        return;
      }

      if (!session) {
        redirect(res, '/login');
        return;
      }

      if (method === 'GET') {
        sendHtml(
          res,
          200,
          renderJobApplyPage({
            user: currentUser,
            job,
            values: {
              fullName: '',
              email: '',
              phone: '',
              experience: '',
              portfolioUrl: '',
              coverLetter: ''
            }
          })
        );
        return;
      }

      if (method === 'POST') {
        const form = await readFormBody(req);
        const values = {
          fullName: form.fullName || '',
          email: form.email || '',
          phone: form.phone || '',
          experience: form.experience || '',
          portfolioUrl: form.portfolioUrl || '',
          coverLetter: form.coverLetter || ''
        };

        const errors = validateApplication(values);
        if (Object.keys(errors).length > 0) {
          sendHtml(
            res,
            400,
            renderJobApplyPage({
              user: currentUser,
              job,
              values,
              errors,
              formError: 'Please fix the highlighted errors before submitting.'
            })
          );
          return;
        }

        const referenceId = `HF-2026-${Math.floor(2000 + Math.random() * 8000)}`;
        const today = new Date().toISOString().slice(0, 10);
        const newApplication = {
          referenceId,
          jobId: job.id,
          jobTitle: job.title,
          company: job.company,
          location: job.location,
          appliedDate: today,
          status: 'Submitted'
        };

        session.applications.unshift(newApplication);

        sendHtml(
          res,
          201,
          renderJobApplyPage({
            user: currentUser,
            job,
            values,
            confirmation: {
              applicantName: values.fullName,
              referenceId,
              status: newApplication.status
            }
          })
        );
        return;
      }
    }

    // Job Details GET: /jobs/:id
    const detailsMatch = pathname.match(/^\/jobs\/([^/]+)$/);
    if (method === 'GET' && detailsMatch) {
      const jobId = detailsMatch[1];
      const job = JOBS.find((j) => j.id === jobId);
      if (!job) {
        sendHtml(res, 404, '<h1>404 - Job Not Found</h1>');
        return;
      }

      const alreadyApplied = session
        ? session.applications.some((app) => app.jobId === job.id)
        : false;

      sendHtml(
        res,
        200,
        renderJobDetailsPage({
          user: currentUser,
          job,
          alreadyApplied
        })
      );
      return;
    }

    // Candidate Profile GET & POST
    if (pathname === '/profile') {
      if (!session) {
        redirect(res, '/login');
        return;
      }

      if (method === 'GET') {
        sendHtml(
          res,
          200,
          renderProfilePage({
            user: currentUser,
            profile: session.profile
          })
        );
        return;
      }

      if (method === 'POST') {
        const form = await readFormBody(req);
        const updatedProfile = {
          ...session.profile,
          fullName: form.fullName || '',
          phone: form.phone || '',
          location: form.location || '',
          headline: form.headline || '',
          skills: form.skills || '',
          bio: form.bio || ''
        };

        if (
          !updatedProfile.fullName ||
          !updatedProfile.phone ||
          !updatedProfile.location ||
          !updatedProfile.headline ||
          !updatedProfile.skills
        ) {
          sendHtml(
            res,
            400,
            renderProfilePage({
              user: currentUser,
              profile: updatedProfile,
              errorMessage: 'Please fill in all required profile fields.'
            })
          );
          return;
        }

        const normalizedPhone = updatedProfile.phone.replace(/[\s\-()]/g, '');
        if (!/^\d{10,15}$/.test(normalizedPhone)) {
          sendHtml(
            res,
            400,
            renderProfilePage({
              user: currentUser,
              profile: updatedProfile,
              errorMessage: 'Please enter a valid 10 to 15 digit phone number.'
            })
          );
          return;
        }

        session.profile = updatedProfile;
        session.user.fullName = updatedProfile.fullName;

        sendHtml(
          res,
          200,
          renderProfilePage({
            user: session.user,
            profile: session.profile,
            successMessage: 'Profile updated successfully!'
          })
        );
        return;
      }
    }

    // Candidate Dashboard GET
    if (method === 'GET' && pathname === '/dashboard') {
      if (!session) {
        redirect(res, '/login');
        return;
      }

      sendHtml(
        res,
        200,
        renderDashboardPage({
          user: currentUser,
          applications: session.applications
        })
      );
      return;
    }

    sendHtml(res, 404, '<h1>404 - Page Not Found</h1>');
  } catch (error) {
    console.error('Server error:', error);
    sendHtml(res, 500, '<h1>500 - Internal Server Error</h1>');
  }
});

server.listen(PORT, () => {
  console.log(`HireFlow demo portal running at http://localhost:${PORT}`);
});
