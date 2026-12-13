# Product Requirements Document (PRD)
## Aplikasi Web Fullstack — Letter House Cafe (Jalur 2: Cloudflare Free + D1)

---

## 1. Ringkasan Eksekutif & Profil Bisnis
Membangun aplikasi web *fullstack* siap produksi untuk **Letter House Cafe** dengan biaya server Rp0 pada infrastruktur **Cloudflare Free (Cloudflare Workers + Static Assets + Cloudflare D1)**. Aplikasi ini memudahkan pelanggan melihat katalog menu beserta varian harga, menemukan lokasi di peta, dan melakukan reservasi meja secara mandiri, sekaligus memberikan *Dashboard Admin* yang aman bagi staf untuk mengelola ketersediaan menu dan memantau reservasi.

### Data Bisnis Resmi (Single Source of Truth)
- **Nama Brand:** Letter House (`LETTER HOUSE — HOLIC —`) / LETTER HOUSE CAFE Sokaraja
- **Alamat:** Dusun III Klahang, Klahang, Kec. Sokaraja, Kabupaten Banyumas, Jawa Tengah 53181
- **Koordinat Google Maps:** `-7.4436668, 109.3120698`
- **Tautan Lokasi & Media Sosial:** Baca dari `assets-raw/letter.txt` (Google Maps Sokaraja, Instagram `@letter.housee`, TikTok `@letter.house8`)
- **Logo Brand:** `assets-raw/letter house.jpg` (disalin ke `public/images/logo-letter-house.jpg`)
- **Daftar Menu & Harga Asli:** `assets-raw/MENU LETTER HOUSE.pdf` (2 halaman, 9 kategori)
- **Jam Operasional:** Setiap hari (Senin – Minggu), pukul **07.00 – 22.00 WIB** (`Asia/Jakarta`)

---

## 2. Keputusan Arsitektur & Batasan Teknis (Strict Constraints)

> **CATATAN OVERRIDE SKILL GLOBAL:** Abaikan standar default Next.js, Prisma, PostgreSQL, dan `bcrypt`/`argon2` pada skill global untuk proyek ini. Arsitektur di bawah ini dikunci khusus agar kompatibel dengan batas 10 ms waktu CPU pada paket gratis Cloudflare Free.

- **Tanpa n8n:** DILARANG menambahkan, menyarankan, atau bergantung pada n8n. Semua logika aplikasi berjalan di backend Hono.
- **Runtime & Hosting:** Cloudflare Workers dengan **Static Assets** (1 repositori, 1 proses deploy via Wrangler / GitHub).
- **Frontend:** React + TypeScript + Vite + Tailwind CSS (**Mobile-First**, disajikan sebagai aset statis).
- **Backend API:** **Hono** (TypeScript) berjalan pada Cloudflare Workers.
- **Database & ORM:** **Cloudflare D1 (SQLite)** + **Drizzle ORM** + `wrangler` (simulasi D1 lokal tanpa perlu instal server database terpisah di Windows).
- **Validasi Input:** **Zod** pada seluruh payload API backend.
- **Keamanan Khusus Edge Runtime:**
  - Hashing password Admin wajib menggunakan **Web Crypto API (`PBKDF2` + SHA-256 + salt acak)** dengan jumlah iterasi aman yang cepat di bawah batas 10 ms CPU Workers. **DILARANG** memakai `bcrypt` atau `bcryptjs`.
  - Token sesi Admin ditandatangani dengan **Web Crypto `HMAC-SHA256`** dan disimpan pada cookie `HttpOnly`, `SameSite=Lax`, dan `Secure` (di produksi).
- **Standar Waktu Server:** Semua perhitungan jam buka, validasi jam kedatangan, dan batas telat wajib menggunakan zona waktu **`Asia/Jakarta` (WIB / UTC+7)** di sisi server, bukan hanya mengandalkan jam perangkat browser.

---

