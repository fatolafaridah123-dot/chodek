// Chodek auth (client-side secure implementation)

function authSafeGetUsers() {
  try {
    return JSON.parse(localStorage.getItem('chodek_users') || '[]');
  } catch {
    return [];
  }
}

function authSafeSetUsers(users) {
  try {
    localStorage.setItem('chodek_users', JSON.stringify(users));
  } catch {
    // ignore
  }
}

// Secure asynchronous hashing using SHA-256 via Web Crypto API
async function authSafeHash(str) {
  try {
    const msgUint8 = new TextEncoder().encode(str);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  } catch (e) {
    // Fallback if crypto API fails (unlikely in modern browsers)
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return "fallback_" + String(h);
  }
}

// Sanitize inputs to prevent XSS (Security best practice)
function sanitizeInput(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderAuthNavbar() {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;

  let activeUser = null;
  try {
    activeUser = JSON.parse(sessionStorage.getItem('chodek_active_user'));
  } catch (e) {}

  // Remove existing user badges
  const oldUserBadge = navLinks.querySelector('.nav-user-badge');
  if (oldUserBadge) oldUserBadge.remove();

  // Find and remove links to signup and login
  const links = Array.from(navLinks.querySelectorAll('a'));
  const authLinks = links.filter(link => {
    const href = link.getAttribute('href') || '';
    return href.includes('signup.html') || href.includes('login.html');
  });

  if (activeUser) {
    authLinks.forEach(link => link.remove());
    
    const userBadge = document.createElement('div');
    userBadge.className = 'nav-user-badge';
    userBadge.style.display = 'inline-flex';
    userBadge.style.alignItems = 'center';
    userBadge.style.gap = '8px';
    userBadge.style.marginLeft = '12px';

    const userNameSpan = document.createElement('span');
    userNameSpan.innerHTML = `<i data-lucide="user" class="inline-icon" style="margin-right: 4px; vertical-align: middle;" aria-hidden="true"></i> Hi, ${activeUser.name}`;
    userNameSpan.style.color = '#000000';
    userNameSpan.style.fontWeight = 'bold';
    userNameSpan.style.fontSize = '14px';

    const logoutBtn = document.createElement('button');
    logoutBtn.type = 'button';
    logoutBtn.innerHTML = `Logout <i data-lucide="log-out" class="inline-icon" style="margin-left: 4px; vertical-align: middle;" aria-hidden="true"></i>`;
    logoutBtn.className = 'theme-toggle'; // reuse existing toggle class
    logoutBtn.style.padding = '4px 8px';
    logoutBtn.style.fontSize = '12px';
    logoutBtn.style.cursor = 'pointer';
    logoutBtn.style.background = 'rgba(255, 69, 58, 0.2)';
    logoutBtn.style.border = '1px solid rgba(255, 69, 58, 0.4)';
    
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('chodek_active_user');
      window.location.href = 'index.html';
    });

    userBadge.appendChild(userNameSpan);
    userBadge.appendChild(logoutBtn);
    navLinks.appendChild(userBadge);
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons();
    }
  } else {
    // Ensure both signup and login links exist in nav
    const hasSignup = links.some(l => (l.getAttribute('href') || '').includes('signup.html'));
    const hasLogin = links.some(l => (l.getAttribute('href') || '').includes('login.html'));

    if (!hasSignup) {
      const a = document.createElement('a');
      a.href = 'signup.html';
      a.textContent = 'Sign up';
      navLinks.appendChild(a);
    }
    if (!hasLogin) {
      const a = document.createElement('a');
      a.href = 'login.html';
      a.textContent = 'Login';
      navLinks.appendChild(a);
    }
  }
}

