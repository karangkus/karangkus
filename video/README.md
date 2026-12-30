# Video Short: Ngutang Kopi

Animasi pendek vertikal (1080×1920) memakai tokoh dan bangunan dari game Kolam Pancing Desa Sukamaju. Dibuat dengan Remotion dan Three.js.

## Menjalankan

```bash
npm install
npm run dev      # pratinjau di peramban
npm run render   # hasil: out/ngutang-kopi.mp4
```

## Suara

Dialog dibuat dengan Gemini TTS dan disimpan di `rekaman/`. Suara dan watak tiap tokoh serta gaya tiap baris diatur di `src/naskah.json`. Untuk membuat ulang baris tertentu (kunci cukup di variabel lingkungan `GEMINI_API_KEY`, jangan ditulis di berkas):

```bash
npm run suara-ai -- a1 s3
```

```bash
npm run suara
```

`npm run suara` memadatkan jeda, menyamakan volume, dan menghitung gerak mulut serta waktu subtitle. Mau memakai rekaman sendiri? Ganti berkas `rekaman/<id>` (wav, mp3, m4a, atau ogg), lalu jalankan perintah kedua saja. Baris tanpa berkas memakai suara sementara `espeak-ng`.

## Berkas penting

| Berkas | Isi |
|---|---|
| `src/naskah.json` | Dialog, jeda, dan kartu waktu. Jalankan `npm run suara` setelah mengubahnya. |
| `src/desa/panggung.ts` | Latar, gerak tokoh, dan sudut kamera |
| `src/desa/tokoh.ts` | Pose, kedipan, mulut, dan garis tepi tokoh |
| `src/Teks.tsx` | Subtitle dan kartu waktu |
| `skrip/ambil-aset.mjs` | Mengambil tokoh dan model dari `../index.html` (`npm run aset`) |

Efek suara dan musik disintesis oleh `skrip/suara.mjs`. Huruf Baloo 2 berlisensi OFL.

## Episode seri "Aturan Aneh"

- **Dilarang Bilang "Lele"** (`DilarangLele`): naskah `src/naskah-ep1.json`, panggung `src/desa/kolam.ts`, komposisi `src/DilarangLele.tsx`.
- Suara sekarang dari Gemini: `npm run suara-ai -- ep1 [id ...]` (kuota gratis 10 permintaan per hari per model; model lain lewat `GEMINI_TTS_MODEL`), lalu `npm run suara -- ep1`.
- Cadangan tanpa kunci API: Supertonic 3 (model lokal, lisensi OpenRAIL-M): `python skrip/suara-lokal.py src/naskah-ep1.json <folder model> [folder Whisper]`, lalu `npm run suara -- ep1`.
- Kata yang salah dibaca bisa diberi ejaan khusus di `ucapan` (mis. `lélé`); subtitel tetap memakai `teks`.
- Render: `npx remotion render DilarangLele out/dilarang-lele.mp4`.

## Seri "Asep Belajar Tani"

- `TanamPadi`: "Kenapa Petani Menanam Padi Jalan Mundur?". Dialog di `src/naskah-tani1.json`, panggung sawah di `src/desa/sawah.ts`, susunan dan efek di `src/TanamPadi.tsx`.
- `src/Episode.tsx` adalah kerangka bersama (judul, subtitel, dialog, efek, musik) untuk episode baru.
- Suara: `node skrip/suara-ai.mjs tani1`, lalu `node skrip/suara.mjs tani1`.

## Musim 1

- `BonekaSawah` (ep 9), `IkanBerkumis` (ep 8), `KopiPahit` (ep 20): dialog di `src/naskah-ep<no>.json`, panggung di `src/desa/`.
- Pemandangan dipakai bersama: `latar-kolam.ts`, `latar-sawah.ts`, `latar-warung.ts`. Kamera, cipratan, dan papan ada di `alat-adegan.ts`.
- Suara: `GEMINI_TTS_MODEL` boleh diganti saat kuota satu model habis (`gemini-2.5-flash-preview-tts`, `gemini-3.8-flash-tts`, `gemini-3.8-flash-lite-tts`). Untuk model 3.8, emosi ditulis satu kata di `tanda`; lebih dari satu kata bisa ikut terbaca.
- Render siap unggah: `sh skrip/render.sh KopiPahit kopi-pahit` (hasil di `out/`).

### Alat tambahan

- `node skrip/efek.mjs` membuat efek yang tidak bergantung pada naskah (peluit, mesin motor, garasi, dangdut).
- `GABUNG=1 node skrip/suara-ai.mjs <episode>` merekam semua baris satu tokoh dalam satu permintaan lalu memotongnya di jeda, supaya hemat kuota harian.
- `python3 skrip/garis-waktu.py <episode>` menampilkan frame mulai dan selesai tiap potongan.