## 3. Peran Pengguna & Alur Utama (User Roles & Flows)

### A. Pembeli / Pelanggan (Publik — Tanpa Login)
1. Membuka website dari HP (bio Instagram/TikTok) atau desktop.
2. Melihat status kafe saat ini (**Sedang Buka** / **Tutup** sesuai jam WIB) serta navigasi cepat ke **Menu**, **Reservasi Meja**, dan **Lokasi**.
3. Menjelajahi katalog menu dengan pencarian teks, filter kategori, serta memilih tombol varian (`M` / `R` / `L` atau `Ice` / `Hot`) untuk melihat harga Rupiah yang sesuai.
4. Mengisi formulir **Reservasi Meja** (khusus booking meja, tanpa pre-order menu), melihat pratinjau otomatis **Batas Maksimal Hadir (+10 menit)**, mencentang persetujuan aturan batal otomatis, lalu mengirim reservasi.
5. Menerima tampilan modal **Kode Booking** acak (`LH-XXXXXX`) beserta ringkasan jadwal, area, dan jam batas keterlambatan.

### B. Admin / Staf Kafe (Autentikasi Wajib)
1. Membuka `/admin` → jika belum memiliki sesi valid, otomatis diarahkan ke `/admin/login`.
2. Login menggunakan email dan password Admin.
3. Melihat ringkasan KPI hari ini (Total Reservasi Hari Ini, Jumlah Tamu Indoor vs Outdoor, Jumlah Auto-Batal).
4. **Kelola Reservasi:** Memfilter daftar reservasi berdasarkan tanggal, area (`INDOOR`/`OUTDOOR`), atau status; mengubah status menjadi `CONFIRMED`, `CHECKED_IN` (Hadir), atau `CANCELLED`. Reservasi yang melewati batas +10 menit dan belum `CHECKED_IN` otomatis berstatus `AUTO_CANCELLED`.
5. **Kelola Menu:** Mengubah status ketersediaan menu (`Tersedia` / `Habis`) dengan satu klik toggle yang langsung tersimpan di D1 dan langsung terlihat di halaman publik, menambah menu baru beserta variannya, serta mengedit harga varian.

---

## 4. Aturan Bisnis Wajib (Business Rules)
1. **Booking Meja Saja:** Formulir reservasi tidak menyertakan pemilihan/pre-order makanan atau minuman.
2. **Pilihan Area:** Hanya tersedia tepat 2 pilihan area: **`INDOOR`** dan **`OUTDOOR`**.
3. **Rentang Jam Reservasi:** Jam kedatangan hanya diperbolehkan antara **`07:00` sampai `21:30` WIB** (minimal 30 menit sebelum tutup pukul 22.00 WIB). Tanggal reservasi tidak boleh di masa lalu (mengacu tanggal hari ini WIB).
4. **Kapasitas Tamu:** Jumlah tamu per reservasi dibatasi antara **1 sampai 20 orang** (validasi ketat di backend).
5. **Aturan Toleransi Telat 10 Menit (Auto-Cancel):**
   - Pelanggan wajib mencentang persetujuan aturan keterlambatan (`agreedLatePolicy: true`).
   - Backend menghitung `lateDeadlineIso` = waktu kedatangan WIB + 10 menit (disimpan dalam ISO-8601 UTC agar komparasi di SQLite akurat).
   - Setiap kali endpoint daftar reservasi admin dipanggil (atau melalui endpoint sinkronisasi status), backend otomatis memperbarui seluruh reservasi berstatus `PENDING` atau `CONFIRMED` yang nilai `lateDeadlineIso`-nya sudah terlewati oleh waktu sekarang menjadi **`AUTO_CANCELLED`**.
