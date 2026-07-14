/* =========================================================
   PocketWise - Profile page logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  loadProfile();
  setupProfileForm();
  setupChangePasswordForm();
  setupAvatarUpload();
});

async function loadProfile() {
  try {
    const res = await apiFetch('/api/profile');
    const user = res.data;

    // Cache user preferences locally
    localStorage.setItem('pocketwise_user', JSON.stringify(user));

    document.getElementById('profileNameInput').value = user.name;
    document.getElementById('profileEmailDisplay').value = user.email;
    document.getElementById('profileJoined').textContent = user.created_at
      ? formatDate(user.created_at)
      : '-';

    // Populate preference elements
    if (document.getElementById('prefLang')) {
      document.getElementById('prefLang').value = user.preferred_language || 'id';
    }
    if (document.getElementById('prefCurr')) {
      document.getElementById('prefCurr').value = user.preferred_currency || 'IDR';
    }
    if (document.getElementById('prefTheme')) {
      document.getElementById('prefTheme').value = user.preferred_theme || 'light';
    }

    renderAvatarElement(document.getElementById('profileAvatar'), user);
  } catch (err) {
    showToast(err.message || 'Gagal memuat profil.', 'error');
  }
}

function setupProfileForm() {
  const form = document.getElementById('profileForm');
  const saveBtn = document.getElementById('saveProfileBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('profileNameInput').value.trim();
    const preferred_language = document.getElementById('prefLang') ? document.getElementById('prefLang').value : 'id';
    const preferred_currency = document.getElementById('prefCurr') ? document.getElementById('prefCurr').value : 'IDR';
    const preferred_theme = document.getElementById('prefTheme') ? document.getElementById('prefTheme').value : 'light';

    const isEn = preferred_language === 'en';

    if (!name || name.length < 2) {
      showToast(isEn ? 'Name must be at least 2 characters.' : 'Nama minimal 2 karakter.', 'error');
      return;
    }

    const body = { 
      name,
      preferred_language,
      preferred_currency,
      preferred_theme
    };

    saveBtn.disabled = true;
    const loadingText = typeof I18n !== 'undefined' ? I18n.translate('loading') : 'Menyimpan...';
    saveBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>${loadingText}`;

    try {
      const res = await apiFetch('/api/profile', { method: 'PUT', body });
      
      // Update local storage user preferences
      localStorage.setItem('pocketwise_user', JSON.stringify(res.data));

      // Apply language immediately
      if (typeof I18n !== 'undefined') {
        I18n.setLocale(res.data.preferred_language);
        I18n.translatePage();
      }

      // Apply theme immediately
      if (res.data.preferred_theme && typeof applyTheme === 'function') {
        applyTheme(res.data.preferred_theme);
        window.dispatchEvent(new CustomEvent('pw-theme-change'));
      }

      showToast(isEn ? 'Profile updated successfully.' : 'Profil berhasil diperbarui.');

      renderAvatarElement(document.getElementById('profileAvatar'), res.data);
      updateAllAvatars(res.data);
      document.querySelectorAll('[data-user-name]').forEach((el) => (el.textContent = res.data.name));
    } catch (err) {
      showToast(err.message || (isEn ? 'Failed to update profile.' : 'Gagal memperbarui profil.'), 'error');
    } finally {
      saveBtn.disabled = false;
      const saveText = typeof I18n !== 'undefined' ? I18n.translate('prof_save_btn') : 'Simpan Perubahan';
      saveBtn.innerHTML = `<i class="bi bi-check-lg me-1"></i> ${saveText}`;
    }
  });
}

function setupChangePasswordForm() {
  const form = document.getElementById('changePasswordForm');
  const modalEl = document.getElementById('changePasswordModal');
  const saveBtn = document.getElementById('savePasswordBtn');
  if (!form || !modalEl || !saveBtn) return;

  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

  modalEl.addEventListener('hidden.bs.modal', () => {
    form.reset();
    saveBtn.disabled = false;
    const saveText = typeof I18n !== 'undefined' ? I18n.translate('prof_pwd_save_btn') : 'Simpan Password';
    saveBtn.innerHTML = `<i class="bi bi-check-lg me-1"></i> <span data-i18n="prof_pwd_save_btn">${saveText}</span>`;
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const isEn = getPreferredLanguage() === 'en';

    if (!currentPassword) {
      showToast(isEn ? 'Current password is required.' : 'Password lama wajib diisi.', 'error');
      return;
    }
    if (newPassword.length < 6) {
      showToast(isEn ? 'New password must be at least 6 characters.' : 'Password baru minimal 6 karakter.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast(isEn ? 'New password confirmation does not match.' : 'Konfirmasi password tidak cocok.', 'error');
      return;
    }

    saveBtn.disabled = true;
    const loadingText = typeof I18n !== 'undefined' ? I18n.translate('loading') : 'Menyimpan...';
    saveBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>${loadingText}`;

    try {
      await apiFetch('/api/profile', {
        method: 'PUT',
        body: { currentPassword, newPassword },
      });

      showToast(isEn ? 'Password updated successfully.' : 'Password berhasil diperbarui.');
      modal.hide();
    } catch (err) {
      showToast(err.message || (isEn ? 'Failed to update password.' : 'Gagal memperbarui password.'), 'error');
    } finally {
      saveBtn.disabled = false;
      const saveText = typeof I18n !== 'undefined' ? I18n.translate('prof_pwd_save_btn') : 'Simpan Password';
      saveBtn.innerHTML = `<i class="bi bi-check-lg me-1"></i> <span data-i18n="prof_pwd_save_btn">${saveText}</span>`;
    }
  });
}

function setupAvatarUpload() {
  const input = document.getElementById('avatarInput');

  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;

    const isEn = getPreferredLanguage() === 'en';

    if (file.size > 2 * 1024 * 1024) {
      showToast(isEn ? 'Max file size is 2 MB.' : 'Ukuran foto maksimal 2 MB.', 'error');
      input.value = '';
      return;
    }

    const formData = new FormData();
    formData.append('avatar', file);

    try {
      const res = await apiFetch('/api/profile/avatar', { method: 'POST', body: formData });
      showToast(isEn ? 'Profile picture updated successfully.' : 'Foto profil berhasil diperbarui.');

      renderAvatarElement(document.getElementById('profileAvatar'), res.data);
      updateAllAvatars(res.data);
    } catch (err) {
      showToast(err.message || (isEn ? 'Failed to upload photo.' : 'Gagal mengupload foto.'), 'error');
    } finally {
      input.value = '';
    }
  });
}
