/* =========================================================
   PocketWise - Login page logic
   ========================================================= */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const submitBtn = document.getElementById('loginSubmitBtn');
  const errorBox = document.getElementById('loginError');
  const togglePassword = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');

  togglePassword?.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    const icon = togglePassword.querySelector('i');
    icon?.classList.toggle('bi-eye', !isHidden);
    icon?.classList.toggle('bi-eye-slash', isHidden);
    togglePassword.setAttribute('aria-label', isHidden ? 'Sembunyikan password' : 'Tampilkan password');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorBox.classList.add('d-none');

    const email = document.getElementById('email').value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
      showError('Email dan password wajib diisi.');
      return;
    }

    if (!EMAIL_REGEX.test(email)) {
      showError('Format email tidak valid.');
      return;
    }

    setLoading(true);
    try {
      await apiFetch('/api/login', {
        method: 'POST',
        body: { email, password }
      });
      window.location.href = '/dashboard';
    } catch (err) {
      showError(err.message || 'Login gagal. Silakan coba lagi.');
      setLoading(false);
    }
  });

  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.classList.remove('d-none');
  }

  function setLoading(loading) {
    submitBtn.disabled = loading;
    submitBtn.innerHTML = loading
      ? '<span class="spinner-border spinner-border-sm me-2"></span>Memproses...'
      : 'Masuk <i class="bi bi-arrow-right ms-1"></i>';
  }
});
