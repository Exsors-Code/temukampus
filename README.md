# TemuKampus – Project Gabungan (Admin + PostgreSQL)

Project berisi frontend Next.js, backend Go, dan aplikasi TemuKampus Lost & Found.

## Fitur yang diperbaiki

- Login hanya satu halaman untuk administrator (username + password), tanpa pilihan role.
- Setelah login berhasil, pengguna langsung masuk ke Dashboard Admin.
- Autentikasi admin diperiksa backend PostgreSQL. Password disimpan dalam bentuk bcrypt hash, bukan teks biasa.
- Sesi memakai cookie HttpOnly dengan masa berlaku 12 jam; halaman admin memeriksa sesi ke backend.
- Database PostgreSQL dapat dikelola melalui HeidiSQL.
- Skema mencakup users/admin, sesi, lokasi, kategori, laporan, tag, klaim, dan serah-terima barang.

## A. Siapkan database melalui HeidiSQL

1. Pastikan PostgreSQL sudah terpasang dan servicenya berjalan.
2. Buka HeidiSQL, buat sesi/koneksi baru dengan Network type **PostgreSQL (TCP/IP)**.
3. Isi Host `127.0.0.1`, Port `5432`, User `postgres`, dan password PostgreSQL yang dibuat saat instalasi.
4. Hubungkan, lalu buat database bernama `temukampus`.
5. Pilih database `temukampus`, buka tab Query, buka file `backend/database_setup.sql`, lalu jalankan seluruh query (tombol Run/F9).
6. Pastikan tabel `users`, `admin_sessions`, `reports`, `claims`, dan tabel lainnya muncul.

> `database_setup.sql` adalah file siap eksekusi di HeidiSQL. Jangan jalankan bagian Goose Down dari file migration.

## B. Atur backend Go

1. Buka folder `backend`.
2. Salin `.env.example` menjadi `.env`.
3. Ubah `DB_PASSWORD` sesuai password PostgreSQL milikmu. Contoh:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password_postgresql_kamu
DB_NAME=temukampus
DB_SSLMODE=disable
PORT=8080
```

4. Pastikan Go sudah terpasang dan versi Go sesuai `go.mod`.
5. Buka terminal di folder `backend`, jalankan:

```powershell
go mod download
go run ./cmd/seed
```

Perintah seed membuat atau memperbarui satu akun admin. Default awal:
- Username: `admin`
- Password: `AdminTemuKampus123!`

Untuk mengganti kredensial sebelum seed, tambahkan `ADMIN_USERNAME`, `ADMIN_PASSWORD`, dan `ADMIN_NAME` ke file `.env`. Simpan password pribadi yang kuat; jangan gunakan kredensial demo di server publik.

6. Jalankan backend di terminal pertama:

```powershell
go run ./cmd/api
```

Backend aktif di `http://localhost:8080`. Cek `http://localhost:8080/healthz`; respons harus menunjukkan status `ok` dan database `connected`.

## C. Jalankan frontend

Buka terminal kedua:

```powershell
cd frontend
npm install
npm run dev
```

Buka `http://localhost:3000`.

Klik **Masuk** lalu login dengan username dan password admin. Jika berhasil, aplikasi langsung membuka Dashboard Admin. Logout menghapus sesi server.

## D. Catatan alur dan batas integrasi

- Login admin sudah memakai data akun di PostgreSQL, bukan daftar akun demo di browser.
- Tabel database untuk laporan, klaim, kategori, lokasi, tag, dan handover sudah disiapkan.
- **Data barang/laporan dan klaim pada tampilan lama masih menggunakan localStorage browser.** CRUD data tersebut belum seluruhnya dipindahkan ke API PostgreSQL. Jadi login admin sudah terhubung ke database, tetapi data demo lama belum otomatis menjadi data database. Jangan menganggap data localStorage sebagai data multi-user/produksi.
- Endpoint autentikasi: `POST /api/v1/auth/login`, `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`.

## Struktur utama

- `backend/cmd/api` – API Go dan autentikasi admin.
- `backend/cmd/seed` – membuat akun admin awal.
- `backend/database_setup.sql` – SQL siap dijalankan di HeidiSQL.
- `backend/migrations` – migration database.
- `frontend/public/temukampus` – aplikasi Lost & Found yang sudah ada.
