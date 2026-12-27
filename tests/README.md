# Uji regresi

Uji otomatis memakai Playwright (Chromium tanpa layar) terhadap `index.html`.

## Menjalankan

```bash
bash tests/run.sh          # semua uji UI, desktop + HP (±5 menit)
bash tests/run.sh --sim    # + simulasi ekonomi & sampah (±10 menit tambahan)
bash tests/run.sh hud chibi  # hanya uji tertentu
```

Prasyarat: Node 18+, paket `playwright` dengan Chromium (`npm i -g playwright && npx playwright install chromium`).
`build.sh` otomatis memasang `three@0.128.0` di `tests/node_modules` (dipakai sebagai pengganti CDN saat uji).

Setiap uji gagal kalau ada error JavaScript di halaman (`ERRS` tidak kosong) atau penanda lulusnya tidak muncul.
Log dan tangkapan layar tersimpan di `tests/.build/` (tidak ikut di-commit).

## Isi

| Berkas | Yang diuji |
|---|---|
| `ui/hud.js` | HUD utama, dok menu, panel di layar HP |
| `ui/dialog-popup.js` | dialog cerita/kejadian, pilihan, popup bangunan |
| `ui/chibi.js` | karakter chibi 3D dan potret |
| `ui/panel-kunci.js` | panel Kelola/Usaha/Bangun, chip, item terkunci |
| `ui/bangun-proyek.js` | penempatan bangunan, proyek pembangunan, pergantian hari |
| `ui/label-tips.js` | tips, label di peta 3D |
| `ui/profil-simpan.js` | akun pemain, prolog baru sampai akhir (pilihan dijawab otomatis), simpan & lanjutkan setelah muat ulang |
| `ui/pakan-rekrut-desa.js` | pakan grosir, rekrut internal/eksternal, musyawarah desa, kartu Prioritas |
| `ui/interaksi-sawah.js` | interaksi tokoh (sapa, pungut sampah, tabur pakan, ngobrol), panen sawah, rute pemancing tidak menembus bangunan |
| `ui/warisan-pengaturan.js` | proyek warisan, ekspor/impor simpanan, grafik rendah, musik |
| `ui/tokoh-kerja.js` | aksi tokoh tahan-E: perbaiki bangunan, keruk lumpur, ganti dinamo aerator, bantu tukang (maks 2×/hari), batal saat menjauh, ronda sore, tegur maling, maling lolos di akhir hari |
| `ui/tokoh-tahapB.js` | beli sepeda, naik/turun (tombol 🚲), lebih cepat dari jalan kaki, bel 🔔 menyapa banyak pemancing, antar pesanan sendiri (bonus 15%, penanda 📦, satu antaran sekaligus), antaran diserahkan ke kurir saat hari berganti, pandu lomba 🎤 (turun dari sepeda otomatis) |
| `ui/layani-hud.js` | HUD ringkas (agenda lipat, tombol ⋯ Lainnya, chip info +N), gelembung kebutuhan pemancing dilayani dengan E (umpan, senar kusut), kebutuhan kedaluwarsa memutus rantai, tugas harian "Layani pemancing", lempar kail tanpa batas, buku ikan + varian langka |
| `ui/arah-target.js` | target pekan tampil di catatan misi, tawaran arah usaha, pilih/ganti arah (biaya + reputasi), efek pengunjung dan biaya lomba, target berhasil memberi bonus, gagal 3× berturut-turut di Normal = diambil alih BUMDes |
| `ui/kapasitas-kolam.js` | kapasitas per kolam ikut upgrade beton/keramba, ikan tidak melebihi kapasitas bila kolam lain masih muat, aturan jenis per kolam memindah ikan, kolam berlumpur dikosongkan, urutan prioritas beli (galatama → kolam khusus → kolam campur), kartu kolam menampilkan isi / kapasitas |
| `ui/misi-utama.js` | permainan baru hanya membuka Kelola lalu tab lain terbuka bertahap (satu kartu gabungan + tanda Baru), save lama tetap terbuka semua, misi utama per arah usaha (kartu, hadiah, catatan HUD, tab Misi), kartu misi selesai + misi berikutnya, harga jual −15% dan pajak harian 0/10/22% per tingkat |
| `ui/permintaan-harian.js` | permintaan tokoh desa muncul jam 07.00 (kartu + catatan HUD), tidak dobel sehari, serahkan ikan dari catatan, progres otomatis (layani, mancing), bonus 5 hari berturut-turut, syarat air dinilai saat tutup, tab Misi, semua jenis permintaan bisa dibuat, hari pertama permainan baru tanpa permintaan |
| `ui/pagar-target.js` | pagar modern (Kolam Beton lv 3) tidak ada tiang di dalam cincin pagar kolam lain, dibangun ulang saat kolam digeser, tersembunyi di bawah lv 3; lampu kolam di jalur tetangga disembunyikan; target pendapatan pekan memakai median (bukan lonjakan), dikurangi hari tutup, target save lama dipangkas; jarak judul catatan |
| `ui/tujuan-ringkas.js` | catatan HUD maksimal 1 blok utama + permintaan hari ini + 2 baris ringkas (tantangan/target pekan/misi), tinggi catatan dibatasi, tanpa arah usaha blok utama = misi berikutnya, tugas harian tidak dobel dengan permintaan tokoh |
| `ui/investasi.js` | investasi besar di tab Usaha: beli pesaing (harga tepat, pesaing milik tidak menyerang & keluar dari peringkat, setoran cabang masuk), turnamen provinsi (×1,7 pengunjung 3 hari, jeda 14), dana desa (reputasi & gelar), terkunci sebelum hari 30/kas 50 jt |
| `ui/kontras-tema.js` | kartu permintaan tokoh, misi utama, dan investasi terbaca di mode gelap & terang: rasio kontras teks terhadap latarnya ≥ 4,5 |
| `ui/pakan-gudang.js` | kapasitas gudang pakan = 150 kg per kolam aktif (min 400) ×1,6 dengan gudang; paket yang melebihi sisa ruang tidak dikunci tetapi diisi sampai penuh dengan harga sebanding; saat penuh tombol terkunci "Gudang penuh" |
| `ui/kalender.js` | kalender desa: 1 pekan = 1 bulan (hari 1 = 1 Jul, hari 12 = 17 Agu), Mudik Lebaran pengunjung ×1,8 hanya di hari acaranya, Panen Raya pakan ×0,7, Musim Pemijahan bibit ×0,8, Puncak Kemarau memicu kemarau 7 hari + kartu bulan baru, Sedekah Bumi minta sumbangan ikan (hubungan desa +6), panel 12 bulan + chip acara |
| `ui/si-belang.js` | legenda Si Belang: mitos dari Pak Haji Oman di hari ke-14, 3 petunjuk, racik Umpan Belang, malam purnama (Kamis tgl 15 jam 19) — tidak muncul kalau air keruh, muncul kalau siap; 3 duel (menang = lolos & tenaga turun, tanpa tawaran jual/simpan); akhir lepas (hubungan desa +10, kembali 84 hari lagi +3 kg, pengunjung +10% 14 hari) atau pajang (pengunjung +12% permanen) |
| `ui/gotong-royong.js` | gotong royong: info di tab Upgrade, banjir → tawaran kerja bakti Pak Darsa (6 warga di hubungan 60), konsumsi dibayar, warga datang besok jam 08.00 dan mengeruk 3 kolam, hubungan +2; longsor → kolam tertimbun mulai digali ulang setengah jadi dengan bahan ½ harga; hubungan 30 → tak ada yang datang |
| `ui/bangunan-desa.js` | 8 bangunan desa: terkunci sebelum syarat, tombol Bangun → pilih kavling → proyek, model 3D tampil di 8 kavling berbeda tanpa bentrok, Lumbung memurahkan pakan 8%, Pos Siaga +3 relawan, Panggung memperkuat acara kalender, pemasukan harian (ikan asap, lapak, terapi, homestay) tercatat, tombol level 2 tampil |
| `ui/prolog.js` | Prolog wasiat: cabang langsung resign dan pikir dulu, dampaknya, panggilan Jang/Neng, laci meja Aki, dan Asep hari ke-6 |
| `ui/tujuh-hari.js` | prolog baru: 5 latar (kantor, telepon, kamar, bus, kolam) tampil; 5 pilihan (sifat, 3 pertanyaan bus, jawaban 7 hari) tercatat; sapaan Neng/Jang terganti tanpa placeholder tersisa; Rindu Kampung membuka halaman Buku Aki; Saran hati = jalur dengan skor tertinggi. Tujuh hari: kotak tugas di Kelola; tombol E muncul dan mengangkat eceng gondok di 3D; tidak ada pemancing hari 1–6; tugas hari 1–6 selesai (air naik, kuras 92%, bibit 50, saung dan warung berdiri, 3 titik antar ikan); syukuran membuka kolam; pilihan jalur menandai 💛 Penjaga Sungai; jalur sungai terpilih dengan ⭐⭐⭐ dan misi utama tahap 1; hari ke-8 target pekan aktif dan pemancing datang; Buku Aki 8 halaman; simpanan lama mendapat 6 halaman dan kartu Penjaga Sungai |
| `ui/hud-hp-layout.js` | HUD di HP tegak (411, 360 px) dan mendatar (746×340, 844×390, 667×320), di awal permainan dan hari ke-30: profil, sumber daya, kecepatan, jam, catatan misi, Tugas, peta mini, tombol samping, joystick, dok, dan Lempar kail tidak saling bertumpuk, tidak keluar layar, dan nilai sumber daya tidak terpotong |
| `ui/aset-blender.js` | aset dari Blender: data lele (2.258 verteks, 4.412 segitiga) dan saung (4.273 verteks, 6.806 segitiga) terbaca utuh dengan ukuran dan warna verteks yang benar, saung berdiri di tanah, rumpun padi 3 fase, pematang, dan rumput tepi terbaca utuh dengan tinggi wajar, 27 mesh bangunan (saung kolam, pondok warung/toko, rumah warga beserta dinding/atap berwarna, masjid, gapura, 8 bangunan desa level 1–2, gudang, bak pemijahan, mushola) terbaca utuh, berdiri di tanah, dengan tinggi wajar, dan benar-benar dipakai di scene, latar gunung (8.800 titik) ada di scene dengan puncak tertinggi di utara dan kaki di bawah tanah pulau, lele tertangkap memakai model baru sedangkan nila dan lele di kolam tetap model lama, shader goyang ekor terkompilasi dan lele tergambar |
| `ui/bibit-scroll.js` | beli bibit berulang di tab Ikan: posisi gulir dan tinggi panel tidak melompat, ringkasan bibit tumbuh per jenis ikan |
| `ui/mancing-panel.js` | panel menu tertutup otomatis saat mancing dimulai, tidak bisa terbuka selama mancing, dan bisa dibuka/ditutup lagi setelahnya |
| `sim/ekonomi.js` | (bot bermain aktif: melayani pemancing dan mengirim pesanan; mencetak hasil target pekan) | 30 hari otomatis per tingkat kesulitan (bot memakai SOP dan memilih opsi pertama di setiap kejadian); lulus bila Santai & Normal tidak kalah, semua tingkat untung, dan reputasi Santai tetap ≥ 1,5. Angka penghasilan per hari dicetak untuk penyetelan. |
| `sim/sampah.js` | ±19 hari dengan dan tanpa penjaga; lulus bila rata-rata tumpukan sampah di jam buka ≤ 1,5 saat ada penjaga dan tidak pernah melewati batas |
| `sim/panjang.js` | bot main panjang: 80 hari Normal + 60 hari Sulit dengan bencana tiap ±9 hari, jual ikan besar-besaran, beli ikan, pindah/ubah ukuran kolam, ganti jenis khusus kolam, gali kolam baru/ulang, pilih lalu ganti arah usaha, investasi besar. Tiap 3 jam diperiksa: angka NaN, reputasi di luar 0–5, kas di bawah −30 jt, ikan negatif, jumlah ikan per kolam ≠ stok, kolam tidak aktif masih berisi, kolam kelewat padat padahal ada ruang, target pendapatan > 2,6× rata-rata pekanan. Kalah karena bot kurang pintar hanya dicatat (permainan dilanjutkan) |

