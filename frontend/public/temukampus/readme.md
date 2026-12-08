# TemuKampus – Lost & Found Kampus

Web mobile-first (HTML + CSS + JavaScript murni). Tidak perlu install apa pun.

## Cara menjalankan di VS Code
1. Buka folder project di VS Code.
2. Install ekstensi **Live Server** (Ritwick Dey), klik kanan `index.html` → **Open with Live Server**.
   (Atau cukup double-click `index.html`.)

## Struktur
```
index.html
css/style.css
js/app.js
```

## Akun demo
| Role    | Email                | Password   |
|---------|----------------------|------------|
| Student | student@campus.ac.id | student123 |
| Admin   | admin@campus.ac.id   | admin123   |
| Staff   | staff@campus.ac.id   | staff123   |

## Flow
- Landing → Lost/Found list (search, filter, loading, empty, error) → Item details → Claim
- Student: lapor barang → admin verifikasi → klaim → admin setujui → staff konfirmasi pengambilan
- Staff: daftarkan barang temuan ke rak penyimpanan
- Data disimpan di `localStorage` (hapus lewat DevTools → Application untuk reset).