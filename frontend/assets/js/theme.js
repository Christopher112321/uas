/* =========================================================
   PocketWise - Theme (Dark Mode)
   ========================================================= */

function applyTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  const root = document.documentElement;
  root.classList.add('no-theme-transition');
  root.setAttribute('data-theme', next);
  root.setAttribute('data-bs-theme', next);
  localStorage.setItem('pw-theme', next);
  void root.offsetWidth;
  root.classList.remove('no-theme-transition');
}

(function initThemeEarly() {
  if (!document.documentElement.hasAttribute('data-theme')) {
    const saved = localStorage.getItem('pw-theme') || 'light';
    applyTheme(saved);
  }
})();

window.applyTheme = applyTheme;
