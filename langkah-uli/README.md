# Langkah Uli – prototipe web

Game coding untuk anak 5 tahun yang belum lancar membaca dan berhitung. Uli si penyu kurir mengantar paket; anak menyusun panah, menekan **Jalan!**, menonton, lalu memperbaiki. Konsep lengkap: [`../reports/Konsep game coding anak 5 tahun.md`](../reports/Konsep%20game%20coding%20anak%205%20tahun.md).

Buka `index.html` di peramban (satu file, tanpa internet). Suara memakai Web Speech API dengan suara Bahasa Indonesia bila tersedia di perangkat.

## Isi prototipe
- **19 level dalam 5 bab:** Pantai (sebab-akibat), Kampung (rumah bernomor 1–6, langkah dihitung keras), Pasar (ambil suku kata berurutan → kata bergambar: BOLA, BUKU, SAPI, KUDA), Sawah (debugging: ketuk panah yang salah untuk menggantinya), Dermaga (blok ulang).
- **Bab 5 Dermaga – blok "ulang":** pita program sengaja pendek (1–3 slot), jadi anak harus memakai dadu. Taruh panah, lalu ketuk tombol dadu (atau ketuk panah di pita) untuk mengulang 2–5 kali; suara menyebut "tiga kali". Tampilan bergerak dari konkret ke simbolik: titik dadu saja (5-1, 5-2), titik + angka (5-3), angka saja (5-4). Saat berjalan, Uli menghitung ulang dari satu untuk setiap blok. Petunjuk muncul setelah 2 kali gagal.
- **UI tanpa teks untuk anak:** semua instruksi lewat suara + tangan petunjuk; tombol speaker mengulang; panah berwarna; target sentuh ≥ 2 cm; petunjuk otomatis setelah 3 kali gagal (2 kali di Sawah).
- **Sesi berbasis rencana:** anak memilih 3 paket; sesi selesai setelah 3 paket atau batas waktu (level yang sedang berjalan boleh selesai, maks. +3 menit). Sisa waktu digambarkan sebagai matahari, bukan angka.
- **Batas main (bawaan, bisa diubah orang tua):** kuota 45 menit/hari (30–60), sesi 15 menit (10–20), jeda antar sesi sebanding lama main, minimal 10 menit (atau tetap 30 menit/1 jam/2 jam bila orang tua memilih), layar terkunci 1 jam sebelum jam tidur sampai 06.00, istirahat mata 20 detik di tengah sesi. Keluar lewat tombol rumah sebelum 3 menit tidak memicu jeda.
- **Cek cahaya:** bila browser punya `AmbientLightSensor`, game dijeda saat rata-rata 5 pembacaan < 50 lux dan lanjut setelah 3 pembacaan > 100 lux; 50–150 lux memberi tanda kuning. Tanpa sensor (kebanyakan browser), game menanyakan "Lampunya sudah nyala?" pada sore/malam (atau selalu, sesuai pengaturan).
- **Panel orang tua** (tombol ⚙, dibuka dengan soal perkalian): ringkasan hari ini, buka kunci, akhiri sesi, pengaturan, dan tips Family Link / Screen Time / Screen Distance.
- **Privasi:** semua data di `localStorage` perangkat. Tanpa akun, iklan, atau analitik.

## Batasan prototipe web
- Jeda antar sesi memakai jam perangkat; mundurnya jam dideteksi, tetapi memajukan jam belum bisa dicegah di web. Versi native memakai jam monotonik (lihat laporan).
- Sensor cahaya web masih di balik flag Chromium, jadi di praktik dipakai pertanyaan manual. Deteksi andal butuh aplikasi Android (`Sensor.TYPE_LIGHT`).

## Uji
`node uji-bab5.js` menguji level Dermaga. `node uji-alur.js` menjalankan alur lengkap dengan Playwright (pilih paket, salah lalu benar, ruangan gelap, sesi selesai dan terkunci, gerbang orang tua, level suku kata) dan menyimpan tangkapan layar ke folder temp.
