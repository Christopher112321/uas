/* =========================================================
   PocketWise - Shared front-end helpers
   ========================================================= */

/**
 * Thin wrapper around fetch() for talking to our REST API.
 * Automatically sends/receives JSON and includes session cookies.
 */
async function apiFetch(url, options = {}) {
  const opts = {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  };

  if (opts.body instanceof FormData) {
    delete opts.headers['Content-Type'];
  } else if (opts.body && typeof opts.body !== 'string') {
    opts.body = JSON.stringify(opts.body);
  }

  const res = await fetch(url, opts);
  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    data = { success: false, message: 'Respon server tidak valid.' };
  }

  if (res.status === 401) {
    // Session expired / not logged in -> bounce to login
    window.location.href = '/login';
    return Promise.reject(new Error('Unauthorized'));
  }

  if (!res.ok || data.success === false) {
    throw new Error(data.message || 'Terjadi kesalahan.');
  }

  return data;
}

function getPreferredCurrency() {
  try {
    const user = JSON.parse(localStorage.getItem('pocketwise_user') || '{}');
    return user.preferred_currency || 'IDR';
  } catch (e) {
    return 'IDR';
  }
}

function getPreferredLanguage() {
  try {
    const user = JSON.parse(localStorage.getItem('pocketwise_user') || '{}');
    return user.preferred_language || 'id';
  } catch (e) {
    return 'id';
  }
}

function getExchangeRateDataSync() {
  try {
    const data = JSON.parse(localStorage.getItem('pocketwise_exchange_rate_data') || '{}');
    return {
      rate: data.rate || 18000,
      status: data.status || 'Offline',
      timestamp: data.timestamp || Date.now()
    };
  } catch (e) {
    return { rate: 18000, status: 'Offline', timestamp: Date.now() };
  }
}

/**
 * Format a number dynamically based on preferred currency (IDR / USD).
 */
function formatCurrency(value) {
  const number = Number(value) || 0;
  const preferredCurrency = getPreferredCurrency();
  
  if (preferredCurrency === 'USD') {
    const rateData = getExchangeRateDataSync();
    const usdValue = number / rateData.rate;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(usdValue);
  }

  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(number);
}

/**
 * Format a number as currency without dynamic conversion.
 */
function formatCurrencyRaw(value, currencyCode) {
  const number = Number(value) || 0;
  if (currencyCode === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(number);
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(number);
}

/**
 * Format a date string (YYYY-MM-DD) based on language preference.
 */
function formatDate(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  const lang = getPreferredLanguage() === 'en' ? 'en-US' : 'id-ID';
  return d.toLocaleDateString(lang, { day: '2-digit', month: 'short', year: 'numeric' });
}

/**
 * Show a small toast notification in the top-right corner.
 */
function showToast(message, type = 'success') {
  const container = getOrCreateToastContainer();

  const icon = type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill';
  const bg = type === 'success' ? 'text-bg-success' : 'text-bg-danger';

  const toastEl = document.createElement('div');
  toastEl.className = `toast align-items-center ${bg} border-0 mb-2`;
  toastEl.setAttribute('role', 'alert');
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">
        <i class="bi ${icon} me-2"></i>${escapeHtml(message)}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>`;

  container.appendChild(toastEl);
  const toast = new bootstrap.Toast(toastEl, { delay: 3500 });
  toast.show();
  toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
}

function getOrCreateToastContainer() {
  let container = document.querySelector('.toast-pw');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-pw';
    document.body.appendChild(container);
  }
  return container;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Get a query parameter from the current URL.
 */
function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/**
 * Get the id from a path like /transactions/edit/12
 */
function getIdFromPath() {
  const parts = window.location.pathname.split('/').filter(Boolean);
  return parts[parts.length - 1];
}
