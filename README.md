# 💰 PocketWise — Smart Expense Tracker

PocketWise adalah aplikasi **Mobile Web Computing** untuk mencatat pemasukan dan pengeluaran pribadi. Dibangun dengan tampilan modern ala aplikasi fintech, responsive penuh dari desktop hingga mobile, lengkap dengan grafik, filter, pencarian, dan autentikasi berbasis session.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?logo=mysql&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)

---

## 📸 Screenshot

> Tempatkan screenshot aplikasi kamu di sini setelah dijalankan.

| Login | Dashboard | Transaksi |
|---|---|---|
| `screenshots/login.png` | `screenshots/dashboard.png` | `screenshots/transactions.png` |

---

## ✨ Fitur Utama

- 🔐 **Login** dengan email & password menggunakan session (`express-session`)
- 📊 **Dashboard** — saldo total, pemasukan/pengeluaran bulan ini, 5 transaksi terbaru, dan grafik Chart.js
- ➕ **Tambah Transaksi** — form income/expense dengan kategori dinamis & validasi
- 📜 **Riwayat Transaksi** — tabel responsive dengan search, filter (jenis, kategori, tanggal), dan pagination
- ✏️ **Edit Transaksi**
- 🗑️ **Hapus Transaksi** dengan konfirmasi SweetAlert2
- 📄 **Export PDF & Excel** dari halaman transaksi (mengikuti filter aktif)
- 🌙 **Dark Mode** dengan preferensi tersimpan di browser
- 👤 **Profil** pengguna & logout
- 📱 **Fully responsive** — sidebar tetap di desktop, berubah menjadi offcanvas di mobile

---

## 🛠️ Tech Stack

| Layer | Teknologi |
|---|---|
| Frontend | HTML5, CSS3, Bootstrap 5, Vanilla JavaScript |
| Backend | Node.js, Express.js (MVC sederhana) |
| Database | MySQL |
| API | REST API (JSON) |
| Chart | Chart.js |
| Icons | Bootstrap Icons |
| Alerts | SweetAlert2 |
| Export | jsPDF + SheetJS (xlsx) |
| Auth | express-session (cookie-based session) |

---

## 📁 Struktur Folder

```
PocketWise/
├── backend/
│   ├── config/
│   │   ├── db.js            # Koneksi pool MySQL (mysql2/promise)
│   │   ├── hash.js           # Utility hashing password (crypto.scrypt)
│   │   └── seed.js           # Script opsional untuk membuat/reset user demo
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── dashboardController.js
│   │   ├── transactionController.js
│   │   └── profileController.js
│   ├── middlewares/
│   │   └── authMiddleware.js # Proteksi halaman & API berbasis session
│   ├── models/
│   │   ├── userModel.js
│   │   └── transactionModel.js
│   ├── routes/
│   │   ├── authRoutes.js     # /api/login, /api/logout
│   │   ├── apiRoutes.js      # /api/dashboard, /api/transactions, /api/profile
│   │   └── pageRoutes.js     # Routing halaman HTML
│   ├── views/                # Halaman HTML (login, dashboard, transactions, dll)
│   └── server.js             # Entry point aplikasi Express
├── frontend/
│   └── assets/
│       ├── css/style.css     # Semua styling (tema warna, layout, komponen)
│       ├── js/                # api.js, sidebar.js, auth.js, dashboard.js, dll
│       └── images/
├── database/
│   └── database.sql          # Skema database + data contoh
├── package.json
├── .env.example
└── README.md
```

---

## 🚀 Cara Menjalankan Project

### 1. Prasyarat