Simulasi memakai kejadian acak, jadi angkanya berbeda tiap kali jalan; kriteria lulusnya dibuat cukup longgar agar tidak gagal karena kebetulan.
| `ui/_view.js` | alat bantu tangkapan layar kamera bebas (bukan uji) |
| `ui/warga.js` | hati warga, sapaan, hadiah, peristiwa hati, pesanan antar ke rumah (`ui/lib.js` = alat bersama) |
| `ui/alam.js` | mancing di Kali Cikalong, Situ, muara, dan hulu (mode asli dan cepat), keranjang, lima petunjuk, enam riset, menangkap sepasang ikan dewa, merawat bak induk, pemijahan, adegan pelepasan |
| `ui/budidaya.js` | empat jenis unit budidaya, tebar/pakan/sortir/obat/panen, olahan, kontrak, kirim ke kota, UMKM, pinjaman, pameran, koperasi/PT/BUMDes, jalur kedua |
| `ui/manajemen.js` | lima kepala bagian, semua usulan rapat Senin, mogok, manajer umum, tawaran kota, empat akhir cerita |
| `ui/popup-kas-kosong.js` | setiap pop-up pilihan dibuka dengan kas Rp 0 dan harus bisa ditutup dengan klik sungguhan; utang ke Koh Ahan di pasar; notifikasi tidak menutupi tombol pop-up |
| `ui/biaya-layanan.js` | Biaya layanan mulai Babak 4: gratis sebelum itu, tingkat per pemancing, batas 40%, potongan kepala bagian, kartu dan keterangan di Keuangan |
| `ui/simpanan-contoh.js` | `contoh/simpanan-babak-6.json` terbaca dan semua fitur Babak 4–6 langsung bisa dicoba, lalu berjalan 8 hari |
| `ui/sungai-sawah.js` | Petak sawah melengkung dan bervariasi, tidak menimpa sungai; sungai menahan tokoh; menyeberang lewat batu loncatan; saluran irigasi diarungi; ikan sungai berenang |
| `ui/jembatan-gantung.js` | Tokoh berjalan pulang-pergi di atas jembatan gantung: kaki di gelagar, tidak tercebur, sampai di seberang |
| `ui/notif-acara.js` | Dialog, kartu, toast, dan naik level tampil satu per satu dengan jeda; ketukan tak sengaja tidak menutup dialog; biaya pekan pertama; tiap musyawarah punya dua pilihan gratis |
| `ui/acara-warga.js` | Keramaian warga 3D: sembilan adegan, kamera mendekat, tombol ikut bergabung, bubar pada jamnya, Papan Gotong Royong (`FOTO=1` menyimpan gambar) |
| `ui/simpanan-kades.js` | `contoh/simpanan-hampir-kepala-desa.json` (7 dari 8 syarat): ikut makan bersama, tawaran, pemilihan, sampai pelantikan |
| `ui/kades-30-hari.js` | 30 hari menjabat dari `contoh/simpanan-kepala-desa.json`: empat gaya memimpin (`GAYA=rajin`, `dana`, `malas`, `abai`) sampai penutupnya; `CEK=ui` memeriksa tab Balai Desa, adegan, dan bangunan hasil program |
| `ui/dana-warga.js` | Dana Warga dari `contoh/simpanan-setelah-menjabat.json`: rumus bagi hasil, setoran pekanan, tawaran kota, panel, bangun dan perluas program |
| `ui/pimpin-desa.js` | Memimpin desa: 8 syarat 125%, tawaran Pak Darsa dan tiga jawabannya, pemilihan, pelantikan, layar penutup |
| `ui/kerja-bakti.js` | Pilihan "ikut tenaga": tokoh mendatangi tiga titik dan mengerjakannya tanpa uang (`BAKTI=jalan\|irigasi\|sampah`) |

`build.sh` membuat varian `index.html` dengan kait debug (`window.__dbg`, `window.__G3`, dan `window.__BLD` untuk aset Blender dan latar gunung di `t23.html`) di `tests/.build/`; berkas asli tidak diubah.
