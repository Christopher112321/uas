(function () {
  var theme = localStorage.getItem('pw-theme');
  if (!theme) {
    try {
      var user = JSON.parse(localStorage.getItem('pocketwise_user') || '{}');
      theme = user.preferred_theme;
    } catch (e) {}
  }
  theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('data-bs-theme', theme);
})();
