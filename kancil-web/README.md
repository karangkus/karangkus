# Kancil Sang Petualang Cilik — versi web

Situs statis (HTML, CSS, JS) tanpa langkah build. Berisi Dunia 1–7 dan Dunia 10 (80 level). Dunia 8–9 belum ada.

## Deploy ke Vercel lewat GitHub
1. Di Vercel: **Add New → Project →** impor repo `karangkus/karangkus`.
2. **Root Directory:** `kancil-web`
3. **Framework Preset:** Other. Build Command dan Output Directory dikosongkan.
4. Deploy. Setiap push ke branch yang dipilih akan otomatis terdeploy ulang.

`vercel.json` membuat `sw.js` dan HTML tidak di-cache, supaya versi baru langsung sampai ke tablet.
Setiap kali isi game berubah, naikkan nama cache di `sw.js` (sekarang `kancil-petualang-v4-4`).

## Aturan kesehatan (revisi)
| Aturan | Nilai bawaan | Bisa diubah orang tua |
|---|---|---|
| Satu sesi | 15 menit; level yang sedang dimainkan boleh diselesaikan (paling lama +3 menit) | 10 / 15 / 20 menit |
| Berkemah juga setelah | 3 level | 3 / 5 / 10 level |
| Jeda mata | 20 detik di tengah sesi, waktu berhenti dihitung | — |
| Istirahat | sama dengan lama main, minimal 10 menit; tetap berlaku walau halaman dimuat ulang | dibuka lewat panel orang tua |
| Kuota harian | 45 menit | 30 / 45 / 60 menit |
| Jam tidur | 20.00, layar terkunci mulai 19.00 sampai 06.00 | 19.00–21.00 atau mati |
| Cahaya | tanya lampu sore/malam; pakai sensor cahaya bila browser punya | — |
| Gerbang orang tua | soal perkalian acak | — |
| Progres | dunia terbuka setelah kepingan peta dunia sebelumnya; Dunia 10 perlu izin orang tua | Tahap Lanjut: terkunci/dibuka |

Semua data tersimpan di perangkat (localStorage). Tidak ada server, akun, atau pelacakan.

## Uji
```
node cek-level.js levels.js        # semua level bisa diselesaikan dalam batas kartu
node uji-web.js "$(pwd)"           # alur kesehatan & kunci progres (Playwright)
```