6. **Aturan Data Menu (`MENU LETTER HOUSE.pdf`):**
   - Harga di PDF tertulis dalam satuan ribuan (mis. `13`, `14`, `24`). Saat *seeding* ke D1, seluruh harga wajib dikonversi ke **integer Rupiah penuh** (mis. `13000`, `14000`, `24000`).
   - **Validasi Urutan Varian:** Pastikan harga ukuran selalu terurut logis (`M < R < L`) sesuai menu asli (khusus item yang teks PDF-nya tergeser kolomnya seperti *Coffee Latte Gula Aren*: M = 14000, R = 19000, L = 24000; *Hazelnut Latte* & *Caramel Latte*: M = 15000, R = 22000, L = 29000).
   - Kategori menu dikelompokkan menjadi 9 kategori: `COFFEE_ICE`, `COFFEE_HOT`, `NON_COFFEE`, `TELER_LETTER`, `OTHER_DRINKS`, `RICE_BOWL`, `BREAKFAST_LUNCH`, `SNACK`, `OTHER_FOOD`.

---

## 5. Rancangan Database Cloudflare D1 (SQLite — Drizzle ORM)
Definisi tabel di `src/db/schema.ts` menggunakan tipe data standar SQLite (`sqliteTable`):

1. **`admins`**
   - `id`: `integer` (Primary Key, autoincrement)
   - `email`: `text` (Not Null, Unique)
   - `passwordHash`: `text` (Not Null — format `pbkdf2$iterations$saltHex$hashHex`)
   - `name`: `text` (Not Null)
   - `createdAt`: `text` (ISO-8601 UTC)

2. **`menus`**
   - `id`: `integer` (Primary Key, autoincrement)
   - `name`: `text` (Not Null)
   - `category`: `text` (Not Null — salah satu dari 9 enum kategori)
   - `description`: `text` (Nullable — diisi untuk makanan/deskripsi menu)
   - `isAvailable`: `integer` mode boolean (Not Null, default `1` / `true`)
   - `sortOrder`: `integer` (Not Null, default `0`)
   - `createdAt`: `text` (ISO-8601 UTC)
   - *Index:* `idx_menus_category_sort` pada `(category, sortOrder)`

3. **`menu_variants`**
   - `id`: `integer` (Primary Key, autoincrement)
   - `menuId`: `integer` (Not Null, Foreign Key → `menus.id` ON DELETE CASCADE)
   - `label`: `text` (Not Null — mis. `M`, `R`, `L`, `Ice`, `Hot`, `Regular`, `Porsi`)
   - `price`: `integer` (Not Null — Rupiah penuh, mis. `19000`)
   - `isAvailable`: `integer` mode boolean (Not Null, default `1` / `true`)
   - `sortOrder`: `integer` (Not Null, default `0`)
   - *Index:* `idx_variants_menu_id` pada `(menuId)`

4. **`reservations`**
   - `id`: `integer` (Primary Key, autoincrement)
   - `bookingCode`: `text` (Not Null, Unique — format acak non-urutan `LH-XXXXXX`)
   - `customerName`: `text` (Not Null)
   - `whatsapp`: `text` (Not Null — dinormalisasi ke format `628...`)
   - `reservationDate`: `text` (Not Null — format `YYYY-MM-DD` WIB)
   - `arrivalTime`: `text` (Not Null — format `HH:mm` WIB, `07:00`–`21:30`)
   - `lateDeadlineIso`: `text` (Not Null — ISO-8601 UTC hasil `arrivalTime + 10 menit WIB`)
   - `guests`: `integer` (Not Null — `1` s.d. `20`)
   - `area`: `text` (Not Null — `INDOOR` | `OUTDOOR`)
   - `notes`: `text` (Nullable)
   - `agreedLatePolicy`: `integer` mode boolean (Not Null — wajib `1` / `true`)
   - `status`: `text` (Not Null — `PENDING` | `CONFIRMED` | `CHECKED_IN` | `AUTO_CANCELLED` | `CANCELLED`, default `PENDING`)
   - `clientIpHash`: `text` (Nullable — hash SHA-256 IP untuk pengecekan rate limit anti-spam di D1)
   - `createdAt`: `text` (ISO-8601 UTC)
   - `updatedAt`: `text` (ISO-8601 UTC)
   - *Index:* `idx_reservations_date_status` pada `(reservationDate, status)` dan `idx_reservations_spam_check` pada `(clientIpHash, createdAt)`

