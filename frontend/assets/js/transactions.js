/* =========================================================
   PocketWise - Transaction history page logic
   ========================================================= */

const state = {
  search: '',
  type: '',
  category: '',
  dateFrom: '',
  dateTo: '',
  page: 1,
  limit: 10
};

let searchDebounce = null;

document.addEventListener('DOMContentLoaded', () => {
  populateCategoryFilter('');
  bindFilterEvents();
  bindExportEvents();
  loadTransactions();
});

function bindFilterEvents() {
  document.getElementById('searchInput').addEventListener('input', (e) => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      state.search = e.target.value.trim();
      state.page = 1;
      loadTransactions();
    }, 350);
  });

  document.getElementById('filterType').addEventListener('change', (e) => {
    state.type = e.target.value;
    state.page = 1;
    populateCategoryFilter(state.type);
    loadTransactions();
  });

  document.getElementById('filterCategory').addEventListener('change', (e) => {
    state.category = e.target.value;
    state.page = 1;
    loadTransactions();
  });

  document.getElementById('filterDateFrom').addEventListener('change', (e) => {
    state.dateFrom = e.target.value;
    state.page = 1;
    loadTransactions();
  });

  document.getElementById('filterDateTo').addEventListener('change', (e) => {
    state.dateTo = e.target.value;
    state.page = 1;
    loadTransactions();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.search = state.type = state.category = state.dateFrom = state.dateTo = '';
    state.page = 1;
    document.getElementById('searchInput').value = '';
    document.getElementById('filterType').value = '';
    document.getElementById('filterDateFrom').value = '';
    document.getElementById('filterDateTo').value = '';
    populateCategoryFilter('');
    loadTransactions();
  });
}

function bindExportEvents() {
  document.getElementById('exportExcelBtn')?.addEventListener('click', async () => {
    try {
      await exportTransactionsExcel(state);
    } catch (err) {
      showToast(err.message || 'Gagal mengekspor Excel.', 'error');
    }
  });
}

const INCOME_CATEGORIES = ['Salary', 'Bonus', 'Freelance', 'Investment', 'Other'];
const EXPENSE_CATEGORIES = ['Food', 'Transport', 'Shopping', 'Education', 'Entertainment', 'Bills', 'Health', 'Other'];

function populateCategoryFilter(type) {
  const select = document.getElementById('filterCategory');
  const categories = type === 'income' ? INCOME_CATEGORIES : type === 'expense' ? EXPENSE_CATEGORIES : [...new Set([...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES])];
  const allCatText = typeof I18n !== 'undefined' ? I18n.translate('tx_filter_all_categories') : 'Semua Kategori';
  
  select.innerHTML = `<option value="">${allCatText}</option>` + categories.map((c) => {
    const catKey = 'cat_' + c.toLowerCase();
    const catTranslated = typeof I18n !== 'undefined' ? I18n.translate(catKey) : c;
    return `<option value="${c}">${catTranslated}</option>`;
  }).join('');
  
  state.category = '';
}

