/* =========================================================
   PocketWise - Register page logic
   ========================================================= */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');
  const submitBtn = document.getElementById('registerSubmitBtn');
  const errorBox = document.getElementById('registerError');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');

  setupPasswordToggle('togglePassword', passwordInput);
  setupPasswordToggle('toggleConfirmPassword', confirmPasswordInput);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorBox.classList.add('d-none');

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (!name || !email || !password || !confirmPassword) {
      showError('Semua field wajib diisi.');
      return;
    }

    if (name.length < 2) {
      showError('Nama minimal 2 karakter.');
      return;
    }

    if (!EMAIL_REGEX.test(email)) {
      showError('Format email tidak valid.');
      return;
    }

    if (password.length < 6) {
      showError('Password minimal 6 karakter.');
      return;
    }

    if (password !== confirmPassword) {
      showError('Konfirmasi password tidak cocok.');
      return;
    }

    setLoading(true);
    try {
      await apiFetch('/api/register', {
        method: 'POST',
        body: { name, email, password, confirmPassword }
      });
      window.location.href = '/dashboard';
    } catch (err) {
      showError(err.message || 'Registrasi gagal. Silakan coba lagi.');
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
      : 'Daftar <i class="bi bi-arrow-right ms-1"></i>';
  }
});

function setupPasswordToggle(toggleId, input) {
  const toggle = document.getElementById(toggleId);
  toggle?.addEventListener('click', () => {
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    const icon = toggle.querySelector('i');
    icon?.classList.toggle('bi-eye', !isHidden);
    icon?.classList.toggle('bi-eye-slash', isHidden);
    toggle.setAttribute('aria-label', isHidden ? 'Sembunyikan password' : 'Tampilkan password');
  });
}