---

## 6. Kontrak API Backend (Hono Routes)

### A. Endpoint Publik (Tanpa Login)
- `GET /api/health` → Cek status API & koneksi D1 (tidak membocorkan detail env).
- `GET /api/menus` → Mengembalikan daftar kategori, menu, dan varian harga terurut (tanpa data sensitif).
- `POST /api/reservations` → Memvalidasi payload via Zod, memeriksa Turnstile (jika aktif) + anti-spam D1, membuat kode acak `LH-XXXXXX`, menyimpan ke D1, dan mengembalikan **HANYA** ringkasan booking milik pengirim (`bookingCode`, `reservationDate`, `arrivalTime`, `lateDeadlineWib`, `guests`, `area`, `status`).
  - **Aturan Privasi Keras:** DILARANG menyediakan endpoint publik `GET /api/reservations` atau mengembalikan nomor WA/daftar reservasi milik pelanggan lain.

### B. Endpoint Autentikasi Admin
- `POST /api/admin/login` → Verifikasi email & password (`PBKDF2`), pasang cookie sesi `HttpOnly`, `SameSite=Lax`, `Secure` (saat HTTPS).
- `POST /api/admin/logout` → Menghapus cookie sesi.
- `GET /api/admin/me` → Mengembalikan profil admin yang sedang login atau `401 Unauthorized`.

### C. Endpoint Admin Terproteksi (Wajib Middleware `requireAdmin`)
- `GET /api/admin/reservations` → Jalankan auto-update status `AUTO_CANCELLED` untuk yang lewat `lateDeadlineIso`, lalu kembalikan daftar reservasi (mendukung query filter `?date=YYYY-MM-DD&area=INDOOR&status=PENDING`) beserta ringkasan KPI hari ini.
- `PATCH /api/admin/reservations/:id` → Mengubah status reservasi (`CONFIRMED`, `CHECKED_IN`, `CANCELLED`).
- `POST /api/admin/menus` → Menambah menu baru beserta array variannya.
- `PATCH /api/admin/menus/:id` → Memperbarui nama, deskripsi, status `isAvailable` (toggle cepat), atau varian harga menu.
- `DELETE /api/admin/menus/:id` → Menghapus menu (beserta variannya via cascade).

---

## 7. Spesifikasi Keamanan (6 Lapis Khusus Cloudflare Free)
1. **Proteksi Admin di Server:** Hapus total tombol switch "Mode Admin" sementara di halaman publik. Seluruh route `/api/admin/*` (kecuali `/login`) wajib melewati middleware `requireAdmin` di server.
2. **Kriptografi Ringan & Sesi Aman:** Gunakan Web Crypto API (`PBKDF2` + `HMAC-SHA256`) untuk password dan token sesi cookie `HttpOnly`.
3. **Privasi Pelanggan & Kode Acak:** Gunakan `crypto.getRandomValues` untuk menghasilkan kode booking 6 karakter alfanumerik non-urutan (`LH-8K4M2P`), menghindari karakter ambigu (`0/O`, `1/I`).
4. **Validasi Ketat & Anti-Spam:**
   - Validasi seluruh input memakai Zod (tolak jumlah tamu di luar 1–20, jam di luar 07.00–21.30 WIB, format WA tidak valid, atau `agreedLatePolicy !== true`).
   - Cek anti-spam berbasis D1: maksimal **3 reservasi per 15 menit** per kombinasi `clientIpHash` atau nomor WA.
   - Siapkan dukungan verifikasi **Cloudflare Turnstile** di `POST /api/reservations` (otomatis aktif jika `TURNSTILE_SECRET_KEY` terisi di environment produksi; otomatis dilewati saat pengembangan lokal jika kosong).
