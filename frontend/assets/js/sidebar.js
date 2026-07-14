/* =========================================================
   PocketWise - Shared layout behavior
   Runs on every protected page (dashboard, transactions, etc.)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  injectSkipLink();
  injectMobileNav();
  highlightActiveNav();
  attachLogoutHandlers();
  loadSidebarUser();
});

function injectSkipLink() {
  if (document.querySelector('.skip-link')) return;
  const link = document.createElement('a');
  link.href = '#main-content';
  link.className = 'skip-link';
  link.setAttribute('data-i18n', 'skip_link');
  link.textContent = typeof I18n !== 'undefined' ? I18n.translate('skip_link') : 'Lewati ke konten utama';
  document.body.prepend(link);
}

function injectMobileNav() {
  if (!document.querySelector('.app-shell') || document.querySelector('.mobile-bottom-nav')) return;

  const navItems = [
    { path: '/dashboard', icon: 'bi-grid-1x2', label: 'Dashboard', key: 'nav_dashboard' },
    { path: '/transactions', icon: 'bi-receipt', label: 'Transaksi', key: 'nav_transactions' },
    { path: '/transactions/add', icon: 'bi-plus-circle', label: 'Tambah', key: 'nav_add_transaction', isFab: true },
    { path: '/profile', icon: 'bi-person', label: 'Profil', key: 'nav_profile' },
  ];

  const nav = document.createElement('nav');
  nav.className = 'mobile-bottom-nav d-lg-none';
  nav.setAttribute('aria-label', 'Navigasi utama');

  navItems.filter((item) => !item.isFab).forEach((item) => {
    const a = document.createElement('a');
    a.href = item.path;
    a.setAttribute('data-path', item.path);
    const label = typeof I18n !== 'undefined' ? I18n.translate(item.key) : item.label;
    a.innerHTML = `<i class="bi ${item.icon}"></i><span data-i18n="${item.key}">${label}</span>`;
    nav.appendChild(a);
  });

  document.body.appendChild(nav);

  const fab = document.createElement('a');
  fab.href = '/transactions/add';
  fab.className = 'mobile-fab d-lg-none';
  fab.setAttribute('data-i18n-title', 'nav_add_transaction');
  fab.setAttribute('title', typeof I18n !== 'undefined' ? I18n.translate('nav_add_transaction') : 'Tambah transaksi');
  fab.innerHTML = '<i class="bi bi-plus-lg"></i>';
  document.body.appendChild(fab);
}

/**
 * Adds the .active class to the nav-link matching the current path.
 */
function highlightActiveNav() {
  const path = window.location.pathname;
  const links = Array.from(document.querySelectorAll('.nav-link[data-path], .mobile-bottom-nav a[data-path]'));

  let bestLink = null;
  let bestLength = -1;

  links.forEach((link) => {
    const linkPath = link.getAttribute('data-path');
    const isMatch = path === linkPath || (linkPath !== '/dashboard' && path.startsWith(`${linkPath}/`));
    if (isMatch && linkPath.length > bestLength) {
      bestLength = linkPath.length;
      bestLink = link;
    }
  });

  links.forEach((link) => link.classList.toggle('active', link === bestLink));
}

/**
 * Wires up every element with [data-action="logout"] to call the logout API.
 */
function attachLogoutHandlers() {
  document.querySelectorAll('[data-action="logout"]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        await apiFetch('/api/logout', { method: 'POST' });
      } catch (err) {
        // Even if the API call fails, still redirect to login
      }
      window.location.href = '/login';
    });
  });
}

/**
 * Loads the current user's name/email/avatar into the sidebar & topbar.
 */
async function loadSidebarUser() {
  try {
    const res = await apiFetch('/api/profile');
    const user = res.data;

    // Cache user preferences locally
    localStorage.setItem('pocketwise_user', JSON.stringify(user));

    // Apply preference theme only when it differs from the current one
    if (typeof applyTheme === 'function') {
      const preferred = user.preferred_theme || 'light';
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      if (preferred !== current) {
        applyTheme(preferred);
      }
    }

    // Initialize translation engine
    if (typeof I18n !== 'undefined') {
      I18n.init(user.preferred_language);
      I18n.translatePage();
    }

    // Trigger currency exchange fetching in the background asynchronously
    if (typeof CurrencyConverter !== 'undefined' && user.preferred_currency === 'USD') {
      CurrencyConverter.getExchangeRateData().then(() => {
        // Trigger a custom event in case components need to re-render converted currency
        window.dispatchEvent(new CustomEvent('pocketwise_currency_updated'));
      });
    }

    document.querySelectorAll('[data-user-name]').forEach((el) => (el.textContent = user.name));
    document.querySelectorAll('[data-user-email]').forEach((el) => (el.textContent = user.email));
    updateAllAvatars(user);
  } catch (err) {
    // Handled globally by apiFetch (redirects to /login on 401)
  }
}
