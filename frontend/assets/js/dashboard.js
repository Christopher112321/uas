/* =========================================================
   PocketWise - Dashboard page logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', loadDashboard);

let expenseChart = null;
let chartData = null;

async function loadDashboard() {
  try {
    const res = await apiFetch('/api/dashboard');
    const data = res.data;

    renderGreeting(data.user);
    renderStats(data);
    renderRecentTransactions(data.recentTransactions);
    chartData = data.chart;
    renderChart(chartData);
  } catch (err) {
    showToast(err.message || 'Gagal memuat dashboard.', 'error');
  }
}

document.addEventListener('pw-theme-change', () => {
  if (chartData) renderChart(chartData);
});

function renderGreeting(user) {
  const el = document.getElementById('dashboardGreeting');
  const sub = document.getElementById('dashboardSubtitle');
  const firstName = user.name.split(' ')[0];
  if (typeof I18n !== 'undefined' && getPreferredLanguage() === 'en') {
    if (el) el.textContent = `Hello, ${firstName}`;
    if (sub) sub.textContent = `Your ${getMonthName()} financial summary`;
  } else {
    if (el) el.textContent = `Halo, ${firstName}`;
    if (sub) sub.textContent = `Ringkasan keuangan ${getMonthName()} kamu`;
  }
}

function getMonthName() {
  const lang = getPreferredLanguage() === 'en' ? 'en-US' : 'id-ID';
  return new Date().toLocaleDateString(lang, { month: 'long' });
}

function renderStats(data) {
  document.getElementById('statBalance').textContent = formatCurrency(data.balance);
  document.getElementById('statMonthIncome').textContent = formatCurrency(data.monthIncome);
  document.getElementById('statMonthExpense').textContent = formatCurrency(data.monthExpense);
}

function renderRecentTransactions(transactions) {
  const container = document.getElementById('recentTransactionsList');
  container.innerHTML = '';

  if (!transactions || transactions.length === 0) {
    const emptyMsg = typeof I18n !== 'undefined' ? I18n.translate('db_empty_recent') : 'Belum ada transaksi terbaru.';
    const addTxLabel = typeof I18n !== 'undefined' ? I18n.translate('nav_add_transaction') : 'Tambah Transaksi';
    container.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-inbox"></i>
        <p>${emptyMsg}</p>
        <a href="/transactions/add" class="btn btn-primary btn-sm mt-3">${addTxLabel}</a>
      </div>`;
    return;
  }

  transactions.forEach((tx) => {
    const isIncome = tx.type === 'income';
    const row = document.createElement('div');
    row.className = 'tx-item fade-in';
    
    // Localize category
    const catKey = 'cat_' + tx.category.toLowerCase();
    const catTranslated = typeof I18n !== 'undefined' ? I18n.translate(catKey) : tx.category;

    row.innerHTML = `
      <div class="tx-item-left">
        <div class="tx-item-icon ${isIncome ? 'bg-success-soft' : 'bg-danger-soft'}">
          <i class="bi ${isIncome ? 'bi-arrow-down-left' : 'bi-arrow-up-right'}"></i>
        </div>
        <div class="min-w-0">
          <div class="tx-item-category">${escapeHtml(catTranslated)}</div>
          <div class="tx-item-meta">${formatDate(tx.transaction_date)}${tx.description ? ' · ' + escapeHtml(tx.description) : ''}</div>
        </div>
      </div>
      <div class="tx-item-amount ${isIncome ? 'text-success' : 'text-danger'}">
        ${isIncome ? '+' : '-'} ${formatCurrency(tx.amount)}
      </div>`;
    container.appendChild(row);
  });
}

function getChartColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    income: isDark ? '#34D399' : '#10B981',
    expense: isDark ? '#F87171' : '#EF4444',
    grid: isDark ? '#27272A' : '#E2E8F0',
    text: isDark ? '#A1A1AA' : '#475569',
  };
}

function renderChart(chart) {
  const ctx = document.getElementById('incomeExpenseChart');
  if (!ctx) return;

  if (typeof Chart === 'undefined') {
    showToast('Grafik gagal dimuat. Muat ulang halaman.', 'error');
    return;
  }

  if (expenseChart) expenseChart.destroy();

  const colors = getChartColors();
  const hasData = chart.income.some((v) => v > 0) || chart.expense.some((v) => v > 0);
  const chartWrap = ctx.parentElement;
  let emptyMsg = chartWrap?.querySelector('.chart-empty-state');

  if (!hasData) {
    ctx.style.display = 'none';
    if (!emptyMsg) {
      emptyMsg = document.createElement('div');
      emptyMsg.className = 'chart-empty-state empty-state py-4';
      const chartEmptyText = typeof I18n !== 'undefined' ? I18n.translate('tx_empty_state') : 'Belum ada data transaksi untuk ditampilkan.';
      emptyMsg.innerHTML = `<i class="bi bi-bar-chart"></i><p>${chartEmptyText}</p>`;
      chartWrap.appendChild(emptyMsg);
    }
    emptyMsg.classList.remove('d-none');
    return;
  }

  ctx.style.display = 'block';
  if (emptyMsg) emptyMsg.classList.add('d-none');

  // Convert chart datasets to preferred currency
  const preferredCurrency = getPreferredCurrency();
  const rateData = getExchangeRateDataSync();
  const convertedIncome = preferredCurrency === 'USD' 
    ? chart.income.map(v => v / rateData.rate) 
    : chart.income;
  const convertedExpense = preferredCurrency === 'USD' 
    ? chart.expense.map(v => v / rateData.rate) 
    : chart.expense;

  // Localize labels if English
  const isEn = getPreferredLanguage() === 'en';
  const displayLabels = chart.labels.map(label => {
    if (!isEn) return label;
    return label
      .replace('Mei', 'May')
      .replace('Agu', 'Aug')
      .replace('Okt', 'Oct')
      .replace('Des', 'Dec');
  });

  const incomeLabel = typeof I18n !== 'undefined' ? I18n.translate('db_chart_income') : 'Pemasukan';
  const expenseLabel = typeof I18n !== 'undefined' ? I18n.translate('db_chart_expense') : 'Pengeluaran';

  expenseChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: displayLabels,
      datasets: [
        {
          label: incomeLabel,
          data: convertedIncome,
          backgroundColor: colors.income,
          borderRadius: 6,
          maxBarThickness: 24,
        },
        {
          label: expenseLabel,
          data: convertedExpense,
          backgroundColor: colors.expense,
          borderRadius: 6,
          maxBarThickness: 24,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            boxWidth: 8,
            padding: 16,
            color: colors.text,
            font: { family: "'Plus Jakarta Sans', sans-serif", size: 12, weight: '600' },
          },
        },
        tooltip: {
          backgroundColor: document.documentElement.getAttribute('data-theme') === 'dark' ? '#1E293B' : '#0F172A',
          titleFont: { family: "'Plus Jakarta Sans', sans-serif", weight: '600' },
          bodyFont: { family: "'Plus Jakarta Sans', sans-serif" },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: (item) => `${item.dataset.label}: ${formatCurrencyRaw(item.raw, preferredCurrency)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: colors.text, font: { size: 11 } },
        },
        y: {
          grid: { color: colors.grid },
          ticks: {
            color: colors.text,
            font: { size: 11 },
            callback: (value) => {
              if (preferredCurrency === 'USD') {
                return `$${value}`;
              }
              return value >= 1000000 ? `${value / 1000000} jt` : value;
            },
          },
        },
      },
    },
  });
}