function initSignupPage() {
  const form = document.getElementById('signupForm');
  if (!form) return;

  const msg = document.getElementById('signupMsg');
  const nameEl = document.getElementById('suName');
  const emailEl = document.getElementById('suEmail');
  const passEl = document.getElementById('suPassword');
  const confirmEl = document.getElementById('suConfirm');

  const getFieldErrorEl = (inputEl) => {
    if (!inputEl) return null;
    const id = inputEl.id;
    return form.querySelector(`.field-error[data-for="${id}"]`);
  };

  const clearFieldErrors = () => {
    [nameEl, emailEl, passEl, confirmEl].forEach((el) => {
      const err = getFieldErrorEl(el);
      if (err) {
        err.textContent = '';
        err.style.display = 'none';
        err.setAttribute('aria-hidden', 'true');
      }
    });
  };

  const setFieldError = (inputEl, text) => {
    const err = getFieldErrorEl(inputEl);
    if (!err) return;
    err.textContent = text;
    err.style.display = text ? 'block' : 'none';
    err.setAttribute('aria-hidden', text ? 'false' : 'true');
  };

  const setMsg = (text, isError = false) => {
    if (!msg) return;
    msg.textContent = text;
    msg.style.color = isError ? 'crimson' : 'green';
  };

  const wireToggle = (toggleSelector, inputEl) => {
    if (!inputEl) return;
    const btn = form.querySelector(toggleSelector);
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isPassword = inputEl.type === 'password';
      inputEl.type = isPassword ? 'text' : 'password';
      btn.setAttribute('aria-pressed', String(isPassword));
      btn.innerHTML = isPassword ? '<i data-lucide="eye-off" aria-hidden="true"></i>' : '<i data-lucide="eye" aria-hidden="true"></i>';
      if (window.lucide && window.lucide.createIcons) {
        window.lucide.createIcons();
      }
    });
  };

  wireToggle('button[data-toggle="password"]', passEl);
  wireToggle('button[data-toggle="confirmPassword"]', confirmEl);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setMsg('');
    clearFieldErrors();

    const fullName = sanitizeInput((nameEl?.value || '').trim());
    const email = sanitizeInput((emailEl?.value || '').trim().toLowerCase());
    const password = passEl?.value || '';
    const confirm = confirmEl?.value || '';

    if (!fullName || fullName.length < 2) {
      setFieldError(nameEl, 'Please enter your full name (minimum 2 characters).');
      setMsg('Please correct the highlighted fields.', true);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setFieldError(emailEl, 'Please enter a valid email address.');
      setMsg('Please correct the highlighted fields.', true);
      return;
    }

    // Password Complexity Verification (Security best practice)
    const pwRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!password || !pwRegex.test(password)) {
      setFieldError(passEl, 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number.');
      setMsg('Please correct the highlighted fields.', true);
      return;
    }

    if (password !== confirm) {
      setFieldError(confirmEl, 'Passwords do not match.');
      setMsg('Please correct the highlighted fields.', true);
      return;
    }

    const users = authSafeGetUsers();
    const exists = users.some((u) => (u.email || '').toLowerCase() === email);
    if (exists) {
      setFieldError(emailEl, 'An account with this email already exists.');
      setMsg('An account with this email already exists.', true);
      return;
    }

    const passwordHash = await authSafeHash(password);

    users.push({
      name: fullName,
      email,
      passwordHash,
      createdAt: Date.now(),
    });

    authSafeSetUsers(users);
    setMsg('Signup successful! Redirecting to login...', false);

    // Save dynamic welcome state or redirect
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1200);
  });
}

function initLoginPage() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  const msg = document.getElementById('loginMsg');
  const emailEl = document.getElementById('liEmail');
  const passEl = document.getElementById('liPassword');

  const getFieldErrorEl = (inputEl) => {
    if (!inputEl) return null;
    const id = inputEl.id;
    return form.querySelector(`.field-error[data-for="${id}"]`);
  };

  const clearFieldErrors = () => {
    [emailEl, passEl].forEach((el) => {
      const err = getFieldErrorEl(el);
      if (err) {
        err.textContent = '';
        err.style.display = 'none';
        err.setAttribute('aria-hidden', 'true');
      }
    });
  };

  const setFieldError = (inputEl, text) => {
    const err = getFieldErrorEl(inputEl);
    if (!err) return;
    err.textContent = text;
    err.style.display = text ? 'block' : 'none';
    err.setAttribute('aria-hidden', text ? 'false' : 'true');
  };

  const setMsg = (text, isError = false) => {
    if (!msg) return;
    msg.textContent = text;
    msg.style.color = isError ? 'crimson' : 'green';
  };

  const wireToggle = (toggleSelector, inputEl) => {
    if (!inputEl) return;
    const btn = form.querySelector(toggleSelector);
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isPassword = inputEl.type === 'password';
      inputEl.type = isPassword ? 'text' : 'password';
      btn.setAttribute('aria-pressed', String(isPassword));
      btn.innerHTML = isPassword ? '<i data-lucide="eye-off" aria-hidden="true"></i>' : '<i data-lucide="eye" aria-hidden="true"></i>';
      if (window.lucide && window.lucide.createIcons) {
        window.lucide.createIcons();
      }
    });
  };

  wireToggle('button[data-toggle="password"]', passEl);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setMsg('');
    clearFieldErrors();

    const email = sanitizeInput((emailEl?.value || '').trim().toLowerCase());
    const password = passEl?.value || '';

    if (!email) {
      setFieldError(emailEl, 'Please enter your email.');
      return;
    }
    if (!password) {
      setFieldError(passEl, 'Please enter your password.');
      return;
    }

    const users = authSafeGetUsers();
    const user = users.find((u) => (u.email || '').toLowerCase() === email);

    if (!user) {
      setMsg('Invalid email or password.', true);
      return;
    }

    const passwordHash = await authSafeHash(password);
    if (user.passwordHash !== passwordHash) {
      setMsg('Invalid email or password.', true);
      return;
    }

    // Login successful - store user session
    sessionStorage.setItem('chodek_active_user', JSON.stringify({
      name: user.name,
      email: user.email
    }));

    setMsg('Login successful! Redirecting...', false);

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initSignupPage();
  initLoginPage();
  renderAuthNavbar();
});
