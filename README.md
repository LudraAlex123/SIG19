# SafeCheck: prototipe tampilan

Buka folder ini di VS Code, lalu klik kanan `index.html` > **Open with Live Server** (ekstensi Live Server), atau klik dua kali `index.html`.

- Halaman: index (login), daftar, cek-email, penjelasan, dashboard, kuesioner, hasil, riwayat, akun, pelajari, tips, admin
- `css/style.css`: semua gaya (HP dan desktop). `js/app.js`: navigasi, kuesioner, hasil demo
- Prototipe ini belum memakai server: skor dihitung di browser dan riwayat disimpan di localStorage. Di Laravel nanti, skoring dihitung di server.
- `DEMO` di `js/app.js`: ubah ke `true` untuk mengisi riwayat contoh saat belum ada skrining (berguna untuk presentasi).
- Halaman tambahan: `privasi` (draf kebijakan) dan `lupa-sandi`.
- Isi `PIKM_URL` di `js/app.js` dengan link website konsultasi PIK-M.
