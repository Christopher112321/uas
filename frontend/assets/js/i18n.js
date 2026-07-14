/* =========================================================
   PocketWise - Localization (i18n) System
   ========================================================= */

const I18n = {
  defaultLocale: 'id',
  currentLocale: 'id',
  
  translations: {
    id: {
      // Sidebar & Navigation
      "nav_dashboard": "Dashboard",
      "nav_transactions": "Transaksi",
      "nav_add_transaction": "Tambah Transaksi",
      "nav_profile": "Profil",
      "nav_logout": "Logout",
      "loading": "Memuat...",
      "skip_link": "Lewati ke konten utama",

      // Dashboard
      "db_title": "Dashboard",
      "db_subtitle": "Pantau keuangan kamu secara real-time",
      "db_balance": "TOTAL SALDO",
      "db_income": "PEMASUKAN BULAN INI",
      "db_expense": "PENGELUARAN BULAN INI",
      "db_recent_title": "Transaksi Terbaru",
      "db_recent_link": "Lihat Semua",
      "db_chart_title": "Arus Kas 6 Bulan Terakhir",
      "db_chart_income": "Pemasukan",
      "db_chart_expense": "Pengeluaran",
      "db_empty_recent": "Belum ada transaksi terbaru.",

      // Transactions List
      "tx_title": "Transaksi",
      "tx_subtitle": "Riwayat pemasukan dan pengeluaran kamu",
      "tx_add_btn": "Tambah Transaksi",
      "tx_search_placeholder": "Cari deskripsi...",
      "tx_filter_all_types": "Semua Jenis",
      "tx_filter_income": "Pemasukan",
      "tx_filter_expense": "Pengeluaran",
      "tx_filter_all_categories": "Semua Kategori",
      "tx_filter_date_from": "Dari Tanggal",
      "tx_filter_date_to": "Sampai Tanggal",
      "tx_filter_apply": "Terapkan Filter",
      "tx_filter_reset": "Reset",
      "tx_col_date": "Tanggal",
      "tx_col_category": "Kategori",
      "tx_col_description": "Deskripsi",
      "tx_col_amount": "Nominal",
      "tx_col_actions": "Aksi",
      "tx_empty_state": "Tidak ada transaksi yang cocok.",
      "tx_export_csv": "Ekspor CSV",
      "tx_prev": "Sebelumnya",
      "tx_next": "Berikutnya",
      "tx_showing_entries": "Menampilkan {start} sampai {end} dari {total} transaksi",

      // Add/Edit Transaction Form
      "form_add_title": "Tambah Transaksi",
      "form_add_subtitle": "Catat pemasukan atau pengeluaran baru",
      "form_edit_title": "Edit Transaksi",
      "form_edit_subtitle": "Perbarui detail transaksi kamu",
      "form_type_label": "Jenis Transaksi",
      "form_category_label": "Kategori",
      "form_amount_label": "Nominal",
      "form_desc_label": "Deskripsi (opsional)",
      "form_date_label": "Tanggal Transaksi",
      "form_save_btn": "Simpan Transaksi",
      "form_cancel_btn": "Batal",

      // Categories
      "cat_salary": "Gaji",
      "cat_bonus": "Bonus",
      "cat_freelance": "Pekerjaan Lepas",
      "cat_investment": "Investasi",
      "cat_food": "Makanan",
      "cat_transport": "Transportasi",
      "cat_shopping": "Belanja",
      "cat_education": "Pendidikan",
      "cat_entertainment": "Hiburan",
      "cat_bills": "Tagihan",
      "cat_health": "Kesehatan",
      "cat_other": "Lainnya",

      // Profile / Preferences Page
      "prof_title": "Profil",
      "prof_subtitle": "Kelola akun dan preferensi kamu",
      "prof_click_avatar": "Klik ikon kamera untuk mengganti foto profil",
      "prof_name_label": "Nama",
      "prof_email_label": "Email",
      "prof_email_help": "Email tidak dapat diubah.",
      "prof_change_pwd_title": "Ubah Password",
      "prof_change_pwd_opt": "(opsional)",
      "prof_pwd_old": "Password Lama",
      "prof_pwd_old_placeholder": "Isi jika ingin ganti password",
      "prof_pwd_new": "Password Baru",
      "prof_pwd_new_placeholder": "Minimal 6 karakter",
      "prof_pwd_confirm": "Konfirmasi Password Baru",
      "prof_pwd_confirm_placeholder": "Ulangi password baru",
      "prof_pwd_save_btn": "Simpan Password",
      "prof_joined_label": "Bergabung sejak",
      "prof_save_btn": "Simpan Perubahan",

      "pref_section_title": "Preferensi",
      "pref_lang_label": "Bahasa",
      "pref_curr_label": "Mata Uang Display",
      "pref_theme_label": "Tema Tampilan",
      "pref_rate_title": "Nilai Tukar",
      "pref_rate_live": "Live",
      "pref_rate_offline": "Offline",
      "pref_rate_updated": "Diperbarui",
      "pref_rate_using_fallback": "Menggunakan nilai tukar default",

      // Auth (Login / Register)
      "login_title": "Masuk ke PocketWise",
      "login_subtitle": "Kelola keuangan pribadi kamu secara cerdas",
      "login_headline": "Catat setiap rupiah,<br>capai setiap tujuan.",
      "login_sub": "Kelola pemasukan dan pengeluaran harianmu dengan mudah, cepat, dan rapi.",
      "login_mock_balance": "Saldo Bulan Ini",
      "login_email_placeholder": "Alamat email",
      "login_pwd_placeholder": "Password",
      "login_btn": "Masuk",
      "login_no_account": "Belum punya akun?",
      "login_register_link": "Daftar sekarang",
      "register_title": "Daftar PocketWise",
      "register_subtitle": "Mulai catat pengeluaran harianmu",
      "register_headline": "Mulai kelola<br>keuanganmu hari ini.",
      "register_sub": "Buat akun gratis dan catat pemasukan serta pengeluaran dengan mudah.",
      "register_mock_free": "Gratis selamanya",
      "register_mock_safe": "Aman & Praktis",
      "register_mock_data": "Data milik kamu sendiri",
      "register_name_placeholder": "Nama lengkap",
      "register_confirm_pwd_placeholder": "Ulangi password",
      "register_btn": "Daftar",
      "register_has_account": "Sudah punya akun?",
      "register_login_link": "Masuk di sini",

      // Validation / Messages
      "msg_saved": "Perubahan berhasil disimpan.",
      "msg_profile_updated": "Profil berhasil diperbarui.",
      "msg_avatar_updated": "Foto profil berhasil diperbarui.",
      "msg_tx_added": "Transaksi berhasil ditambahkan.",
      "msg_tx_updated": "Transaksi berhasil diperbarui.",
      "msg_tx_deleted": "Transaksi berhasil dihapus.",
      "msg_delete_confirm_title": "Apakah kamu yakin?",
      "msg_delete_confirm_text": "Transaksi ini akan dihapus secara permanen!",
      "msg_delete_confirm_yes": "Ya, hapus!",
      "msg_delete_confirm_cancel": "Batal",
      
      // 404 error
      "err_404_title": "Halaman tidak ditemukan",
      "err_404_sub": "Halaman yang kamu cari tidak tersedia atau sudah dipindahkan.",
      "err_404_back": "Kembali ke Dashboard",

      // Theme options
      "theme_light": "Terang",
      "theme_dark": "Gelap"
    },
    en: {
      // Sidebar & Navigation
      "nav_dashboard": "Dashboard",
      "nav_transactions": "Transactions",
      "nav_add_transaction": "Add Transaction",
      "nav_profile": "Profile",
      "nav_logout": "Logout",
      "loading": "Loading...",
      "skip_link": "Skip to main content",

      // Dashboard
      "db_title": "Dashboard",
      "db_subtitle": "Monitor your finances in real-time",
      "db_balance": "TOTAL BALANCE",
      "db_income": "MONTH INCOME",
      "db_expense": "MONTH EXPENSE",
      "db_recent_title": "Recent Transactions",
      "db_recent_link": "View All",
      "db_chart_title": "Cash Flow (Last 6 Months)",
      "db_chart_income": "Income",
      "db_chart_expense": "Expense",
      "db_empty_recent": "No recent transactions found.",

      // Transactions List
      "tx_title": "Transactions",
      "tx_subtitle": "Your income and expense history",
      "tx_add_btn": "Add Transaction",
      "tx_search_placeholder": "Search description...",
      "tx_filter_all_types": "All Types",
      "tx_filter_income": "Income",
      "tx_filter_expense": "Expense",
      "tx_filter_all_categories": "All Categories",
      "tx_filter_date_from": "Date From",
      "tx_filter_date_to": "Date To",
      "tx_filter_apply": "Apply Filter",
      "tx_filter_reset": "Reset",
      "tx_col_date": "Date",
      "tx_col_category": "Category",
      "tx_col_description": "Description",
      "tx_col_amount": "Amount",
      "tx_col_actions": "Actions",
      "tx_empty_state": "No matching transactions found.",
      "tx_export_csv": "Export CSV",
      "tx_prev": "Previous",
      "tx_next": "Next",
      "tx_showing_entries": "Showing {start} to {end} of {total} transactions",

      // Add/Edit Transaction Form
      "form_add_title": "Add Transaction",
      "form_add_subtitle": "Record a new income or expense",
      "form_edit_title": "Edit Transaction",
      "form_edit_subtitle": "Update your transaction details",
      "form_type_label": "Transaction Type",
      "form_category_label": "Category",
      "form_amount_label": "Amount",
      "form_desc_label": "Description (optional)",
      "form_date_label": "Transaction Date",
      "form_save_btn": "Save Transaction",
      "form_cancel_btn": "Cancel",

      // Categories
      "cat_salary": "Salary",
      "cat_bonus": "Bonus",
      "cat_freelance": "Freelance",
      "cat_investment": "Investment",
      "cat_food": "Food",
      "cat_transport": "Transport",
      "cat_shopping": "Shopping",
      "cat_education": "Education",
      "cat_entertainment": "Entertainment",
      "cat_bills": "Bills",
      "cat_health": "Health",
      "cat_other": "Other",

      // Profile / Preferences Page
      "prof_title": "Profile",
      "prof_subtitle": "Manage your account and preferences",
      "prof_click_avatar": "Click the camera icon to change your profile picture",
      "prof_name_label": "Name",
      "prof_email_label": "Email",
      "prof_email_help": "Email cannot be changed.",
      "prof_change_pwd_title": "Change Password",
      "prof_change_pwd_opt": "(optional)",
      "prof_pwd_old": "Current Password",
      "prof_pwd_old_placeholder": "Fill if you want to change password",
      "prof_pwd_new": "New Password",
      "prof_pwd_new_placeholder": "At least 6 characters",
      "prof_pwd_confirm": "Confirm New Password",
      "prof_pwd_confirm_placeholder": "Repeat new password",
      "prof_pwd_save_btn": "Save Password",
      "prof_joined_label": "Joined since",
      "prof_save_btn": "Save Changes",

      "pref_section_title": "Preferences",
      "pref_lang_label": "Language",
      "pref_curr_label": "Display Currency",
      "pref_theme_label": "App Theme",
      "pref_rate_title": "Exchange Rate",
      "pref_rate_live": "Live",
      "pref_rate_offline": "Offline",
      "pref_rate_updated": "Updated",
      "pref_rate_using_fallback": "Using fallback exchange rate",

      // Auth (Login / Register)
      "login_title": "Sign In to PocketWise",
      "login_subtitle": "Manage your personal finance smartly",
      "login_headline": "Track every cent,<br>reach every goal.",
      "login_sub": "Manage your daily income and expenses easily, quickly, and neatly.",
      "login_mock_balance": "This Month's Balance",
      "login_email_placeholder": "Email address",
      "login_pwd_placeholder": "Password",
      "login_btn": "Sign In",
      "login_no_account": "Don't have an account?",
      "login_register_link": "Register now",
      "register_title": "Register PocketWise",
      "register_subtitle": "Start tracking your daily expenses",
      "register_headline": "Start managing<br>your finances today.",
      "register_sub": "Create a free account and easily track income and expenses.",
      "register_mock_free": "Free forever",
      "register_mock_safe": "Safe & Practical",
      "register_mock_data": "Your data belongs to you",
      "register_name_placeholder": "Full name",
      "register_confirm_pwd_placeholder": "Confirm password",
      "register_btn": "Register",
      "register_has_account": "Already have an account?",
      "register_login_link": "Sign in here",

      // Validation / Messages
      "msg_saved": "Changes saved successfully.",
      "msg_profile_updated": "Profile updated successfully.",
      "msg_avatar_updated": "Profile picture updated successfully.",
      "msg_tx_added": "Transaction added successfully.",
      "msg_tx_updated": "Transaction updated successfully.",
      "msg_tx_deleted": "Transaction deleted successfully.",
      "msg_delete_confirm_title": "Are you sure?",
      "msg_delete_confirm_text": "This transaction will be permanently deleted!",
      "msg_delete_confirm_yes": "Yes, delete it!",
      "msg_delete_confirm_cancel": "Cancel",
      
      // 404 error
      "err_404_title": "Page not found",
      "err_404_sub": "The page you are looking for is not available or has been moved.",
      "err_404_back": "Back to Dashboard",

      // Theme options
      "theme_light": "Light",
      "theme_dark": "Dark"
    }
  },

  init(locale) {
    this.currentLocale = locale || localStorage.getItem('pocketwise_locale') || this.defaultLocale;
    localStorage.setItem('pocketwise_locale', this.currentLocale);
  },

  translate(key, params = {}) {
    let text = this.translations[this.currentLocale][key] || this.translations[this.defaultLocale][key] || key;
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(`{${k}}`, v);
    }
    return text;
  },

  setLocale(locale) {
    if (locale && (locale === 'id' || locale === 'en')) {
      this.currentLocale = locale;
      localStorage.setItem('pocketwise_locale', locale);
      this.translatePage();
    }
  },

  translatePage() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const text = this.translate(key);
      if (text.includes('<br>')) {
        el.innerHTML = text;
      } else {
        el.textContent = text;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', this.translate(key));
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      el.setAttribute('title', this.translate(key));
    });
  }
};

window.I18n = I18n;
// Automatically run I18n initialization if config is available
document.addEventListener('DOMContentLoaded', () => {
  const userStr = localStorage.getItem('pocketwise_user');
  let userLocale = null;
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      userLocale = user.preferred_language;
    } catch(e) {}
  }
  I18n.init(userLocale);
  I18n.translatePage();
});