5. **Anti SQL Injection & XSS:** Seluruh query database wajib melalui Drizzle ORM (parameterized query); dilarang menyisipkan string SQL mentah atau `dangerouslySetInnerHTML`.
6. **Manajemen Rahasia:** Seluruh rahasia (`SESSION_SECRET`, `ADMIN_INIT_EMAIL`, `ADMIN_INIT_PASSWORD`, `TURNSTILE_SECRET_KEY`) disimpan di `.dev.vars` (lokal, masuk `.gitignore`) dan Wrangler Secrets (produksi). DILARANG *hardcode* rahasia di kode.

---

## 8. Sistem Desain UI/UX (Minimalis Hangat — Mobile-First)
- **Nuansa Visual:** Minimalis hangat mengikuti karakter logo garis hitam bersih `public/images/logo-letter-house.jpg`.
- **Palet Warna:**
  - Latar Utama: Krem sangat hangat `#FAF7F2` & Putih bersih `#FFFFFF`
  - Permukaan Kartu: Putih `#FFFFFF` dengan border halus `#E7DFD5` dan bayangan lembut
  - Aksen Utama: Cokelat Kopi `#4A3222` (hover `#362317`) dan aksen garis hitam tegas `#1C1917`
  - Aksen Sekunder / Badge: Krem pasir `#EFE7DC`, hijau status buka `#15803D`, merah peringatan batas 10 menit / habis `#B91C1C`
- **Tipografi:** Google Fonts `Plus Jakarta Sans` (judul tegas) dan `Inter` (teks bacaan & harga).
- **Bahasa UI:** 100% Bahasa Indonesia yang hangat, sopan, dan jelas pada seluruh tombol, label, serta pesan error validasi.
- **Responsivitas:** Wajib nyaman dioperasikan satu tangan pada layar HP (`375px`) tanpa *horizontal overflow*, sekaligus rapi pada layar desktop (`1280px`).

---

## 9. Struktur Folder & Manajemen File Proyek
```text
D:\Pitching Cafe\letter-house-menu v2\
├── PRD.md
├── .gitignore                  # Wajib kecualikan: assets-raw/, .dev.vars, node_modules/, .wrangler/, dist/
├── .dev.vars                   # Kredensial & secret lokal (TIDAK di-commit)
├── .dev.vars.example           # Template variabel env tanpa nilai asli
├── wrangler.jsonc              # Konfigurasi Cloudflare Workers, Static Assets, & binding D1 (`DB`)
├── drizzle.config.ts           # Konfigurasi migrasi Drizzle untuk D1
├── package.json
├── migrations/                 # File migrasi SQL Drizzle untuk D1
├── scripts/                    # Skrip bantu seed D1 (membaca menu asli & env admin)
├── public/
│   └── images/
│       └── logo-letter-house.jpg
├── src/
│   ├── worker/                 # Backend Hono (Cloudflare Workers)
│   │   ├── index.ts
│   │   ├── db/
│   │   │   └── schema.ts
│   │   ├── lib/
│   │   │   ├── timezone.ts
│   │   │   ├── crypto.ts
│   │   │   └── validators.ts
│   │   ├── middleware/
│   │   │   └── auth.ts
│   │   └── routes/
│   │       ├── public.ts
│   │       └── admin.ts
│   └── client/                 # Frontend React + Vite + Tailwind
│       ├── main.tsx
│       ├── App.tsx
│       ├── pages/
│       │   ├── HomePage.tsx
│       │   ├── AdminLoginPage.tsx
│       │   └── AdminDashboardPage.tsx
│       └── components/
└── assets-raw/                 # Bahan mentah asli (masuk .gitignore, JANGAN dihapus/diubah)
    ├── MENU LETTER HOUSE.pdf
    ├── letter.txt
    └── letter house.jpg