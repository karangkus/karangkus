# Besok Aku SD

Game latihan untuk anak 5–6 tahun yang akan masuk SD. Buka `index.html` di peramban; tidak perlu dipasang dan bisa dimainkan tanpa internet (hanya bentuk hurufnya yang jadi lebih polos).

| Latihan | Yang dilatih |
|---|---|
| Siapkan tas | Mendengar sampai selesai, lalu menjalankan 1–3 langkah |
| Tunggu tanda | Menahan diri; mulai tingkat 2 aturannya dibalik |
| Berani bicara | Menarik napas, meminta bantuan dan izin, mengucapkan kalimatnya sendiri |
| Bisa sendiri | Urutan makan bekal, ke toilet, dan memakai sepatu |

Tiap latihan ditutup dengan misi rumah tanpa layar. Bendera di halaman sekolah baru terpasang setelah misi rumahnya dilakukan. Setelah dua latihan, game mengajak berhenti.

Dasar rancangannya ada di `../reports/Game transisi TK ke SD.md`.

- `naskah.js`: semua kalimat. Untuk memakai suara sendiri, timpa berkas bernama sama di `suara/`.
- `gambar.js`: semua ilustrasi (SVG). `game.js`: alur game.
- `alat/buat-suara.py`: membuat ulang rekaman. Model suara `vits-piper-id_ID-news_tts-medium` datang dengan kartu model yang keliru, jadi **lisensinya belum jelas**. Periksa dulu, atau ganti dengan rekaman sendiri, sebelum game ini dijual.
- `node alat/uji.js [folder]`: bot memainkan semua latihan di lima ukuran layar (butuh Playwright).
- `node alat/satu-berkas.js hasil.html`: menggabungkan game dan suaranya jadi satu berkas.
