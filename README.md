
# Ba'kr - PWA (siap deploy ke GitHub Pages)

Semua yang bisa ditanam sudah ada di dalam **index.html**: manifest, ikon (192, 512, maskable, apple-touch-icon, favicon),
pop-up instal, dan pendaftaran service worker. Tidak ada folder ZIP.

## Isi paket (6 file, unggah semuanya)
| File | Fungsi |
|------|--------|
| `index.html` | Aplikasi lengkap + pop-up instal |
| `manifest.json` | Data aplikasi. **Wajib berupa file** agar Android memasang aplikasi sungguhan (tanpa logo Chrome/Firefox di ikon) |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Ikon aplikasi |
| `sw.js` | Service worker agar bisa offline dan update otomatis |
| `README.md` | Panduan ini (tidak perlu diunggah) |

Semua file diletakkan di folder yang sama (root repositori).

## Deploy ke GitHub (drag & drop)
1. Buka https://github.com/new, beri nama repositori (mis. `bakr`), pilih **Public**, klik **Create repository**.
2. Di halaman repositori klik **uploading an existing file**.
3. Seret **index.html, sw.js, manifest.json** dan **tiga file icon-*.png** ke kotak unggah (file 25 MB, tunggu sampai selesai), lalu klik **Commit changes**.
4. Buka **Settings → Pages**. Pada *Source* pilih **Deploy from a branch**, *Branch* `main`, folder `/ (root)`, klik **Save**.
5. Tunggu 1-2 menit. Alamat aplikasi: `https://NAMA-GITHUB.github.io/NAMA-REPO/`

Batas GitHub: file tunggal di atas 25 MB tidak bisa diunggah lewat browser, dan di atas 100 MB ditolak. `index.html` ini sekitar 23,8 MB,
jadi masih muat. Jangan menambah audio/gambar sampai melewati 25 MB. Jika perlu, unggah lewat Git.

## Update aplikasi
1. Ganti `index.html` di repositori (Add file → Upload files → timpa).
2. Buka `sw.js`, ubah baris `const VERSION = '...'` (mis. `2026.12.19-1`), commit.
3. Saat pengguna membuka aplikasi, versi baru terpasang otomatis dan halaman dimuat ulang sekali.

## Perilaku pop-up instal
- Muncul di tengah layar **4 detik** setelah aplikasi selesai dimuat.
- **Nanti saja** / tombol ✕ / ketuk latar: tidak muncul lagi selama **3 hari** (disimpan di localStorage `bakr_pwa_snooze`).
- Tidak muncul jika aplikasi sudah dibuka dalam mode terpasang (standalone) atau sudah pernah terpasang di browser itu.
- Tombol manual: ikon 📲 di header dan tombol **Instal Aplikasi** di footer (bisa juga dipanggil lewat `bakrInstall()`).
- Isi pop-up menyesuaikan perangkat: Android Chrome/Edge (tombol Instal Sekarang), Samsung Internet & Firefox (langkah menu),
  iPhone/iPad Safari (langkah Bagikan + panah animasi), iPhone Chrome atau browser dalam aplikasi Instagram/Facebook/TikTok
  (arahan buka di Safari + Salin Link), Windows/Mac Chrome/Edge, dan Safari Mac (File → Add to Dock).

## Catatan
- Aplikasi harus dibuka lewat **https** (GitHub Pages sudah https). Dibuka langsung dari file (`file://`) tidak bisa diinstal.
- `netlify.toml` dan `_redirects` tidak dibuat karena hanya berlaku di Netlify. GitHub Pages tidak memakainya.
- Data aplikasi tetap di localStorage perangkat masing-masing.
- **Logo Chrome/Firefox masih ada di ikon?** Itu sisa pemasangan lama (pintasan). Hapus ikon lama dari layar utama, hapus data situs
  (Chrome: ketuk ikon gembok → Setelan situs → Hapus data), buka alamat aplikasi lagi, tunggu pop-up, lalu instal ulang.