async function loadTransactions() {
  const tbody = document.getElementById('transactionsBody');
  tbody.innerHTML = renderSkeletonRows();

  const params = new URLSearchParams();
  if (state.search) params.set('search', state.search);
  if (state.type) params.set('type', state.type);
  if (state.category) params.set('category', state.category);
  if (state.dateFrom) params.set('dateFrom', state.dateFrom);
  if (state.dateTo) params.set('dateTo', state.dateTo);
  params.set('page', state.page);
  params.set('limit', state.limit);

  try {
    const res = await apiFetch(`/api/transactions?${params.toString()}`);
    renderTable(res.data);
    renderPagination(res.pagination);
  } catch (err) {
    showToast(err.message || 'Gagal memuat transaksi.', 'error');
    const failText = typeof I18n !== 'undefined' ? I18n.translate('loading') : 'Gagal memuat data.';
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="bi bi-exclamation-circle"></i><p>${failText}</p></td></tr>`;
  }
}

function renderSkeletonRows() {
  return Array.from({ length: 5 })
    .map(() => `<tr><td colspan="6"><div class="skeleton" style="height:20px;"></div></td></tr>`)
    .join('');
}

function renderTable(rows) {
  const tbody = document.getElementById('transactionsBody');
  tbody.innerHTML = '';

  if (!rows || rows.length === 0) {
    const emptyText = typeof I18n !== 'undefined' ? I18n.translate('tx_empty_state') : 'Tidak ada transaksi yang cocok dengan filter.';
    tbody.innerHTML = `
      <tr><td colspan="6">
        <div class="empty-state">
          <i class="bi bi-inbox"></i>
          <p class="mb-0">${emptyText}</p>
        </div>
      </td></tr>`;
    return;
  }

  rows.forEach((tx) => {
    const isIncome = tx.type === 'income';
    const tr = document.createElement('tr');
    tr.className = 'fade-in';
    
    // Localize category and type badge
    const catKey = 'cat_' + tx.category.toLowerCase();
    const catTranslated = typeof I18n !== 'undefined' ? I18n.translate(catKey) : tx.category;
    const typeLabel = isIncome 
      ? (typeof I18n !== 'undefined' ? I18n.translate('tx_filter_income') : 'Pemasukan')
      : (typeof I18n !== 'undefined' ? I18n.translate('tx_filter_expense') : 'Pengeluaran');

    tr.innerHTML = `
      <td data-label="${typeof I18n !== 'undefined' ? I18n.translate('tx_col_date') : 'Tanggal'}">${formatDate(tx.transaction_date)}</td>
      <td data-label="${typeof I18n !== 'undefined' ? I18n.translate('tx_col_category') : 'Kategori'}"><span class="category-chip">${escapeHtml(catTranslated)}</span></td>
      <td data-label="${typeof I18n !== 'undefined' ? I18n.translate('form_type_label') : 'Jenis'}"><span class="badge-type ${isIncome ? 'badge-income' : 'badge-expense'}">${typeLabel}</span></td>
      <td data-label="${typeof I18n !== 'undefined' ? I18n.translate('tx_col_amount') : 'Nominal'}" class="fw-bold ${isIncome ? 'text-success' : 'text-danger'}">${isIncome ? '+' : '-'} ${formatCurrency(tx.amount)}</td>
      <td data-label="${typeof I18n !== 'undefined' ? I18n.translate('form_desc_label') : 'Deskripsi'}" class="text-muted">${tx.description ? escapeHtml(tx.description) : '-'}</td>
      <td data-label="${typeof I18n !== 'undefined' ? I18n.translate('tx_col_actions') : 'Aksi'}">
        <div class="d-flex gap-2">
          <a href="/transactions/edit/${tx.id}" class="action-btn edit" title="Edit"><i class="bi bi-pencil"></i></a>
          <button class="action-btn delete" title="Hapus" data-id="${tx.id}" data-label="${escapeHtml(catTranslated)} - ${formatCurrency(tx.amount)}"><i class="bi bi-trash"></i></button>
        </div>
      </td>`;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('.action-btn.delete').forEach((btn) => {
    btn.addEventListener('click', () => openDeleteConfirm(btn.dataset.id, btn.dataset.label));
  });
}

function renderPagination(pagination) {
  const container = document.getElementById('paginationContainer');
  container.innerHTML = '';
  const { page, totalPages, total } = pagination;

  const startIdx = (page - 1) * state.limit + 1;
  const endIdx = Math.min(page * state.limit, total);

  if (typeof I18n !== 'undefined') {
    document.getElementById('paginationInfo').textContent = I18n.translate('tx_showing_entries', {
      start: startIdx,
      end: endIdx,
      total: total
    });
  } else {
    document.getElementById('paginationInfo').textContent = `Menampilkan ${startIdx} sampai ${endIdx} dari ${total} transaksi`;
  }

  const prevBtn = document.createElement('button');
  prevBtn.innerHTML = '<i class="bi bi-chevron-left"></i>';
  prevBtn.disabled = page <= 1;
  prevBtn.addEventListener('click', () => { state.page = page - 1; loadTransactions(); });
  container.appendChild(prevBtn);

  const maxButtons = 5;
  let start = Math.max(1, page - Math.floor(maxButtons / 2));
  let end = Math.min(totalPages, start + maxButtons - 1);
  start = Math.max(1, end - maxButtons + 1);

  for (let i = start; i <= end; i++) {
    const btn = document.createElement('button');
    btn.textContent = i;
    btn.classList.toggle('active', i === page);
    btn.addEventListener('click', () => { state.page = i; loadTransactions(); });
    container.appendChild(btn);
  }

  const nextBtn = document.createElement('button');
  nextBtn.innerHTML = '<i class="bi bi-chevron-right"></i>';
  nextBtn.disabled = page >= totalPages;
  nextBtn.addEventListener('click', () => { state.page = page + 1; loadTransactions(); });
  container.appendChild(nextBtn);
}

async function openDeleteConfirm(id, label) {
  const isEn = getPreferredLanguage() === 'en';
  
  const title = isEn ? 'Delete this transaction?' : 'Hapus transaksi ini?';
  const html = isEn 
    ? `<p class="text-muted mb-1">You are about to delete:</p><p class="fw-semibold">${label}</p><p class="text-muted small">This action cannot be undone.</p>`
    : `<p class="text-muted mb-1">Kamu akan menghapus:</p><p class="fw-semibold">${label}</p><p class="text-muted small">Tindakan ini tidak dapat dibatalkan.</p>`;
  
  const confirmButtonText = isEn ? 'Yes, Delete' : 'Ya, Hapus';
  const cancelButtonText = isEn ? 'Cancel' : 'Batal';

  const result = await Swal.fire({
    title,
    html,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#EF4444',
    cancelButtonColor: '#64748B',
    confirmButtonText,
    cancelButtonText
  });

  if (!result.isConfirmed) return;

  try {
    await apiFetch(`/api/transactions/${id}`, { method: 'DELETE' });
    const successTitle = isEn ? 'Success' : 'Berhasil';
    const successText = isEn ? 'Transaction deleted successfully.' : 'Transaksi berhasil dihapus.';
    Swal.fire({ icon: 'success', title: successTitle, text: successText, timer: 1800, showConfirmButton: false });
    loadTransactions();
  } catch (err) {
    const failTitle = isEn ? 'Failed' : 'Gagal';
    Swal.fire({ icon: 'error', title: failTitle, text: err.message || (isEn ? 'Failed to delete transaction.' : 'Gagal menghapus transaksi.') });
  }
}
