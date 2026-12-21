# Kancil Sang Petualang Cilik – Prototipe Dunia 1–3

Prototipe web satu file (`index.html`, tanpa aset luar) berdasarkan konsep v4 (`konsep/Kancil Sang Petualang Cilik Konsep v4.docx`).

## Isi
- **Adegan pembuka:** peta sobek dan Kakatua membawa kabar. Ada juga adegan awal dan akhir untuk setiap dunia. Semua adegan bisa dilewati setelah sekali ditonton.
- **Peta Nusantara:** 10 titik dunia. Dunia 1–3 bisa dimainkan; Dunia 4–10 ditandai "segera hadir".
- **Layar dunia:** 10 batu loncatan. Tiga level berikutnya terpilih otomatis (Plan & Play).
- **Dunia 1, Hutan Ujung Kulon (L1–10):** Tap & Go 3×3. Panah dikenalkan bertahap: kanan, bawah, atas, lalu keempat arah.
- **Dunia 2, Sawah Jatiluwih (L11–20):** susun kartu (maksimal 4) ke pondok bernomor 1–9.
- **Dunia 3, Pasar Terapung (L21–30):** multi-tujuan dengan nampan. Suku kata TA-HU/MA-DU/LA-BU/SO-TO dan lampion 1-2-3 harus berurutan.
- **Buku Jelajah:** kartu teman yang dibacakan.
- **Kemah:** jeda istirahat.
- **Fitur dari Langkah Uli yang tetap ada:** kuota harian, sesi, jeda sebanding lama main, kunci jam tidur, jeda mata 20 detik, cek cahaya (sensor atau tanya lampu), dan gerbang orang tua.

## Menjalankan
Buka `index.html` di browser (Chrome/Edge/Safari). Suara memakai suara Bahasa Indonesia di perangkat bila tersedia.

## Uji
```bash
node uji-kancil.js      # alur penuh + aturan level
node mockup-shots.js    # ambil ulang gambar untuk mockup.html
```
`mockup.html` menampilkan tangkapan layar dari folder `mockup/`.
