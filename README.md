# Kolam Pancing Desa Sukamaju

Game simulasi 3D: kelola kolam pemancingan di sebuah desa sampai jadi desa wisata yang ramai pemancing.

Buka `index.html` di peramban. Tampilan 3D memakai Three.js dari CDN, jadi butuh koneksi internet. Permainan tersimpan otomatis di peramban.

## Cerita
Kamu baru di-PHK dari pabrik di Bekasi dan pulang ke Desa Sukamaju. Pak Darsa, kepala desa, menawarkan kolam desa yang terbengkalai untuk disewa Rp 100.000/minggu. Cerita berjalan dalam 7 babak:

1. **Pulang Kampung**: mulai dengan 100 lele dan Rp 300.000.
2. **Kolam yang Hidup Lagi**: Bu Siti membuka warung, Kang Dedi jadi pelanggan tetap.
3. **Nama yang Mulai Dikenal**: Neng Rara mempromosikan kolam; Pak Bambang dari Desa Cibeber memasang diskon untuk merebut pemancing.
4. **Kemarau Panjang**: air cepat keruh selama 5 hari; Mang Ujang menawarkan diri jadi karyawan dan penjaga malam.
5. **Usaha Milik Desa**: kolam jadi unit BUMDes, lahan kolam kedua dibuka, setoran naik.
6. **Lomba Antar Desa**: tantangan dari Pak Bambang.
7. **Desa Wisata Sukamaju**: Pak Camat menetapkan Sukamaju sebagai desa wisata.

Kejadian acak yang realistis: maling ikan di malam hari (jika belum ada penjaga), harga pakan naik, hujan, akhir pekan ramai, dan setoran sewa ke kas desa setiap Senin.

## Cara main
- Pemancing datang tiap jam (06.00–18.00), bayar tiket, lalu mancing 3–5 jam.
- Kalau dapat ikan mereka senang dan **reputasi** naik; kolam kosong, air keruh, atau tiket kemahalan membuat mereka kecewa.
- Atur **harga tiket**, **tebar bibit** (butuh beberapa hari untuk besar), **beli pakan**, dan **kuras air**.
- Akhir pekan lebih ramai, hujan lebih sepi.

## Tingkat kesulitan
Dipilih saat memulai permainan baru.

| | Santai | Normal | Sulit |
|---|---|---|---|
| Harga pakan, bibit, kuras | 1× | 1,5× | 2× |
| Kenaikan reputasi | penuh | 85% | 70% |
| Reputasi turun tiap hari | tidak | sedikit | lebih cepat |
| Air cepat keruh | normal | +15% | +30% |
| Kejadian & maling | jarang | sering | sangat sering |
| Bisa kalah | tidak | ya | ya |
| Modal awal | Rp 300.000 | Rp 300.000 | Rp 200.000 |

Di Normal dan Sulit kamu **kalah** jika kas minus 3 hari berturut-turut (bangkrut) atau reputasi di bawah 0,5★ selama 3 hari (sewa dicabut desa).

## Tantangan
- **Tantangan berjangka**: tiap beberapa hari datang tawaran dengan batas waktu dan hadiah, misalnya target pemancing untuk kas desa, rombongan pengajian yang butuh stok ikan, penilaian kepuasan dari komunitas, air harus jernih saat Dinas Perikanan berkunjung, atau turnamen ikan besar. Kalau gagal, reputasi turun.
- **Kejadian dengan pilihan**: banjir, ikan sakit, protes bau dari warga, rombongan besar, tengkulak yang mau memborong ikan, YouTuber mancing, aerator rusak, pemancing curang pakai jaring, dan pinjaman darurat saat kas minus. Setiap pilihan ada untung-ruginya.
- **Ikan babon**: minigame menarik gurame 8 kg. Tahan tombol (atau Spasi) untuk menggulung dan jaga jarum di zona hijau. Saat ikan melawan, lepas dulu supaya senar tidak putus, tapi jangan sampai senar terlalu kendor.

## Misi & fitur yang terbuka
| Misi | Syarat | Membuka |
|---|---|---|
| Pemancing Pertama | 10 pemancing | Warung Bu Siti |
| Rajin Merawat | Kuras kolam 5× | Pompa Aerator |
| Strike! | 60 ikan tertangkap | Bibit Nila |
| Juragan Kecil | Pemasukan Rp 1 jt | Saung Bambu |
| Mulai Dikenal | Reputasi 2,5★ | Sewa Joran & Promosi |
| Ramai Pengunjung | 150 pemancing | Bibit Ikan Mas |
| Penakluk Nila | 80 nila tertangkap | Karyawan |
| Pengusaha Desa | Pemasukan Rp 5 jt | Kolam Kedua |
| Kolam Kembar | Bangun kolam kedua | Bibit Gurame & Parkir |
| Kolam Favorit | 4★ dan 600 pemancing | Lomba Mancing Antar Desa |
| Hari Paling Ramai | 80 pemancing sehari | Hadiah uang |
| Tuan Rumah Lomba | Lomba sukses | Hadiah uang |
| Bisa Diandalkan | Selesaikan 5 tantangan berjangka | Hadiah uang |
| Penakluk Babon | Taklukkan ikan babon | Hadiah uang |
| **Desa Wisata Pemancingan** | 1.500 pemancing & 4,8★ | Tamat |
