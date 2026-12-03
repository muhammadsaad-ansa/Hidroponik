# Panduan Melon Hidroponik

Website panduan budidaya melon hidroponik. Berisi 16 langkah, 16 video praktik, dan 4 rekaman webinar.

## Isi
- `docs/index.html` : halaman website
- `docs/videos/`    : 23 video (jangan ubah nama file)
- `server.js`, `package.json` : server kecil (Node.js) untuk menayangkan folder `docs`

## Menjalankan di komputer
```
npm install
npm start
```
Lalu buka http://localhost:3000

## Opsi 1: GitHub Pages (paling mudah, gratis)
1. Buat repositori baru di GitHub, lalu unggah seluruh isi folder ini.
2. Buka Settings > Pages.
3. Source: "Deploy from a branch". Branch: `main`, folder: `/docs`. Simpan.
4. Tunggu 1-2 menit. Link: https://NAMA-ANDA.github.io/NAMA-REPO/

## Opsi 2: Google AI Studio (Build mode)
1. Di menu + (Add files) pilih Import from GitHub, lalu pilih repositori ini.
2. Minta Gemini: "Jalankan proyek ini apa adanya dengan npm start. Jangan ubah isi docs/."
3. Klik Publish > Publish App.

## Catatan
- Batas GitHub: tiap file maksimal 100 MB (unggah lewat browser: 25 MB). File terbesar di sini sekitar 15 MB, jadi aman.
- Jika unggah lewat browser macet karena banyak file, unggah dalam 2-3 kali (folder videos dulu), atau pakai GitHub Desktop.
