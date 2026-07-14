/* =========================================================
   PocketWise - Add / Edit Transaction form logic
   The same script powers both pages; it detects edit mode
   via the data-transaction-id attribute on the <form>.
   ========================================================= */

const INCOME_CATS = ['Salary', 'Bonus', 'Freelance', 'Investment', 'Other'];
const EXPENSE_CATS = ['Food', 'Transport', 'Shopping', 'Education', 'Entertainment', 'Bills', 'Health', 'Other'];

document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('transactionForm');
  const typeOptions = document.querySelectorAll('.type-toggle .type-option');
  const typeInput = document.getElementById('type');
  const categorySelect = document.getElementById('category');
  const dateInput = document.getElementById('transactionDate');
  const submitBtn = document.getElementById('submitBtn');
  const errorBox = document.getElementById('formError');

  // Edit mode is detected from the URL itself: /transactions/edit/:id
  const isEditMode = window.location.pathname.startsWith('/transactions/edit/');
  const transactionId = isEditMode ? getIdFromPath() : null;

  // Default date = today for new transactions
  if (!isEditMode) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }

  typeOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      typeOptions.forEach((o) => o.classList.remove('active'));
      opt.classList.add('active');
      typeInput.value = opt.dataset.type;
      populateCategories(opt.dataset.type);
    });
  });

  function populateCategories(type, selected = '') {
    const categories = type === 'income' ? INCOME_CATS : EXPENSE_CATS;
    categorySelect.innerHTML = categories.map((c) => {
      const catKey = 'cat_' + c.toLowerCase();
      const catTranslated = typeof I18n !== 'undefined' ? I18n.translate(catKey) : c;
      return `<option value="${c}" ${c === selected ? 'selected' : ''}>${catTranslated}</option>`;
    }).join('');
  }

  // Initialize categories for default (expense) type
  populateCategories(typeInput.value || 'expense');

  // If editing, load existing data
  if (isEditMode) {
    document.getElementById('formTitle').textContent = typeof I18n !== 'undefined' ? I18n.translate('form_edit_title') : 'Edit Transaksi';
    document.getElementById('formSubtitle').textContent = typeof I18n !== 'undefined' ? I18n.translate('form_edit_subtitle') : 'Perbarui detail transaksi kamu';
    submitBtn.innerHTML = `<i class="bi bi-check2 me-1"></i> ${typeof I18n !== 'undefined' ? I18n.translate('prof_save_btn') : 'Simpan Perubahan'}`;

    try {
      const res = await apiFetch(`/api/transactions/${transactionId}`);
      const tx = res.data;

      typeOptions.forEach((o) => o.classList.toggle('active', o.dataset.type === tx.type));
      typeInput.value = tx.type;
      populateCategories(tx.type, tx.category);
      document.getElementById('amount').value = tx.amount;
      document.getElementById('description').value = tx.description || '';
      dateInput.value = tx.transaction_date;
    } catch (err) {
      showToast(err.message || 'Gagal memuat transaksi.', 'error');
      setTimeout(() => (window.location.href = '/transactions'), 1200);
      return;
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorBox.classList.add('d-none');

    const payload = {
      type: typeInput.value,
      category: categorySelect.value,
      amount: document.getElementById('amount').value,
      description: document.getElementById('description').value.trim(),
      transactionDate: dateInput.value
    };

    const isEn = typeof I18n !== 'undefined' && getPreferredLanguage() === 'en';

    if (!payload.amount || Number(payload.amount) <= 0) {
      return showFormError(isEn ? 'Amount must be greater than 0.' : 'Nominal harus lebih besar dari 0.');
    }
    if (!payload.category) {
      return showFormError(isEn ? 'Category is required.' : 'Kategori wajib dipilih.');
    }
    if (!payload.transactionDate) {
      return showFormError(isEn ? 'Date is required.' : 'Tanggal wajib diisi.');
    }

    submitBtn.disabled = true;
    const originalHtml = submitBtn.innerHTML;
    const loadingText = typeof I18n !== 'undefined' ? I18n.translate('loading') : 'Menyimpan...';
    submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>${loadingText}`;

    try {
      if (isEditMode) {
        await apiFetch(`/api/transactions/${transactionId}`, { method: 'PUT', body: payload });
        showToast(typeof I18n !== 'undefined' ? I18n.translate('msg_tx_updated') : 'Transaksi berhasil diperbarui.');
      } else {
        await apiFetch('/api/transactions', { method: 'POST', body: payload });
        showToast(typeof I18n !== 'undefined' ? I18n.translate('msg_tx_added') : 'Transaksi berhasil ditambahkan.');
      }
      setTimeout(() => (window.location.href = '/transactions'), 700);
    } catch (err) {
      showFormError(err.message || (isEn ? 'Failed to save transaction.' : 'Gagal menyimpan transaksi.'));
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml;
    }
  });

  function showFormError(msg) {
    errorBox.textContent = msg;
    errorBox.classList.remove('d-none');
  }
});
