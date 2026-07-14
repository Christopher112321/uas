/* =========================================================
   PocketWise - Export helpers (Excel)
   ========================================================= */

async function fetchAllFilteredTransactions(state) {
  const params = new URLSearchParams();
  if (state.search) params.set('search', state.search);
  if (state.type) params.set('type', state.type);
  if (state.category) params.set('category', state.category);
  if (state.dateFrom) params.set('dateFrom', state.dateFrom);
  if (state.dateTo) params.set('dateTo', state.dateTo);
  params.set('page', 1);
  params.set('limit', 10000);

  const res = await apiFetch(`/api/transactions?${params.toString()}`);
  return res.data || [];
}

async function exportTransactionsExcel(state) {
  if (typeof XLSX === 'undefined') {
    showToast('Library Excel belum dimuat.', 'error');
    return;
  }

  const rows = await fetchAllFilteredTransactions(state);
  const isEn = getPreferredLanguage() === 'en';

  if (!rows.length) {
    const title = isEn ? 'No Data' : 'Tidak ada data';
    const text = isEn ? 'No transactions to export.' : 'Tidak ada transaksi untuk diekspor.';
    Swal.fire({ icon: 'info', title, text });
    return;
  }

  const preferredCurrency = getPreferredCurrency();
  const rateData = getExchangeRateDataSync();

  const headers = isEn 
    ? ['Date', 'Category', 'Type', `Amount (${preferredCurrency})`, 'Description']
    : ['Tanggal', 'Kategori', 'Jenis', `Nominal (${preferredCurrency})`, 'Deskripsi'];

  const sheetData = [
    headers,
    ...rows.map((tx) => {
      // Localize category and type badge
      const catKey = 'cat_' + tx.category.toLowerCase();
      const catTranslated = typeof I18n !== 'undefined' ? I18n.translate(catKey) : tx.category;
      const typeLabel = tx.type === 'income' 
        ? (isEn ? 'Income' : 'Pemasukan')
        : (isEn ? 'Expense' : 'Pengeluaran');

      const amountVal = preferredCurrency === 'USD' 
        ? Number(tx.amount) / rateData.rate 
        : Number(tx.amount);

      return [
        tx.transaction_date,
        catTranslated,
        typeLabel,
        amountVal,
        tx.description || ''
      ];
    })
  ];

  const ws = XLSX.utils.aoa_to_sheet(sheetData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, isEn ? 'Transactions' : 'Transaksi');
  XLSX.writeFile(wb, `pocketwise-transactions-${Date.now()}.xlsx`);
  showToast(isEn ? 'Excel exported successfully.' : 'Excel berhasil diekspor.');
}