- [Node.js](https://nodejs.org/) v18 atau lebih baru
- [MySQL](https://www.mysql.com/) v8 (atau MariaDB yang kompatibel)

### 2. Install dependencies

```bash
cd PocketWise
npm install
```

### 3. Buat & import database

**Opsi A — via terminal:**

```bash
mysql -u root -p < database/database.sql
```

**Opsi B — via phpMyAdmin / MySQL Workbench:**

1. Buat database baru bernama `expense_tracker` (opsional, karena script sudah membuatnya otomatis).
2. Import file `database/database.sql`.

Script ini akan otomatis:
- Membuat database `expense_tracker`
- Membuat tabel `users` dan `transactions`
- Mengisi 1 akun demo + 10 transaksi contoh

### 4. Konfigurasi environment

Salin file `.env.example` menjadi `.env`, lalu sesuaikan kredensial MySQL kamu:

```bash
cp .env.example .env
```

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=expense_tracker

SESSION_SECRET=pocketwise_super_secret_key_change_me
```

### 5. Jalankan server

```bash
npm start
```

Atau mode development dengan auto-reload (butuh `nodemon`, sudah termasuk di `devDependencies`):

```bash
npm run dev
```

Buka browser ke:

```
http://localhost:3000
```

### 6. Login dengan akun demo

| Email | Password |
|---|---|
| `demo@pocketwise.com` | `password123` |

> Jika ingin membuat ulang / mereset akun demo secara terpisah, jalankan `npm run seed`.

---

## 🔌 Daftar REST API

Semua endpoint di bawah `/api/*` (kecuali `/api/login`) memerlukan session login aktif, jika tidak akan mengembalikan `401 Unauthorized`.

| Method | Endpoint | Deskripsi |
|---|---|---|
| `POST` | `/api/login` | Login menggunakan email & password |
| `POST` | `/api/logout` | Logout & hapus session |
| `GET` | `/api/dashboard` | Data ringkasan dashboard (saldo, grafik, transaksi terbaru) |
| `GET` | `/api/transactions` | List transaksi (mendukung `search`, `type`, `category`, `dateFrom`, `dateTo`, `page`, `limit`) |
| `POST` | `/api/transactions` | Tambah transaksi baru |
| `GET` | `/api/transactions/:id` | Detail satu transaksi |
| `PUT` | `/api/transactions/:id` | Update transaksi |
| `DELETE` | `/api/transactions/:id` | Hapus transaksi |
| `GET` | `/api/profile` | Data profil user yang sedang login |

### Contoh request — Tambah transaksi

```http
POST /api/transactions
Content-Type: application/json

{
  "type": "expense",
  "category": "Food",
  "amount": 50000,
  "description": "Makan siang",
  "transactionDate": "2026-07-01"
}
```

### Contoh response

```json
{
  "success": true,
  "message": "Transaksi berhasil ditambahkan.",
  "data": { "id": 11 }
}
```

---

## 🗂️ Skema Database

### Tabel `users`
| Kolom | Tipe |
|---|---|
| id | INT (PK, auto increment) |
| name | VARCHAR(100) |
| email | VARCHAR(150), unique |
| password | VARCHAR(255) — bcrypt hash |
| created_at | TIMESTAMP |

### Tabel `transactions`
| Kolom | Tipe |
|---|---|
| id | INT (PK, auto increment) |
| user_id | INT (FK → users.id) |
| type | ENUM('income', 'expense') |
| category | VARCHAR(50) |
| amount | DECIMAL(15,2) |
| description | VARCHAR(255), nullable |
| transaction_date | DATE |
| created_at | TIMESTAMP |

---

## 🎨 Desain & Tema Warna

| Warna | Hex | Kegunaan |
|---|---|---|
| Primary | `#2563EB` | Aksen utama, tombol, sidebar aktif |
| Success | `#10B981` | Pemasukan (income) |
| Danger | `#EF4444` | Pengeluaran (expense) |
| Background | `#F8FAFC` | Latar halaman |

Kartu putih dengan shadow lembut, border-radius besar, dan animasi hover halus digunakan di seluruh komponen untuk memberi kesan aplikasi fintech modern.

---

## 🔒 Catatan Keamanan

- Password disimpan dalam bentuk hash menggunakan **bcrypt** — tidak ada password plaintext yang tersimpan di database.
- Session disimpan menggunakan `express-session` dengan `MemoryStore` default. Untuk deployment produksi, gunakan session store yang persisten seperti `connect-mysql2` atau Redis.
- Semua endpoint transaksi divalidasi kepemilikan (`user_id`) agar user tidak bisa mengakses transaksi milik user lain.

---

## 📝 Lisensi

MIT — bebas digunakan untuk keperluan belajar maupun pengembangan lebih lanjut.
