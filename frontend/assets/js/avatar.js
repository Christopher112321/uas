/* =========================================================
   PocketWise - Shared avatar helpers
   ========================================================= */

function renderAvatarElement(el, user) {
  if (!el) return;

  const name = (user.name || '?').trim();
  const initial = name.charAt(0).toUpperCase();

  if (user.avatar_url) {
    el.innerHTML = `<img src="${escapeHtml(user.avatar_url)}" alt="${escapeHtml(name)}" class="avatar-img">`;
    el.classList.add('has-avatar');
  } else {
    el.textContent = initial;
    el.classList.remove('has-avatar');
  }
}

function updateAllAvatars(user) {
  document.querySelectorAll('[data-user-avatar]').forEach((el) => renderAvatarElement(el, user));
}
