# Portal Guru PWA v7 (Lengkap & Boleh Install)

Aplikasi web progresif (PWA) *mobile-first* untuk pengurusan fail guru dengan **19 menu** dalam 4 kategori (Kurikulum, HEM & Disiplin, Kokurikulum KKQ, dan Peribadi).

## Ciri Utama
- **Tanpa Borang Manual** — hanya muat naik **Gambar**, **PDF**, atau **Pautan Google Drive / Google Sheets / URL**.
- **Paparan Gambar Terus (`<img>`)** — gambar dikompres automatik dan dipaparkan terus dalam kad serta galeri Dashboard.
- **Pratonton Langsung Google Sheets** — pautan `docs.google.com/spreadsheets/...` dipaparkan sebagai pratonton *iframe* dengan lapisan boleh klik untuk membuka fail sebenar dalam tab baharu.
- **Unit HEM tanpa menu Kehadiran Murid** — fokus kepada `SSDM`, `SOP 1:3:7 & Ponteng`, `Vandalisme & UBK`, dan `Pengawas & Laporan`.
- **Auto-Sync Google Sheets** melalui `Code.gs` yang telah diselaraskan (2 tab sistem + 18 tab rekod).
- **Boleh Dipasang (Installable PWA)** — lengkap dengan `manifest.json`, `sw.js`, dan ikon PNG (`192x192`, `512x512`, `maskable`, `apple-touch-icon`).

## Kandungan Fail
- `index.html` — Aplikasi utama (Auth Gate, Dashboard, 19 Menu, Sistem Lampiran & GSheet Preview)
- `manifest.json` — Konfigurasi pemasangan PWA
- `sw.js` — Service Worker untuk cache & sokongan *offline*
- `icons/` — Ikon PNG rasmi untuk Android, Desktop & iOS
- `Code.gs` — Skrip Google Apps Script (Backend GSheet)

## Cara Pasang (Hosting HTTPS Wajib)
PWA hanya memaparkan butang **Install / Pasang** apabila dijalankan melalui **HTTPS** (atau `localhost`):
1. Muat naik semua fail dalam folder ini ke **GitHub Pages**, **Netlify**, **Vercel**, atau **Cloudflare Pages**.
2. Buka URL aplikasi di pelayar **Chrome / Edge** (Android/Desktop) atau **Safari** (iOS).
   - **Android / Desktop:** Tekan butang **Pasang Aplikasi** di dalam portal atau menu pelayar **Install App / Add to Home Screen**.
   - **iPhone / iPad (Safari):** Tekan ikon **Share** → **Add to Home Screen**.
