# Video Short: Ngutang Kopi

Animasi pendek vertikal (1080×1920) memakai tokoh dan bangunan dari game Kolam Pancing Desa Sukamaju. Dibuat dengan Remotion dan Three.js.

## Menjalankan

```bash
npm install
npm run dev      # pratinjau di peramban
npm run render   # hasil: out/ngutang-kopi.mp4
```

## Mengganti suara dengan rekaman sendiri

Suara dialog sekarang hanya suara sementara dari espeak-ng. Rekam tiap baris, simpan di `rekaman/` dengan nama sesuai id-nya (`a1`, `s1`, `a2`, `s2`, `a3`, `u1`, `a4`, `s3`; boleh wav, mp3, m4a, atau ogg), lalu:

```bash
npm run suara
```

Durasi adegan, subtitle, dan gerak mulut menyesuaikan sendiri. Baris yang belum direkam tetap memakai suara sementara, dan untuk itu `espeak-ng` harus terpasang.

## Berkas penting

| Berkas | Isi |
|---|---|
| `src/naskah.json` | Dialog, jeda, dan kartu waktu. Jalankan `npm run suara` setelah mengubahnya. |
| `src/desa/panggung.ts` | Latar, gerak tokoh, dan sudut kamera |
| `src/desa/tokoh.ts` | Pose, kedipan, mulut, dan garis tepi tokoh |
| `src/Teks.tsx` | Subtitle dan kartu waktu |
| `skrip/ambil-aset.mjs` | Mengambil tokoh dan model dari `../index.html` (`npm run aset`) |

Efek suara dan musik disintesis oleh `skrip/suara.mjs`. Huruf Baloo 2 berlisensi OFL.
