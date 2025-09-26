

const baseUrl = 'http://localhost:5000'; // ✅ Change this if backend is deployed

// ✅ Utility: Show alerts and handle error display
const showAlert = (message, isError = false) => {
  alert(isError ? `❌ ${message}` : `✅ ${message}`);
};

// ✅ Handle Register Form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();

    if (!name || !email || !password) {
      return showAlert('Please fill all fields', true);
    }

    try {
      const res = await fetch(`${baseUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      showAlert(data.message || data.error, !res.ok);
    } catch (err) {
      console.error('Register error:', err);
      showAlert('Something went wrong during registration.', true);
    }
  });
}

// ✅ Handle Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!email || !password) {
      return showAlert('Please fill all fields', true);
    }

    try {
      const res = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        showAlert('Login successful!');
        window.location.href = 'dashboard.html';
      } else {
        showAlert(data.message || data.error, true);
      }
    } catch (err) {
      console.error('Login error:', err);
      showAlert('Something went wrong during login.', true);
    }
  });
}

window.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('loginBtn');
  const username = localStorage.getItem('username');

  if (username && loginBtn) {
    const initial = username.charAt(0).toUpperCase();
    loginBtn.textContent = initial;
    loginBtn.href = 'profile.html'; // Redirect to profile or dashboard
  }
});
