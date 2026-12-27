# Kolam Pancing Desa Sukamaju

Game simulasi 3D: kelola kolam pemancingan di sebuah desa sampai jadi desa wisata yang ramai pemancing.

Buka `index.html` di peramban. Tampilan 3D memakai Three.js dari CDN, jadi butuh koneksi internet. Permainan tersimpan otomatis di peramban.

## Tampilan dalam game (HUD)
Dunia 3D memenuhi layar, dan semua kontrol melayang di atasnya seperti game mobile:
- **Bar atas:** kartu pemain (potret chibi, nama, level, bilah XP), lalu kas (dengan +Rp/−Rp yang naik turun), reputasi, pemancing, stok ikan, dan air kolam; jam, cuaca, dan kecepatan waktu di kanan.
- **Kiri:** kertas tempel **Catatan misi** (misi berikutnya, progres, hadiah, dan tantangan berjangka) serta kartu **Tugas harian** (sambut pemancing, lempar kail, jaga air).
- **Kanan:** **Peta Desa** mini (kolam, bangunan, pemancing, tokoh utama berbentuk bintang, arah kamera); ketuk peta untuk memindahkan kamera. Di bawahnya tombol bulat Kamera, Label, Suara, dan Menu.
- **Bawah:** deretan tombol bergambar (Kelola, Upgrade, Usaha, Keuangan, Misi, Cerita, Catatan) yang membuka **jendela** di tengah layar, lengkap dengan penasihat chibi yang memberi saran. Tombol besar **Lempar kail** ada di kanan bawah.
- **Kamera ikuti tokoh (bawaan):** kamera mengikuti tokoh utamamu. Gerakkan dia dengan joystick, WASD / tombol panah, atau ketuk tanah kosong untuk berjalan ke sana (tokoh memutari kolam, tidak tercebur). Ketuk Peta Desa untuk langsung pindah ke titik itu.
- **Kamera bebas:** tombol 🧍/🎥 di sisi kanan mengganti mode. Di mode bebas, joystick dan geseran layar menggeser kamera seperti biasa. Saat memilih kavling, jendela pindah ke samping supaya peta tetap terlihat.

## Peta desa
Seluruh permainan berlangsung di **satu pulau desa berbentuk elips** (sekitar 208 x 140 m) dengan alun-alun kolam di tengah dan lima dusun di sekelilingnya:
- **Alur datang:** jalan raya kabupaten di luar tepi selatan → gapura desa → kantong parkir (motor di kiri, mobil dan bus di kanan) → jalan utama lurus ke alun-alun.
- **Hirarki jalan:** jalan lingkar besar dan jalan utama lebar beraspal dengan marka dan pohon peneduh, lingkar alun-alun berpaving, jalan penghubung ke dusun lebih sempit dari batu. Program desa "jalan" memperhalus ketiganya.
- **Kolam khas tiap dusun:** Kolam Galatama dan pujasera (Barat), Kolam Wisata dan Kolam Sentuh (Timur), Kolam Pemula (Selatan), Kolam Malam berlampu (Tenggara).
- **Penanda:** tugu nama dusun berdiri di tiap simpang; tulisan di tanah hanya tampil saat menata.
- **Kavling** hanya terlihat saat memilih lokasi bangunan atau mengatur zona. Di luar itu kavling kosong tampil sebagai kebun warga. Bangunan menghadap jalan terdekat dan mendapat setapak pendek.
- **Lahan yang belum dibeli** tampak abu-abu bergaris dengan tulisan *Terkunci*.
- **Taman bunga** mengisi ruang di antara dua jalan lingkar.
- **Sungai Cikalong** berkelok di timur; jembatan gantung menuju Desa Cibeber di seberang.
  - Sungai berupa cekungan berdasar pasir. Kedua ujungnya terpotong pas di lengkung pulau dan jatuh sebagai air terjun.
  - Tokoh tidak bisa mengarungi sungai. Penyeberangannya dua deret **batu loncatan** (utara dekat sawah, timur dekat dermaga) dan **jembatan gantung** setelah dibangun. Kalau tujuan ada di seberang, tokoh otomatis lewat penyeberangan terdekat.
  - 34 ikan liar (mas, nila, mujair, patin, lele) berenang bergerombol dan sesekali melompat. Ada bongkahan batu berbuih dan rumput air di tepinya.
- **Peta Desa** (kanan atas) menampilkan seluruh peta: grid, batas zona, sungai, lahan terkunci, kolam, bangunan, pemancing, dan tokohmu.
- **Ketuk bangunan atau kolam** untuk memunculkan kartu info (level, lokasi, kondisi air) beserta tombol cepat: Upgrade, Perbaiki, Pindahkan, Kuras air, Keruk lumpur, ubah mode galatama, atau buka detail. Di desktop, arahkan kursor untuk melihat info singkat.
- Label nama di atas bangunan **mati secara bawaan** supaya layar bersih; nyalakan lewat tombol Label bila perlu.
- Tata letak menyesuaikan HP mendatar, HP tegak (jendela muncul dari bawah), tablet, dan desktop.
  - HP tegak: baris atas berisi profil + tombol kecepatan, lalu 5 sumber daya, lalu jam/cuaca. Kartu misi dan peta mini selalu mulai tepat di bawah baris atas (posisinya diukur langsung, tidak dipatok angka), jadi tidak tertimpa walau teks membesar karena setelan huruf HP. Dok menu sebesar isinya; di awal permainan dok dan Lempar kail berbagi satu baris.
  - HP mendatar: profil, sumber daya, dan kecepatan dalam satu baris, jam di baris kedua; kartu misi diringkas (satu baris tambahan) supaya tidak menyentuh joystick, dan dok menu bergeser ke kanan joystick. Di layar mendatar yang sempit (≤780 px) peran pemain dan bar XP disembunyikan agar angka sumber daya tidak terpotong.

## Menu utama & akun
Saat dibuka, permainan menampilkan layar judul bergambar. Pemain membuat **akun lokal** (nama, pilihan wajah, PIN 4 angka opsional) lalu masuk. Setelah masuk tersedia **▶ Lanjutkan** (menunjukkan hari dan kas simpanan terakhir), **Main baru**, dan **Ganti akun**. Tiap akun punya simpanan sendiri. Semua tersimpan di peramban (localStorage), tanpa server, jadi PIN hanya pengunci ringan antarpemain di perangkat yang sama. Simpanan lama dari versi sebelumnya otomatis dipindah ke akun pertama yang dibuat. Tombol **Menu** di kanan atas kembali ke layar judul kapan saja.

## Prolog "Pulang"
Permainan baru dibuka dengan prolog bergaya novel visual tentang pekerja kantor di Jakarta yang pulang ke Sukamaju setelah Aki Darma wafat.
- **Alur:** telepon Pak Darsa ("Aki menitipkan wasiat, bisa pulang segera?") → malam terbayang masa kecil bersama Aki → pagi pulang naik bus → makam dan peninggalan Aki → wasiat dibacakan di rumah panggung → keputusan resign → mulai mengurus kolam.
- Ilustrasi SVG beranimasi: kantor, ponsel bergetar, kamar kos pukul 04.10, kenangan, bus, gapura desa, makam, kolam, rumah panggung, surat Aki, dan teras malam.
- **Panggilan Jang/Neng** dipilih saat membuat akun dan bisa diganti di Pengaturan. Akun lama mengikuti wajahnya sampai diganti.
- **Pilihan pemain:**
  - Jawaban di telepon: hubungan desa +3, modal +Rp 150.000, atau dua halaman Buku Aki langsung terbuka.
  - Setelah wasiat: langsung resign (hubungan desa +5), atau pikir dulu tiga hari (sudah akrab dengan Asep, +1 hati). Keduanya berakhir dengan resign dan masuk ke Hari 1 yang sama.
  - Tiga pertanyaan di teras. Jawabannya menentukan tanda 💛 Saran hati di hari ke-7, tanpa mengunci apa pun.
- Di akhir prolog pemain memberi nama kolam dan memilih tingkat kesulitan. Prolog bisa dilewati, tanpa bonus pilihan.

## Tujuh Hari Pertama
Minggu pertama adalah babak membereskan kolam warisan. **Kolam masih tutup**, sehingga belum ada pemancing, target pekan, permintaan harian, kejadian acak, maling, pesanan, atau penurunan reputasi.
- Tugas harian tampil di atas tab Kelola, di catatan HUD, dan di chip jarak. Setiap pagi Pak Darsa, Bu Siti, atau Mang Ujang membuka hari dengan kartu tugas.
- Tugas utama yang belum selesai pindah ke hari berikutnya.
- **Tenaga** 100 per hari. Pekerjaan fisik menguranginya. Kalau habis, lanjutkan besok.
- Tugas fisik dikerjakan tokoh utama di dunia 3D: dekati objeknya, lalu tahan E. Tombol 🧍 Datangi mengantar tokoh ke objek terdekat.

| Hari | Tugas utama | Tambahan |
|---|---|---|
| 1 · Lautan Eceng Gondok | angkat 12 rumpun eceng gondok (air +3% per rumpun) | pungut 6 sampah, ngobrol dengan Pak Darsa |
| 2 · Pematang yang Jebol | tambal 2 pematang | perbaiki pintu air, temui Pak Haji Oman (pilihan dialog) |
| 3 · Gotong Royong | kerja bakti menguras kolam (air 92%, +15 lele sisa) | sediakan konsumsi, temukan joran bambu Aki |
| 4 · Ke Pasar Kecamatan | beli 50 bibit lele dan 10 kg pakan dari Koh Ahan (bisa menawar) | tebar bibit, kenalan dengan Koh Ahan |
| 5 · Warung Bu Siti | bangun ulang saung (gratis, bambu dari warga) | buka lagi warung Bu Siti, pasang papan nama kolam |
| 6 · Uji Mancing & Antar Ikan | pancing 3 ikan sendiri, antar ikan ke 3 rumah tetangga | ngobrol dengan Asep (gratis seumur hidup, atau membantu memungut sampah tiap pagi) |
| 7 · Syukuran | tetapkan harga tiket, syukuran pukul 08.00 (kolam resmi buka) | layani 10 pemancing pertama |

- **Malam hari ke-1:** adegan di rumah panggung Aki membuka **📖 Buku Catatan Aki**.
- **Malam hari ke-7:** penilaian bintang.
  - ⭐⭐⭐ "Seperti Aki dulu": semua tugas selesai dan minimal 5 warga disapa. Hadiah Rp 300 rb, 50 bibit nila, hubungan desa +5.
  - ⭐⭐ "Sudah bagus": semua tugas utama selesai. Hadiah Rp 150 rb dan 50 bibit nila.
  - ⭐ "Pelan-pelan saja": Rp 50 rb.

## Persimpangan jalur & Buku Catatan Aki
- Setelah penilaian, tiga tamu datang ke saung:
  - Neng Rara mengusulkan Desa Wisata.
  - Koh Ahan mengusulkan Juragan Ikan.
  - Bu Ratna (Dinas Perikanan) mengusulkan Penjaga Sungai dan bercerita soal ikan dewa Kali Cikalong.
- Pemain memilih arah usaha, dan pilihan pertama ini gratis. Kartu yang cocok dengan jawaban di bus diberi tanda 💛.
- Jalur baru **🏞️ Penjaga Sungai**:
  - air lebih awet jernih (penurunan −20%), bibit −10%, hasil penetasan +30%, pengunjung −5%;
  - misi utama 4 tahap: Sahabat Kali Cikalong → Pembenihan Rakyat → Konservasi Desa → Penjaga Sungai Cikalong.
- **Buku Catatan Aki** (tab Cerita) berisi 8 halaman yang terbuka sepanjang minggu pertama: merawat air, ikan dewa, ikan mas pertama cucu, resep pakan dedak, harga bibit dari tahun ke tahun, pemancing langganan, dan dua halaman yang ditulis pemain sendiri.
- **Simpanan lama** tidak mengulang prolog maupun tujuh hari. Enam halaman awal Buku Aki langsung terbuka, dan jalur Penjaga Sungai bisa dipilih di tab Usaha.

## Cerita
Kamu baru di-PHK dari pabrik di Bekasi, lalu mewarisi kolam tua Aki Darma di Desa Sukamaju. Pak Darsa, kepala desa, memintamu menghidupkannya lagi; tanahnya milik desa dengan sewa Rp 100.000/minggu. Cerita berjalan dalam 7 babak:

1. **Pulang Kampung**: mulai dengan 100 lele dan Rp 300.000.
2. **Kolam yang Hidup Lagi**: Bu Siti membuka warung, Kang Dedi jadi pelanggan tetap.
3. **Nama yang Mulai Dikenal**: Neng Rara mempromosikan kolam; Pak Bambang dari Desa Cibeber memasang diskon untuk merebut pemancing.
4. **Kemarau Panjang**: air cepat keruh selama 5 hari; Mang Ujang menawarkan diri jadi karyawan.
5. **Usaha Milik Desa**: kolam jadi unit BUMDes, lahan kolam kedua dibuka, setoran naik.
6. **Lomba Antar Desa**: tantangan dari Pak Bambang.
7. **Desa Wisata Sukamaju**: Pak Camat menetapkan Sukamaju sebagai desa wisata.

Setiap fitur baru diperkenalkan lewat adegan singkat (mujair, bawal, SOP, pemijahan, patin, galatama, mancing malam, gabus, gudang pakan, akuarium, panel surya, belida).

## Gaya diorama & desa yang ikut berkembang
- Desa sekarang berdiri di atas "pulau" diorama: pinggirnya memperlihatkan potongan lapisan tanah, latarnya krem lembut (berubah jingga saat fajar/senja dan gelap saat malam).
- Tepi pulau dipenuhi pohon kelapa, pisang, dan semak.
- **Awal permainan bergaya kampung:** Warung Bu Siti dan Toko Pancing berupa pondok bambu beratap ijuk, parkir masih lapangan tanah, jalan setapak diterangi lampion batu.
- **Tepi pulau** kini ditumbuhi rumpun bambu, pisang, mangga, dan kelapa bertekstur, menggantikan semak kotak-kotak.
- **Tokoh utama tidak bisa menembus bangunan.** Rumah warga, masjid, warung, toko, rumah makan, hotel, saung, dan bangunan lain jadi penghalang; tokoh akan menyusur dinding atau berhenti.
- **Makin maju, makin modern:** Toko Pancing level 3 ke atas berubah jadi bangunan tembok, parkir level 2 ke atas jadi aspal, lampion diganti lampu jalan setelah Lampu Malam dibeli.
- Setiap kolam punya dermaga bambu kecil lengkap dengan bangku plastik dan ember; pemancing duduk di bangku plastik warna-warni; kincir aerator memercikkan air.
- Pohon pisang memakai model 3D asli bertekstur foto ("Banana Tree" oleh eliteforcevn di Sketchfab, lisensi CC BY 4.0, diambil dari contoh xeogl), ditanam berumpun di tepi pulau, dekat warung, toko, saung, dan gerbang.
- Ikan memakai model 3D asli bertekstur ("Barramundi Fish" dari Khronos glTF-Sample-Models, Microsoft, lisensi CC0). Model yang sama diwarnai dan dibentuk ulang per jenis: lele dan gabus lebih panjang dan pipih, bawal dan gurame lebih tinggi, ikan mas oranye, patin keperakan. Ikan di kolam memakai versi ringan (900 segitiga) dengan ekor yang bergoyang saat berenang; ikan di mode mancing nyata dan akuarium memakai versi detail (lele dan patin berkumis).
- Malam lebih terang: enam lampu sorot hangat (kolam 1–3, jalan masuk, warung, parkir), lampion batu ikut menyala sebelum Lampu Malam dibeli (cahayanya lebih redup), dan cahaya bulan kebiruan supaya area jauh tetap terlihat.
- Versi uji untuk pemain lain: https://kolampancing.vercel.app (alamat lama kolam-pancing-sukamaju.vercel.app tetap jalan).
  Vercel hanya menyajikan pemuat kecil (`vercel/index.html`); game diambil dari CDN jsDelivr yang dikunci ke satu commit, dengan cadangan fastly.jsdelivr dan GitHub. Rilis: ganti `V` di `vercel/index.html` dengan commit terbaru, lalu deploy ulang file itu ke Vercel. Tanpa langkah ini pemain tetap mendapat versi sebelumnya.
  Vercel Web Analytics aktif: pemuat memasang `/_vercel/insights/script.js` setelah game tertulis ke halaman, jadi setiap game yang berhasil dimuat tercatat sebagai satu kunjungan (negara, perangkat, asal rujukan). Lihat di dashboard Vercel → Analytics. Browser otomatis (Playwright/headless) tidak ikut terhitung.
  Link per platform untuk tes pasar: https://kolampancing.vercel.app/threads dan https://kolampancing.vercel.app/ig (diatur di `vercel/vercel.json`, membuka game yang sama). Di Analytics, pilah dengan dimensi halaman/path; rincian UTM tidak tersedia di paket Hobby. Deploy `vercel/index.html` dan `vercel/vercel.json` bersama.

## Tempo waktu & Mode Belajar

- **1 hari game ≈ 2 menit** di kecepatan normal (1 jam game = 9 detik; hari biasa 06.00–18.00 ≈ 1,8 menit, sampai 23.00 dengan lampu ≈ 2,6 menit). Ada 5 pilihan kecepatan: jeda, **½× santai**, 1×, 2×, dan 4×.
- **Mode Belajar** dipilih saat membuat permainan baru dan aktif secara bawaan:
  - Selama 5 hari pertama, waktu berhenti tiap pagi dan muncul kartu tugas hari itu. Contoh hari 1: tebar bibit lele, beli pakan, lihat harga tiket. Tugas tercentang otomatis begitu dikerjakan.
  - Tombol yang harus ditekan diberi sorotan berdenyut.
  - Kecepatan 2× terbuka di hari ke-3, 4× di hari ke-5.
  - Kejadian acak dari warga baru datang mulai hari ke-7. Tantangan berjangka mulai hari ke-8, dan peringatan bencana paling cepat hari ke-12.
  - Mode Belajar bisa dilewati kapan saja.
- Tombol **📘 Panduan** di panel menu merangkum cara bermain: tujuan, ikan & bibit, air & pakan, harga, misi, mancing sendiri, dan kecepatan.

## Rencana Zona & kavling
- Lahan di seberang jalan (selatan kolam) dibagi menjadi 30 kavling berukuran 10 × 10 m dalam 3 baris: A (tepi jalan), B, dan C (belakang). Garis kavling terlihat di peta 3D dan minimap.
- Di awal permainan baru muncul layar **Rencana Zona**. Pilih kavling lalu tentukan zonanya: **Usaha** (untuk bangunan), **Hijau** (khusus pohon dan taman), atau **Kosong**. Ada tombol "Pakai rancangan bawaan". Rencana awal gratis, dan waktu berhenti selama layar ini terbuka.
- Bangunan usaha (warung, toko, resto, hotel, akuarium, taman bermain, kafe, aula, mushola, dll.) hanya bisa didirikan di kavling zona Usaha atau di lahan fasilitas di sekitar kolam. Zona kolam tetap di jalur tengah dan kolam tetap sejajar.
- Zona Hijau bisa ditanami **pohon peneduh** atau dijadikan **taman bunga dan bangku**. Setiap kavling hijau menambah pengunjung (sampai +20%) dan kepuasan. Hotel, rumah makan, kafe, dan taman bermain yang dekat taman mendapat bonus lokasi.
- Lima kavling masih ditempati rumah warga. Rumah ini bisa dibeli (ganti untung) supaya lahannya bisa kamu pakai. Masjid desa dan lahan panel surya tetap.
- Rencana bisa diubah kapan saja di Upgrade › Rencana zona, dengan biaya izin per kavling. Kavling yang sudah ada bangunannya tetap zona Usaha.
- Save lama otomatis mendapat rancangan bawaan.

## Area parkir & tarif parkir

Semua parkir dikumpulkan di **kiri bawah peta**, agak jauh dari gerbang utama. Pengunjung yang membawa kendaraan berjalan kaki lewat trotoar, lalu menyeberang lewat zebra cross di depan gerbang.

| Level | Isi |
|---|---|
| 1 | Lahan tanah dengan atap seng untuk motor dan satu baris mobil |
| 2 | Seluruh area diaspal, dua baris mobil, parkir motor memanjang, pos jaga berpalang |
| 3 | Jalur bus di sisi terjauh. Bus diparkir sejajar berderet, dan bus wisata datang membawa rombongan |

**Tarif parkir diatur sendiri** di Kelola → Harga. Tarif berlaku sekali bayar seharian. Patokannya Motor Rp 2.000, Mobil Rp 5.000, dan Bus Rp 20.000. Pemasukannya tercatat sebagai baris **Parkir** di Keuangan, dan papan tarif di pintu parkir ikut berubah.

- Sampai sekitar 1,2× patokan, pengunjung tidak keberatan.
- Lebih dari 1,5× patokan, banyak yang memilih parkir liar di pinggir jalan. Pemasukan hilang dan pengunjung kesal. Bus wisata bahkan bisa batal mampir.
- Parkir gratis sedikit menaikkan kepuasan pengunjung.
- Jumlah motor, mobil dan bus di parkiran mengikuti pengunjung yang sedang ada.

## Mode mancing nyata

Tantangan ikan babon dan tombol **Lempar kail** sekarang dimainkan dari sudut pandang pemancing yang duduk di tepi kolam. Joran, gulungan, pelampung dan senar terlihat di layar.

1. **Lempar.** Tahan tombol untuk mengayun, lalu lepas. Makin lama ditahan, makin jauh lemparannya. Arahkan joran dengan mouse (laptop), tombol geser kiri (HP), atau panah/A–D (keyboard) ke arah gelembung ikan. Makin dekat ke gelembung, makin cepat ikan datang.
2. **Tunggu.** Pelampung kadang cuma dicolek. Jangan disentak dulu, karena umpan bisa lepas. Sentak saat pelampung benar-benar tenggelam. Kalau telat, umpan sudah dimakan.
3. **Adu tarik.** Tahan untuk menggulung dan pantau meter tegangan senar. Merah artinya senar hampir putus. Kalau kendor terlalu lama, kail terlepas. Saat ikan lari ke satu sisi, arahkan joran ke sisi sebaliknya. Tenaga ikan habis lebih cepat dan senar lebih aman.
4. **Serok.** Begitu ikan muncul di permukaan, tekan SEROK saat lingkaran kuning berubah hijau. Kalau meleset, ikan lari lagi.

Ikan babon memberi 4 kesempatan lempar. Lemparan harian memberi 2. Joran dari toko yang lebih tinggi levelnya membuat senar lebih kuat. Tingkat kesulitan memengaruhi kekuatan tarikan ikan dan sempitnya waktu sentak. Ada efek suara gulungan, senar menegang, dan cipratan, plus getar di HP. Lewat tombol **⚡ Mode cepat** kamu bisa kembali ke minigame lama, dan pilihan itu diingat. Dari minigame lama, tombol **🎣 Coba mode mancing nyata** mengembalikannya.

## Panel Kelola di HP
- Saat panel terbuka di HP, panel hampir memenuhi layar; minimap, kartu misi dan joystick disembunyikan, dan petunjuk NPC bisa dilipat (ketuk untuk membuka).
- Ringkasan status di atas: air kolam, stok pakan (berapa hari lagi), ikan / kapasitas, dan pH, lengkap dengan bar berwarna.
- Sub-tab: **Kolam · Ikan · Air & Pakan · Harga · Promosi · Tantangan**. Kolam tampil sebagai kartu (mode harian/galatama, kapasitas, oksigen, amonia, suhu, tombol Aerasi, Kuras, ✏️ Atur, 📍 Lihat). Ikan tampil sebagai kartu 2 kolom dengan ikon syarat (⏱ hari besar, 💧 air minimal, 🌀 aerator, 🍚 pakan).
- Tombol dan huruf lebih besar (area sentuh minimal 44 px).
- Tokoh berjalan hanya muncul di mode kamera 🧍 Ikuti; di mode 🎥 Bebas tokoh dan penanda tujuannya disembunyikan.

## Tata letak kolam bebas
- Kolam utama tetap sebagai ikon desa. Kolam lain bisa dipindah, diubah bentuk (oval, bulat, persegi, memanjang, melintang) dan ukurannya (kecil, sedang, besar) lewat ✏️ Atur di kartu kolam atau popup kolam.
- Kolam baru juga diatur dulu sebelum digali. Ketuk peta untuk memilih letak, atau geser dengan tombol panah (2 m per langkah). Pratinjau hijau berarti bisa, merah berarti menabrak kolam, bangunan, saung, menara, atau di luar lahan milikmu.
- Ukuran menentukan kapasitas (persegi +10%). Kolam besar lebih mahal digali. Kavling bangunan yang tertutup kolam tidak bisa dipakai.

## Tantangan baru
- **Kualitas air per kolam.** Setiap kolam punya oksigen (O₂), amonia (NH₃) dan suhu. Oksigen anjlok di malam hari, saat panas, saat kolam padat, dan saat plankton blooming. Di bawah 2,5 mg/L ikan megap-megap dan mati. Amonia menumpuk dari pakan dan memperlambat pertumbuhan. Atasi dengan Aerasi darurat (kincir 8 jam), Kuras per kolam, aerator, bioflok, dan filter. Penjaga menyalakan kincir darurat otomatis.
- **Papan pesanan.** Rumah makan, hotel, katering, dan tengkulak memesan sekian kg ikan tertentu dengan tenggat 2–5 hari. Terima atau tolak; pesanan yang telat kena denda 25% dan reputasi turun.
- **Pesaing aktif.** Tiga kolam pesaing sekecamatan sesekali melancarkan perang harga, lomba tandingan, atau promosi besar. Kamu bisa membalas (ikut turunkan harga, gelar lomba, promosi) atau membiarkannya. Setiap akhir pekan ada peringkat: juara 1 dapat hadiah BUMDes, juru kunci kehilangan reputasi.
- **Turnamen bertingkat.** Kecamatan → Kabupaten → Provinsi → Nasional. Butuh reputasi, fasilitas (galatama, hotel, akuarium), dan biaya daftar. Skor tim dari reputasi, ikan babon terberat, stok ikan tier 3, mutu air, serta fasilitas & tim.
- **Tamu dengan permintaan & ulasan.** Pak Camat, pemancing kota yang mencari ikan tertentu, kritikus wisata, dan rombongan kantor datang dengan syarat masing-masing. Setiap hari pemancing memberi ulasan bintang; rata-ratanya memengaruhi jumlah pengunjung, dan ulasan buruk bisa viral.
- **Shift & mogok karyawan.** Atur shift Penuh, Pagi, atau Sore. Shift ringan membuat karyawan tidak cepat lelah, tapi ia hanya bekerja di jam shift-nya. Semangat di bawah 25% dua hari berturut-turut memicu mogok.
- **Keramaian warga.** Hasil keputusanmu terlihat di dunia 3D: warga mencangkul, mengangkut karung, atau memaku bersamamu di titik kerja bakti, lalu ada makan bersama. Musyawarah, kelas karang taruna, dapur umum PKK, bakar ikan, panggung hiburan, menguras kolam, membangun saung, dan 17 Agustus juga punya adegan sendiri. Kamera mendekat otomatis, dan kamu bisa ikut bergabung (tahan E, hubungan desa +1, sekali per acara). Semua kontribusi tercatat di Papan Gotong Royong dekat gerbang.
- **Memimpin desa.** Mulai Babak 6, tab Misi menampilkan 8 syarat yang masing-masing 125% dari target biasa: ekonomi desa 200, 10 warga bekerja di usahamu, 20 kegiatan warga, hubungan desa 100%, semua warga utama 10 hati, 5 proyek warisan, sungai 100%, dan 15.000 pemancing. Syarat yang sudah tercapai tidak hilang. Setelah lengkap, Pak Darsa menawarkan jabatannya (maju, minta waktu, atau menolak tanpa hukuman), lalu ada pemilihan melawan kotak kosong dan pelantikan. Ekonomi desa = 100 + rata-rata 14 hari uang yang jatuh ke warga (`EK_LOK`, `EK_JAJAN`) dibanding `EK_DASAR` Rp 12 juta per hari dikali tingkat biaya kesulitan (Normal: Rp 18 juta).
- **30 hari menjabat.** Sehari setelah pelantikan, seorang kepala bagian memegang kolam (tanpa gaji manajer selama masa jabatan) dan tab Usaha › Balai Desa terbuka. Kas desa Rp 36 juta × tingkat biaya, terpisah dari kas kolam. Tiap pekan pilih satu dari tiga usulan (8 program): dana penuh, atau swadaya dengan 45% biaya dan hasil 60–100% tergantung berapa hari kamu datang membantu. Ada juga pekan mendengar tanpa biaya. Hasil program berdiri permanen di dunia 3D. Satu persoalan muncul tiap pekan (hari 4, 11, 18, 25). Empat nilai (sarana, kesehatan & sekolah, ekonomi, kepercayaan) menentukan penutup hari ke-30: *Desa yang Berdiri Sendiri* (rata-rata ≥70, terendah ≥58), *Desa yang Sedang Tumbuh* (≥57), atau *Pelajaran Pertama*. Simpanan contoh: `contoh/simpanan-kepala-desa.json`.
- **Dana Warga.** Sejak menjabat, untung mingguan kolam dibagi dengan warga (tanpa menghitung hadiah dan belanja bangunan). Di Normal: Rp 15 jt pertama bebas, 50% dari untung sampai Rp 52,5 jt, dan 70% di atasnya; Santai 0,6 kali. Pekan sepi tidak dipungut. Dananya dikunci selama 30 hari menjabat, lalu di Usaha › Balai Desa dipakai membangun program yang belum sempat atau memperluas yang sudah ada (8 program × 2 tahap, 7 hari per tahap). Kas kolam boleh dititipkan. Tawaran kerja dari kota untuk kepala desa turun jadi Rp 12 jt dan mengecil setiap kali diterima. Simulasi bot dari `contoh/simpanan-kepala-desa.json`: kas sesudah 30 hari sekitar Rp 300 jt (sebelumnya sekitar Rp 500 jt). Coba langsung dari `contoh/simpanan-setelah-menjabat.json`.
- **Musyawarah desa.** Sekitar seminggu sekali Pak Kades (Pak Darsa), Pak Lurah Hendra dari kelurahan hulu sungai, atau Pak Camat mengajakmu berdiskusi soal pembangunan desa: jalan desa, irigasi sawah, bank sampah & sungai bersih, pelatihan karang taruna, UMKM olahan ikan PKK, festival panen kecamatan, dan paket desa wisata. Tiap topik punya dua pilihan gratis (tenaga, waktu, ikan, atau tempat; efek sedang), urunan penuh dengan uang (efek besar), atau belum bisa ikut (hubungan desa −2, dibahas lagi bulan depan). **Tenaga** berarti kerja bakti sungguhan: datangi 3 penanda kuning dalam 3 hari dan tekan E. **Waktu** membuat pengunjung −15% selama 1–3 hari karena kamu membantu di desa. Lomba 17 Agustus, Sedekah Bumi, kerja bakti setelah bencana, dan protes warga juga punya pilihan tanpa uang. Efeknya permanen: pengunjung naik, harga pakan & bahan racikan turun, air kolam lebih bersih tiap hari, kandidat warga lebih terampil, atau bagi hasil harian. Ringkasannya ada di Usaha › Pembangunan desa.
- **Program desa terlihat di peta.** Jalan desa berubah jadi jalan berbatu (gotong royong) atau cor beton bersambungan (urunan penuh); irigasi mendapat papan swadaya atau saluran berlapis beton; sungai bersih memunculkan tong sampah pilah di gerbang, lalu jaring pelampung sampah dan papan Bank Sampah di sungai; pelatihan karang taruna memasang spanduk melintang jalan; UMKM PKK membuka lapak olahan ikan di tepi jalan; festival memasang umbul-umbul warna-warni; desa wisata memasang papan penunjuk lalu papan besar "Desa Wisata Sukamaju".
- **Hubungan dengan desa (0–100) kini berpengaruh.** Naik lewat musyawarah, karyawan warga desa, dan reputasi ≥3★; turun kalau menolak musyawarah. Hubungan ≥65 memotong sewa lahan 10% (≥80: 25%), ≥75 membuat kandidat warga skill +1. Di bawah 30 sewa naik 25% dan Pak Kades menegur; di bawah 25 warga enggan melamar kerja.
- **Karyawan makin terampil.** Setiap hari kerja menambah pengalaman (shift ringan 60%). Skill naik satu bintang setelah 12 × skill hari kerja, sampai ★5; progresnya tampil di daftar karyawan.
- **Pakan otomatis grosir.** Saat stok di bawah batas SOP, Mang Ujang tetap meracik dulu bila bahan cukup; kalau tidak, ia membeli paket terbesar yang muat di gudang dan terjangkau (sisakan kas Rp 300 rb), sehingga ikut menikmati diskon grosir.
- **Kartu Prioritas hari ini** di kiri layar menampilkan 3 hal paling mendesak: oksigen atau amonia kolam, air keruh, pakan menipis, pH asam, stok ikan tipis, bangunan rusak, karyawan mogok/kelelahan, pesanan jatuh tempo, tantangan hampir habis, atau kas kurang untuk setoran desa besok. Ketuk untuk langsung membuka panel yang tepat. Di HP hanya prioritas teratas yang ditampilkan.
- **Tokohmu bisa berinteraksi.** Saat tokoh (mode kamera Ikuti) mendekati sesuatu, muncul tombol aksi (atau tekan **E**):
  - ♻️ **Pungut sampah**: setiap pagi muncul sampah di sekitar kolam dan jalan. Sampah menurunkan kepuasan pemancing; yang tersisa semalaman menurunkan reputasi. Paling banyak 8 tumpukan; program desa sungai bersih mengurangi sampah baru (tong pilah −40%, bank sampah −65% dan ikut memungut 2 per malam). Penjaga memungut sampah sedikit demi sedikit di jam kerja dan hampir semuanya tiap malam, jadi kolam yang punya penjaga tidak kehilangan reputasi karena sampah; tanpa penjaga kamu perlu memungut sendiri. Memungut sendiri memberi XP dan hubungan desa.
  - 👋 **Sapa pemancing** yang sedang duduk: kepuasannya naik.
  - 🌾 **Tabur pakan** di tepi kolam (2 kg, sekali per kolam per hari): pemancing di kolam itu lebih sering strike sampai sore.
  - 💬 **Ngobrol dengan Pak Darsa** (berdiri di seberang gerbang): kabar musyawarah, hubungan desa, dan saran; ngobrol pertama tiap hari menambah hubungan desa. **Ngobrol dengan Bu Siti** di warung: gorengan untuk karyawan (semangat +3) dan tips.
  - 🌾 **Cek sawah**: lihat fase padi, dan saat menjadi mitra, usir burung untuk menambah hasil panen.
- **Pemancing tidak menembus bangunan.** Rute jalan pemancing dari parkir dan gerbang ke kolam otomatis memutari bangunan (rumah, warung, toko, saung, dll.).
- **Sawah desa hidup.** Padi tumbuh mengikuti musim 24 hari: olah tanah → bibit muda → anakan hijau → bunting → menguning → panen. Di Usaha › Sawah desa kamu bisa **gabung kemitraan sawah warga**: tiap panen dapat dedak gratis ke gudang racik (atau dijual bila belum punya gudang) dan uang bagi hasil. Hasil panen naik lewat irigasi desa, air kurasan kolam yang dialirkan ke sawah (pupuk, maks 3×), jaga sawah oleh tokohmu (maks 3×), sensor & drone panel surya, dan **mina padi** (tebar lele & nila di sawah saat bibit muda: panen +10% dan ada hasil ikan).
- **Rekrutmen warga desa atau luar desa.** Setiap hari ada kandidat baru untuk tiap jabatan. 🏡 Warga desa: biaya rekrut murah, gaji lebih rendah, semangat awal tinggi, hubungan desa naik, skill ★1–3 (naik lewat pelatihan karang taruna). 🧳 Luar desa: lewat agen, skill ★3–5, biaya rekrut dan gaji lebih mahal. Skill mengubah kinerja karyawan: ★1 85%, ★2 100%, ★5 145%.
- **Beli pakan grosir.** Kelola › Air & Pakan menawarkan paket 10, 50 (hemat 5%), 100 (hemat 10%), dan 250 kg (hemat 15%), lengkap dengan perkiraan stok cukup berapa hari. Kapasitas simpan 400 kg, atau 800 kg dengan gudang.
- **Mode Skenario** (menu utama): Lilitan Utang, Kemarau Panjang, Desa Wisata, Juara Provinsi, dan Bisnis Kilat. Setiap skenario punya tujuan dan batas hari; makin cepat selesai, makin banyak bintang (1–3). Simpanan skenario terpisah dari permainan utama.

## Cara main
- Pemancing datang tiap jam (06.00–18.00, atau sampai 23.00 kalau buka malam), bayar tiket, lalu mancing 3–5 jam.
- Kalau dapat ikan mereka senang dan **reputasi** naik; kolam kosong, air keruh, pH asam, atau tiket kemahalan membuat mereka kecewa.
- Atur harga tiket, tebar bibit, beli pakan, kuras air, dan tabur kapur dolomit di tab **Kelola**.
- Tombol **Mulai ulang** di pojok kanan atas menghapus semua kemajuan (setelah konfirmasi) dan kembali ke pilihan tingkat kesulitan.
- Hari pertama permainan jatuh pada Senin, 6 Juli. Kalender dipakai untuk libur sekolah, Lomba 17 Agustus, dan lelang bulanan.

### Tab
| Tab | Isi |
|---|---|
| Kelola | Peringatan dini, harga tiket, perawatan (kuras, pakan, dolomit), Ikut Mancing, tebar bibit, promosi, diskon & lomba |
| Upgrade | Kavling (pilih lokasi), tata letak & pindah bangunan, proyek pembangunan, kolam & lahan, usaha bertingkat, wisata & fasilitas lanjutan, fasilitas, dekorasi, proteksi bencana |
| Usaha | Karyawan (rekrut, istirahat, bonus, pecat), mode kolam harian/galatama, buka malam, pemijahan, gudang racik pakan, dapur & lelang, Akuarium Hall of Fame, SOP karyawan, kartu member, kalender desa |
| Keuangan | Laba-rugi per kategori, grafik laba harian, riwayat mingguan, target pendapatan & anggaran pembangunan |
| Misi | Tantangan berjangka dan misi pencapaian |
| Cerita | Babak, tokoh, dan kisah sejauh ini |
| Catatan | Statistik dan log harian |

## Tingkat kesulitan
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

## 9 jenis ikan dalam 3 tier
| Tier | Ikan | Air minimal | Aerator | Besar | Peran |
|---|---|---|---|---|---|
| 1 | Lele | 15% | – | 2 hari | Tahan air keruh, galak di malam hari |
| 1 | Mujair | 25% | – | 2 hari | Beranak sendiri, membuat strike lebih cepat |
| 1 | Bawal | 30% | – | 2 hari | Makan 1,5× pakan, memangsa bibit kecil |
| 2 | Nila | 40% | perlu | 3 hari | Favorit keluarga |
| 2 | Ikan Mas | 50% | perlu | 4 hari | Butuh air jernih |
| 2 | Patin | 30% | – | 4 hari | Tarikan kuat, sering memutus senar murah, favorit galatama |
| 3 | Gurame | 60% | perlu | 5 hari | Lambat besar, butuh air sangat jernih |
| 3 | Gabus | 35% | – | 5 hari | Predator, menarik pembeli alat casting pro |
| 3 | Belida (legendaris) | 65% | ganda | 7 hari | Hanya tangkap & lepas, daya tarik sangat besar |

- Kalau air di bawah batas atau aerator kurang, ikan itu mati sedikit demi sedikit dan bibitnya tumbuh setengah kecepatan.
- **Polikultur**: setiap jenis tambahan yang punya minimal 20 ekor menambah pengunjung 5%. Hati-hati, gabus dan bawal memangsa bibit jenis lain.
- Patin, gabus, dan belida bisa memutus senar pemancing. Alat dari Toko Pancing level tinggi dan sewa joran mengurangi senar putus.

## Stok ikan per kolam & jenis khusus
- Setiap kolam punya stok ikannya sendiri. Kartu kolam di Kelola › Kolam menampilkan isi kolam (misalnya "Nila 135 · Ikan Mas 37") dan jumlahnya dibanding kapasitas.
- Tombol "Jenis ikan" di kartu kolam mengatur jenis yang boleh ada di kolam itu: "Campur semua" (bawaan) atau satu/beberapa jenis tertentu, misalnya kolam kedua khusus ikan mas. Ikan yang tidak diizinkan langsung dipindah ke kolam lain yang cocok.
- Bibit, restock, dan pesanan ikan dewasa hanya masuk ke kolam yang mengizinkan jenisnya, disebar sesuai ruang kosong. Kalau belum ada kolam untuk jenis itu, bibit masuk ke kolam campur dan muncul peringatan.
- Urutan prioritas ikan yang dibeli: (1) kolam galatama yang memuat jenis itu, (2) kolam khusus jenis itu, (3) baru semua kolam campur. Tingkat berikutnya baru diisi kalau tingkat sebelumnya penuh.
- Pemancing menangkap ikan dari kolam tempat mereka duduk. Kolam khusus ikan mas berarti pemancing di kolam itu mendapat ikan mas.
- Ikan 3D di tiap kolam mengikuti isi kolam tersebut.
- Kapasitas tiap kolam ikut naik dengan upgrade Kolam Beton dan Dermaga/Keramba (kartu kolam menampilkan "isi / kapasitas" yang sebenarnya). Ikan baru mengisi ruang kosong dulu, dan kolam yang kelebihan otomatis memindah kelebihannya ke kolam lain yang mengizinkan jenisnya dan masih muat. Kolam yang ditutup atau berlumpur dikosongkan ke kolam lain.
- Kalau tidak ada kolam lain yang bisa menampung (misalnya semua kolam lain khusus jenis berbeda), kartu kolam menampilkan "⚠ padat" dan muncul peringatan saat mengatur jenis ikan.

## Restock komposisi
- Di Usaha › SOP karyawan, pilihan "Restock bibit otomatis" kini punya opsi **Komposisi campuran**. Atur porsi tiap jenis dengan slider (misalnya Nila 50%, Ikan Mas 30%, Gurame 20%).
- Saat isi kolam di bawah 60%, penjaga menebar jenis yang paling jauh di bawah targetnya, asalkan masih ada ruang di kolam yang mengizinkan jenis itu. Panel menampilkan jenis yang akan ditebar berikutnya dan porsi saat ini.
- Pilihan satu jenis seperti sebelumnya tetap tersedia.

## Kolam harian dan galatama
Setiap kolam bisa diatur di tab Usaha (terbuka lewat misi Kolam Favorit).
- **Harian**: ikan yang dipancing dibawa pulang.
- **Galatama**: tiket 3×, ikan dilepas lagi sehingga stok tidak berkurang. Setiap malam 65% uang pendaftaran dibagikan sebagai jackpot untuk ikan terberat. Ada papan GALATAMA di tepi kolam.

## Ikut Mancing dan Akuarium Balai Desa
- Tiga kali sehari kamu bisa melempar kail sendiri dan memainkan minigame tarik ulur. Ikan yang menyambar mengikuti isi kolam; peluang **ikan babon** 8%, naik 15% dengan Umpan Spesial.
- Level Toko Pancing memperlebar zona hijau minigame.
- Setelah berhasil, pilih: pajang di **Akuarium Balai Desa** (Hall of Fame 10 rekor, setiap rekor menambah pengunjung 2%), simpan untuk **Lelang Ikan Raksasa** (ikan di atas 7 kg, lelang setiap 30 hari), jual ke rumah makan, atau lepas lagi. Belida hanya boleh difoto lalu dilepas.

## Usaha lanjutan
- **Bak Pemijahan**: pasangkan dua induk dewasa. Dalam 3–4 hari lahir bibit sebanyak 3 kali paket bibit, gratis. Peluang 25% jadi **Bibit Super** yang tumbuh 25% lebih cepat. Kalau kolam penuh, sisanya dijual ke pembudidaya.
- **Gudang Racik Pakan**: beli dedak, daun singkong, dan maggot dari warga. Racik 10 kg pakan jauh lebih murah dari pelet toko, atau buat **Umpan Spesial** yang dijual di toko (strike +20%) dan menaikkan peluang babon.
- **Pasok rumah makan dari kolam**: pendapatan rumah makan +40% (tamu umum +30%) tapi stok ikan berkurang. Kontrak **katering hajatan** datang sebagai kejadian.
- **Karyawan dan SOP**: atur batas pakan, batas kuras, restock bibit otomatis (satu jenis atau komposisi campuran), tabur dolomit otomatis, dan patroli malam Mang Ujang (mencegah maling dan pemancing curang).
- **Kartu member**: 30% pemancing jadi member (bayar 90%, lebih puas), pengunjung +10%, reputasi turun lebih pelan. Kang Dedi kadang membawa rombongan member.
- **Panel Surya (PLTS)**: tagihan listrik aerator, lampu, bioflok, dan hotel turun 60%.
- **Kolam Bioflok**: air keruh 40% lebih lambat, pH lebih stabil, dan pupuk organik dijual ke petani setiap hari.
- **Lampu Taman**: buka malam sampai 23.00. Lele, patin, dan gabus lebih galak menyambar, dan maling enggan datang.

## Cuaca mikro dan pH
- **Kemarau**: air cepat keruh, tapi ikan lebih sering menyambar.
- **Hujan**: pH turun 0,25 per hari, badai 0,5. Di bawah 6,5 ikan malas makan dan pengunjung berkurang; di bawah 6,0 ikan mati dan reputasi turun. Tabur **kapur dolomit** (+0,6) atau kuras air.

## Promosi & diskon
Diatur di tab **Kelola**. Diskon membuat tiket lebih murah dan pengunjung lebih banyak, tapi pemasukan per orang turun.

| Pilihan | Cara kerja |
|---|---|
| Happy hour 11.00–14.00 | Diskon 10/20/30/50% di jam sepi siang |
| Diskon hari kerja | Diskon Senin–Jumat |
| Diskon pelajar & anak | ±20% pengunjung (40% saat libur sekolah) dapat diskon; keluarga lebih sering datang |
| Paket mancing + makan | Butuh Rumah Makan. Makan 20% lebih murah, yang makan 3× lebih banyak, pengunjung +5% |
| Promosi medsos | 2 hari Rp 150 rb, 5 hari Rp 330 rb, 7 hari Rp 420 rb. Pengunjung +60% (lebih dengan Studio Konten) |

## Transaksi & nego harga
Di tab **Usaha → Transaksi ikan**, pilih jenis dan jumlah ikan, lalu:
- **Nego beli**: pesan ikan siap pancing (dewasa) dari Koh Ahan. Harga awalnya mahal.
- **Nego jual**: tawarkan stok ke pengepul, sekali sehari.

Pembeli lain juga bisa datang sendiri di siang hari: Bu Haji Enok untuk syukuran, Chef Rudi dari rumah makan kota, dan Koh Ahan untuk lapak pasar.

Cara nego:
- Setiap lawan punya **batas harga rahasia** dan **kesabaran** (titik ●).
- Kamu bisa langsung deal di tawarannya, atau mengajukan harga sendiri.
- Tawaran yang terlalu jauh membuat kesabarannya cepat habis, lalu ia pergi.
- Deal yang lebih untung dari harga pasar dihitung untuk misi **Jago Nego**.

SOP karyawan punya opsi **pesan ikan siap pancing otomatis** saat stok di bawah 30%. Harganya pasar +60% dan tanpa nego.

## Tantangan: keracunan & jatah preman
**Kolam keracunan** terjadi tiba-tiba, tanpa peringatan, mulai hari ke-9.
- Penyebabnya bisa limbah pestisida dari sawah, amonia karena kolam kotor, atau sabotase.
- Ikan di 1–2 kolam mati mengambang dan airnya berubah kehijauan.
- Pemancing di kolam itu minta uang tiket kembali.
- Pilihanmu:
  - **Kuras & netralisir**: sisa ikan selamat.
  - **Kuras + lapor polisi & uji lab**: bisa dapat ganti rugi kalau pelakunya ketahuan atau penyebabnya limbah.
  - **Biarkan**: besoknya ada ikan mati lagi dan reputasi turun.
- Kolam yang kotor lebih rawan. Filter Air mengurangi kematian ikan.

**Jatah preman**: Bang Jago datang saat kolam mulai ramai dan minta "uang keamanan" sebesar sekitar 35% pemasukan harian rata-rata.

| Pilihan | Akibat |
|---|---|
| Bayar | Ia datang lagi tiap minggu dan jatahnya naik 15% |
| Tolak | Bisa dibalas: bangunan dirusak, pemancing dipalak (pengunjung −30% selama 3 hari), atau ikan dijala |
| Lapor polisi & Babinsa | Kalau berhasil, aman 25 hari. Kalau gagal, balasannya lebih keras |
| Rekrut jadi juru parkir | Butuh Lapangan Parkir. Digaji harian, tidak minta jatah lagi, dan ikut mencegah maling |

## Pelanggan dan kejadian khusus
Kolektor joran, YouTuber mancing, rombongan member, kontrak katering, gosip dan **perang harga** dari Pak Bambang, tawaran bibit murah dari **pasar gelap** tengah malam (bisa membawa penyakit), tengkulak, pemancing curang, protes warga, dan lainnya. Setiap pilihan ada untung-ruginya.

**Kalender festival**: libur sekolah (akhir Juni–awal Juli, akhir Desember) menambah pengunjung 30%. Dua hari sebelum 17 Agustus panitia meminta kolammu jadi tuan rumah Lomba Mancing 17-an.

## Menu Upgrade
- **Tambah kolam sampai 10** dan **4 petak tanah** (masing-masing muat 2 kolam).
- **Toko Pancing (4 level)**: joran bambu sampai joran pro. Alat lebih bagus berarti lebih sering strike dan lebih jarang senar putus.
- **Rumah Makan (3 level)**, **Lapangan Parkir (3 level)**, **Hotel (3 level)**.
- **Dermaga Apung & Keramba (4 level, Rp 4–90 jt)**: tempat mancing ×2 / ×4 / ×6,5 / ×10 dan kapasitas ikan sampai ×3,2. Dengan 10 kolam bisa menampung **1.000 pemancing sekaligus**. Kerumunan pemancing tampil di dermaga apung 3D. Terbuka dari misi Kolam Kembar.
- Fasilitas: warung, aerator, aerator ganda, saung, sewa joran, karyawan, lampu taman, bak pemijahan, bioflok, gudang racik pakan, akuarium balai desa, panel surya.
- **Dekorasi**: gapura bambu (pengunjung +4%), pohon peneduh (pemancing lebih betah), jembatan kayu (+4 tempat mancing), dan papan nama kustom di gerbang.
- **Proteksi bencana**: tanggul, talud, pos damkar, asuransi.

### Wisata & fasilitas lanjutan
Investasi besar untuk akhir permainan, masing-masing dengan biaya harian.

| Upgrade | Level & harga | Efek | Terbuka dari misi |
|---|---|---|---|
| Mushola & Toilet | 2 level, Rp 1,5–4 jt | Kepuasan naik, reputasi turun lebih pelan | Ramai Pengunjung |
| Filter Air | 3 level, Rp 2–12 jt | Air lebih cepat jernih, pH stabil | Pengusaha Desa |
| Kolam Beton | 3 level, Rp 3–18 jt | Kapasitas semua kolam +15/30/50% | Kolam Kembar |
| Taman Bermain Anak | 3 level, Rp 2,5–15 jt | Pengunjung keluarga +6% per level, tiket wahana | Kolam Favorit |
| Kafe & Oleh-oleh | 3 level, Rp 2–14 jt | Pemancing belanja sebelum pulang | Kolam Favorit |
| Studio Konten | 2 level, Rp 5–15 jt | Pengunjung +8% per level, promosi lebih ampuh | Hari Paling Ramai |
| Armada Antar-Jemput | 2 level, Rp 8–25 jt | Pengunjung +10% per level, lebih banyak di hari kerja | Juragan Kolam |
| Aula Serbaguna | 3 level, Rp 10–60 jt | Disewa untuk hajatan, ramai di akhir pekan | Resort Pemancingan |
| Menara Pandang | Rp 50 jt | Ikon desa: pengunjung +10%, reputasi naik tiap hari | Kerajaan Pancing |

## Level pengelola (XP)
- XP didapat dari setiap pemancing (+1), pemasukan harian (+1 per Rp 100 rb, maks 80), proyek selesai, transaksi ikan (+15 kalau untung), tantangan (+50), dan misi (+60).
- Naik level (maks 30) memberi bonus kas Rp 50 rb × level, muncul sebagai pop-up di atas layar.
- Level membuka **upgrade tingkat lanjut** (misalnya Toko Pancing Lv 2 di level 4, Hotel Lv 3 di level 11, Dermaga Lv 4 di level 15), **dekorasi** (papan nama 2, pohon 3, gapura 4, jembatan 6), dan **slot karyawan** (2 + level/2).
- **Keahlian**: Lv 5 bahan bangunan −5%, Lv 8 karyawan +2, Lv 10 pengunjung +5%, Lv 15 bahan −10%, Lv 20 pengunjung +10%, Lv 25 gaji −10%.
- Rincian level, XP, dan apa yang terbuka berikutnya ada di tab Misi. Simpanan lama otomatis dihitung level-nya dari jumlah pemancing dan misi yang sudah selesai.

## Manajemen bisnis & konstruksi
### Laporan keuangan (tab Keuangan)
- Setiap pemasukan dicatat per kategori (tiket, toko, makan, hotel, wisata, jual ikan, hadiah, lain-lain), begitu juga pengeluaran (operasional & gaji, listrik, bibit, pakan, perawatan, pembangunan, promosi, setoran desa, jackpot, kerugian).
- Grafik batang **laba harian** 28 hari terakhir (hijau untung, merah rugi) dengan tabel rinci, plus riwayat **laba-rugi mingguan** 12 minggu.
- **Target pendapatan mingguan**: tercapai → reputasi +0,05. **Anggaran pembangunan mingguan**: pembelian bangunan yang melewati anggaran ditolak.

### Karyawan (tab Usaha)
| Peran | Gaji/hari | Efek |
|---|---|---|
| Penjaga kolam | Rp 60 rb | Menjalankan SOP otomatis, air lebih lambat keruh |
| Koki | Rp 80 rb | Pendapatan rumah makan ×0,6–1,1 (kurang koki = rugi) |
| Satpam | Rp 70 rb | Mengurangi maling, ngecrek, balasan preman, dan sabotase racun |
| Tukang | Rp 90 rb | Mempercepat proyek, biaya perbaikan −20% |
- Rekrut butuh biaya 3× gaji. Tiap karyawan punya **kelelahan** dan **semangat**: lelah ≥80 kerja setengah, ≥95 jatuh sakit; semangat <15 membuat karyawan resign.
- Aksi: **istirahat** sehari, **bonus** (3× gaji, semangat +20), **pecat**. Sesekali karyawan minta **naik gaji** (setujui 15%, tawar 7%, atau tolak).

### Proyek pembangunan
- Bangunan, upgrade, dan kolam seharga Rp 500 rb ke atas dikerjakan sebagai **proyek** 1–12 hari, tampil sebagai perancah/galian di peta 3D.
- Hujan memperlambat proyek setengah, badai menghentikannya. **Tukang** menambah hari-kerja ke proyek teratas.
- **Lembur** (25% biaya proyek) menyelesaikan proyek besok pagi. **Harga bahan bangunan** berubah tiap minggu (80–135%).

### Mode bangun bebas (kavling)
- Ada 22 **kavling**: 12 lokasi bawaan dan 10 lokasi baru di belakang kolam, seberang jalan, dan ujung kampung. Bangunan besar (rumah makan, hotel, kafe, wahana, aula, akuarium) hanya muat di kavling besar.
- Saat membangun pertama kali, pilih kavling lewat panel atau klik **penanda kuning** di peta 3D. Kamera otomatis menampilkan seluruh desa.
- **Lokasi memengaruhi pendapatan** (×0,80–×1,25 dibanding lokasi bawaan): warung/toko/kafe laris di tepi kolam, toko dan akuarium dekat gerbang, rumah makan dekat kolam & parkir, hotel butuh pemandangan kolam tapi tidak bising dekat wahana/aula/parkir, wahana dekat tempat makan, aula dekat parkir & katering.
- Bangunan yang sudah berdiri bisa **dipindahkan** (proyek ±15% dari total investasi, min Rp 300 rb). Selama proyek pindah, bangunan lama tetap buka.

### Setoran ke kas desa
Sebelum BUMDes, setoran Rp 100 rb per minggu. Setelah kolam jadi unit usaha BUMDes, setorannya Rp 200 rb **ditambah bagi hasil 10% dari pemasukan minggu itu**, supaya kas tidak menumpuk tanpa batas.

## Bencana dengan peringatan dini
Mulai hari ke-10, 1–2 hari sebelum bencana muncul tanda-tandanya: awan hitam di hulu (banjir), langit gelap dan angin berputar (badai), panas ekstrem (kebakaran), atau tebing retak (longsor). Sekitar 80% peringatan benar-benar terjadi. Selama ada peringatan, tombol **Panen darurat** di tab Kelola menjual 70% ikan ke tengkulak dengan harga 80%.

| Bencana | Tanpa proteksi | Proteksi |
|---|---|---|
| Banjir bandang | Semua ikan dan bibit hanyut, kolam penuh lumpur, pakan basah, warung/toko/parkir/gudang **rusak berat** (renovasi 40%) | Tanggul: ikan hilang paling banyak 30% |
| Tanah longsor | 1–3 kolam tertimbun lumpur tebal, saung rusak berat | Talud: paling banyak 1 kolam rusak ringan |
| Kebakaran | 1–2 bangunan **turun 1 level** dan tidak aktif sampai diperbaiki, gudang pakan hilang. Lebih sering saat kemarau | Pos damkar: 70% bangunan hanya rusak ringan |
| Hujan badai | 45% ikan mati, aerator dan 1–2 atap rusak | Tanggul: hanya 15% ikan mati |

Asuransi BUMDes mengganti 50% kerugian. Warga dan kas desa juga menyumbang setiap kali bencana.

## Misi & fitur yang terbuka
| Misi | Syarat | Membuka |
|---|---|---|
| Pemancing Pertama | 10 pemancing | Warung Bu Siti |
| Rajin Merawat | Kuras kolam 5× | Pompa Aerator |
| Strike! | 120 ikan tertangkap | Bibit Nila & Mujair |
| Juragan Kecil | Pemasukan Rp 2 jt | Saung Bambu, Toko Pancing & Dekorasi |
| Mulai Dikenal | Reputasi 2,5★ | Sewa Joran, Promosi, Bibit Bawal & Kartu Member |
| Ramai Pengunjung | 400 pemancing | Bibit Ikan Mas & Rumah Makan |
| Penakluk Nila | 200 nila tertangkap | Karyawan & Sistem SOP |
| Pengusaha Desa | Pemasukan Rp 12 jt | Tambah Kolam, Bak Pemijahan & Bioflok |
| Kolam Kembar | Punya 2 kolam | Bibit Gurame, Lapangan Parkir, Petak Tanah, Dermaga Apung & Kolam Beton |
| Kolam Favorit | 4★ dan 2.000 pemancing | Lomba Mancing, Galatama & Hotel |
| Hari Paling Ramai | 80 pemancing sehari | Lampu Taman |
| Tuan Rumah Lomba | Lomba sukses | Hadiah uang & Bibit Gabus |
| Bisa Diandalkan | 5 tantangan berjangka | Hadiah uang & Gudang Racik Pakan |
| Penakluk Babon | Taklukkan ikan babon | Hadiah uang & Akuarium Balai Desa |
| Juragan Kolam | 5 kolam aktif | Rp 1 jt & Panel Surya |
| Bangkit dari Bencana | Pulihkan semua kolam dan 200 ikan setelah bencana | Rp 500 rb |
| Resort Pemancingan | Rumah Makan dan Hotel level maksimal | Rp 2 jt, Belida & Aerator Ganda |
| Kerajaan Pancing | 10 kolam aktif | Rp 3 jt |
| Jago Nego | 5 transaksi lebih untung dari harga pasar | Rp 300 rb |
| Lautan Pemancing | 1.000 pemancing dalam sehari | Rp 5 jt |
| **Desa Wisata Pemancingan** | 12.000 pemancing, 4,8★, 5 kolam aktif, Resort Pemancingan, dan sampai hari ke-120 | Tamat |

Bibit **Patin** terbuka saat reputasi mencapai 3,0★.

Syarat misi akhir berupa daftar yang terlihat di tab Misi, lengkap dengan centang tiap syarat. Fitur baru nanti bisa menambah syarat ke daftar ini. Target lama main sampai tamat sekitar 3,5–5 jam di kecepatan 1× (120 hari), lebih singkat bila sering memakai 2×/4×.

## Visual
- Pencahayaan "golden hour" yang hangat (Hemisphere 0xfff5e4/0x8d7b68, matahari 0xffe6a7, bayangan PCFSoft, material matte Lambert).
- Pagar bambu organik dan kawanan ikan memakai **InstancedMesh** (tinggi dan kemiringan bambu acak, ikan berbadan kerucut dengan warna per jenis dan ekor yang bergoyang).
- Kincir aerator dengan riak air yang melebar, joran yang melengkung saat strike, lampu taman yang menyala di malam hari.
- Rasa *tycoon*: saldo kas berjalan halus dengan penanda +Rp/−Rp, koin pendapatan melayang dari gerbang, toko, rumah makan, hotel, dan wahana, serta konfeti dan pantulan bangunan saat proyek selesai.
- Efek miniatur *tilt-shift* (blur tipis di tepi atas dan bawah layar, mati di ponsel), ikon pada kartu KPI dan tombol kecepatan, dan notifikasi berikon yang warnanya sesuai jenis kejadian.
- Efek suara ringan dari WebAudio (koin, klik, bangunan selesai, naik level, bencana). Bisa dimatikan lewat tombol 🔊 di atas layar 3D.
- Bangunan berdetail: dinding plester atau papan kayu, atap genteng bersusun dengan mustaka di puncak, atap seng bergelombang, jendela berkusen dan bertirai (menyala hangat saat malam), pintu berpanel dengan anak tangga, alas batu, lis atas, dan tiang sudut. Rumah warga punya teras bertiang dan pot bunga di depan, serta dapur, tong air, dan jemuran di belakang.
- Objek non-rumah juga lebih realistis: mobil berkaca, berlampu depan/belakang, bemper, plat nomor, spion dan pelek; motor bersetang dan lampu; bus wisata dan armada minibus dengan jendela berjajar, kaca depan, pintu dan lis warna. Parkiran beraspal dengan trotoar, stopper kuning dan papan P. Panel surya bersel dengan rangka aluminium dan inverter. Saung beratap ijuk dua lapis dengan lantai papan, tikar dan tangga. Tangki bioflok bertekstur terpal dengan bibir, sabuk dan buih. Menara pandang dengan palang silang dan tangga. Taman bermain berpagar dengan rantai ayunan, tangga perosotan, bangku dan kanopi komidi putar bergaris. Filter air dengan dudukan beton, pipa dan manometer. Tiang lampu dengan dudukan dan kap.
- Karakter bergaya chibi 3D (kepala besar, mata bulat, pakaian khas): 23 tokoh, termasuk 6 pilihan wajah pemain, dirender langsung dengan Three.js menjadi potret untuk dialog, prolog, nego, daftar tokoh, dan pilihan akun. Pemancing di dunia 3D ikut bergaya chibi, dan tokoh utama (sesuai wajah akun, berlabel ★ nama) berjalan santai di depan kolam.
- **Potret tokoh 2 gaya**: semua 24 tokoh (termasuk Pak Lurah Hendra dari musyawarah lintas wilayah) punya potret ilustrasi (default) dan versi pixel art. Gaya dipilih di layar judul ("Gaya tokoh: Ilustrasi / Pixel") atau di menu ⚙️ Atur, dan tersimpan di peramban.
- **Gambar bangunan sebelum → sesudah**: kartu Upgrade menampilkan ilustrasi tampilan awal dan tampilan maksimal (Rumah Makan, Hotel, Dermaga, Kolam Beton), kartu yang sedang aktif diberi bingkai. Warung, Saung, Pohon peneduh, Beli petak, dan zona hijau di Rencana Zona juga diberi gambar, begitu pula info bangunan saat diketuk di peta 3D.
- **Pohon dari lembar model**: pohon rindang, mangga (berbuah), beringin (akar gantung), kelapa, dan rumpun bambu kini model 3D dengan batang dan dahan asli, sedangkan daunnya gumpalan bertekstur yang diambil dari gambar lembar model. Bayangan mengikuti bentuk daun, semua pohon sejenis digambar sekaligus (instancing) sehingga tetap ringan. Pohon pisang tetap memakai model 3D sebelumnya.
- **Sawah realistis**: petak-petak berair yang melengkung mengikuti bentuk pulau (lebar bervariasi, sudut membulat, pematang berkelok) dengan pematang, rumpun padi dalam berbagai tahap (baru tanam, hijau, mulai tua, menguning), saluran irigasi primer yang mengalir dari sungai (dangkal, tokoh terbenam sebetis saat melewatinya) dan saluran tersier ke tengah sawah berbingkai batu, pintu air dengan roda pemutar, jembatan papan, pancuran bambu ke tiap petak, dua saung sawah beratap ijuk, orang-orangan sawah bercaping dengan kaleng yang bergoyang, kelapa di pematang, rumpun bambu di tepi saluran, dan dua beringin besar di ujung sawah.
- **Aset dari Blender** (skrip `tools/blender/`, dijalankan headless: `blender -b -P tools/blender/saung.py -- out.glb pratinjau.png`, tambahkan `DUMP=data.json` di depan perintah untuk data ringkas game; `DUMPDIR=folder blender -b -P tools/blender/padi.py -- pratinjau.png`; `blender -b -P tools/blender/gunung.py -- gunung.json pratinjau.png`):
  - **Saung sawah** kini model Blender: tiang bambu beruas di atas umpak batu, lantai palupuh, dinding bilik setengah tinggi, sandaran, tangga bambu, atap alang-alang 5 lapis dengan bubungan ijuk berikat, kendi dan caping (6.806 segitiga, satu geometri dipakai bersama oleh kedua saung).
  - **Lele yang tertangkap** (tampilan mancing nyata) kini model Blender berbentuk lele sungguhan: kepala lebar pipih, 8 sungut, sirip punggung dan dubur panjang, ekor bulat, kulit licin tanpa sisik (4.412 segitiga). Ekornya tetap bergoyang lewat shader yang sama. Ikan di kolam dan 8 jenis lain masih memakai model ikan lama.
  - **Sawah** (`padi.py`): rumpun padi punya 3 model. Model daun dipakai untuk bibit dan anakan, dengan warna fase dari warna instance. Model bunting punya malai muda tegak, dan model panen punya malai emas merunduk. Tiap model hanya menggambar rumpun yang sedang di fasenya, jadi ±6.700 rumpun tetap ringan. Daunnya disinari dari dua sisi supaya tidak menghitam dari belakang. Pematang kini membulat dengan puncak berumput dan sisi berlumpur, dan tepinya ditumbuhi rumpun rumput kecil.
  - **Latar gunung** (`gunung.py`): pegunungan melingkar di sekeliling pulau. Di utara, di belakang sawah, ada gunung api kembar (puncak ±155 m, alur erosi, batas vegetasi bergerigi, kawah). Di kejauhan ada punggungan kebiruan, dan di kakinya perbukitan hutan. Kaki gunung tenggelam dalam kabut lembah yang warnanya mengikuti langit (pagi, siang, senja, malam), jadi pulau diorama tetap terlihat melayang di depan pemandangan. Disimpan sebagai grid polar (tinggi 16-bit + warna 8-bit, ±59 KB). Pohon yang dulu melayang di luar pulau dan punggungan lama yang disembunyikan sudah dibuang.
  - **Saung kolam (3 buah)** (`saung_kolam.py`): saung lesehan beratap limasan alang-alang dengan mustaka ijuk, tiang kayu di atas umpak batu, lantai papan, tikar pandan, meja pendek berisi teko, gelas, dan gorengan, bantal duduk, pagar bambu rendah di tiga sisi (depan terbuka ke kolam), lampu gantung, dan undakan kayu. Versi modern (setelah Kolam Beton maksimal) tetap gazebo panel surya.
  - **Warung Bu Siti dan Toko Pancing versi bambu** (`pondok.py`, `VARIAN=warung|toko`): pondok panggung rendah dengan tiang bambu beruas, dinding bilik, jendela kecil, etalase bilah bambu, toples kerupuk, rak botol warna-warni, renceng jajanan tergantung, dan atap limasan alang-alang berbubungan ijuk. Papan nama dipindah ke depan emperan supaya tidak tertutup atap.
  - **Rumah warga** (`rumah.py`): rumah plester di atas pondasi batu kali, lis keramik, pilaster sudut, jendela kayu berkisi dengan roster, pintu panel, teras bertegel dengan dua tiang dan emperan genteng, bale bambu, pot bunga, meteran listrik, atap limasan genteng berbubungan, dan di belakang ada emperan seng, tong air, jemuran, serta tiang antena TV. Dinding dan atapnya diekspor sebagai grup terpisah berwarna netral, sehingga tiap rumah tetap punya warna cat dan genteng sendiri.
  - **Masjid** (`masjid.py`): atap tajug tumpang dua bergenteng hijau dengan lubang angin, mustaka kubah kecil dan bulan sabit, jendela dan pintu lengkung berbingkai hijau, mihrab menonjol, serambi bertiang dengan lantai tegel, bedug dan kentongan, menara segi delapan berbalkon, dan tempat wudu.
  - **Gapura masuk** (`gerbang.py`): dua tugu bata merah (pola bata per petak dengan nat) di atas umpak batu, topi genteng dan kemuncak emas, lampu dinding, janur melengkung, dan pot bunga. Papan nama gerbang tetap bertekstur dan teksnya masih bisa diganti.
  - **8 bangunan desa, masing-masing 2 level** (`desa.py`, `VARIAN=mck|possiaga|lumbung|asap|lapak|terapi|homestay|panggung`): MCK berkeramik dengan tandon oranye dan area bilas; Pos Siaga dengan kentongan, bendera, perahu karet, sirine, dan karung pasir; lumbung berupa leuit Sunda (tiang dengan penahan tikus, dinding bilik melebar, atap ijuk curam, tangga bambu) plus rumah penggilingan; Pondok Ikan Asap dengan tungku bata menyala, para-para ikan, dan gudang kemas; Pasar Ikan dengan lapak beres batu dan tenda belang, lalu los beratap genteng; Terapi Ikan dengan kolam batu, bangku rendam kaki, payung, lalu pergola alang-alang; Homestay rumah panggung kayu berberanda; Panggung Desa dengan latar beludru, pengeras suara, kendang, lalu atap seng dan lampu sorot.
  - **Gudang Pakan, Bak Pemijahan, Mushola** (`fasilitas.py`, `VARIAN=gudang|hatchery|mushola`): gudang kayu berpintu ganda dengan palet karung pakan, gerobak, dan drum; bak beton bertepi keramik dengan selang aerasi, blower, dan paranet; mushola beratap tajug hijau dengan kubah kecil dan jendela lengkung, lalu tempat wudu berkeran dengan tandon di level 2.
  - Model gabungan memberi kotak rintangan sendiri (`userData.obs`) untuk jalan tokoh, supaya misalnya gapura tidak menutup jalan masuk dan saung tidak menghalangi lebih dari tapaknya.
  - Alat bersama untuk bangunan ada di `kit.py` (bambu, kayu, umpak, atap limasan alang-alang/ijuk/genteng, panel anyaman, petak bata/tegel/keramik, grup ekspor, render pratinjau).
  - Data disimpan ringkas di `index.html` (posisi 16-bit, warna verteks sRGB 8-bit, indeks 16-bit, base64): ±168 KB untuk lele dan saung, ±5 KB untuk aset sawah, ±1,1 MB untuk semua bangunan (ukuran unduhan terkompresi naik ±0,5 MB).
  - `kolam.py` (kolam bertalud batu, dermaga, teratai, eceng gondok, lampu yang bisa menyala, ukuran sebagai parameter) baru percobaan dan belum dipasang, karena kolam di game dibangun oleh kode sesuai ukuran tiap kolam.
- **Model 3D mengikuti gambar**:
  - Rumah Makan Lv 1–2 adalah warung bambu beratap seng dan genteng dengan etalase kaca, bangku panjang, dan pagar bambu (Lv 2 menambah tungku bakar ikan dan meja payung). Lv 3 berubah jadi warung modern berdinding kaca dan rangka baja, atap panel surya, dek kayu, lampu gantung, dan pot tanaman.
  - Hotel Lv 1–2 adalah penginapan kayu dua lantai beratap ijuk dengan kolam alami dan jembatan (Lv 2 menambah gazebo genteng, saung ijuk, dan jalan batu). Lv 3 berubah jadi resort modern: kubus putih berkaca dan berpanel kayu, atap panel surya dan taman atap, serta kolam renang infinity dengan kursi jemur.
  - Setelah Kolam Beton level maksimal, saung berubah jadi gazebo modern beratap panel surya dengan pagar kaca dan pelampung, bebatuan tepi kolam diganti bibir beton, dan kolam dikelilingi pagar besi.
  - Taman (zona hijau tingkat 2) berupa plaza dengan pohon di tengah, bangku melingkar, bunga, dan lampu tenaga surya.
  - Setelah PLTS dibangun, sawah desa memakai pipa irigasi, sprinkler, sensor bertenaga surya, dan drone penyemprot yang terbang di atas sawah.
- **Proyek warisan desa** (mulai hari 35 dengan reputasi ≥ 3,5 atau setelah tamat): jembatan gantung lintas sungai, balai pelatihan, pustu, cabang kolam di desa tetangga, lalu Tugu Warisan Sukamaju sebagai penutup kisah. Setiap proyek memberi efek tetap (tamu, hubungan desa, kesehatan karyawan, penghasilan harian) dan tampil di peta 3D.
- **Pengaturan (⚙️ Atur)**: mode grafik rendah untuk HP lemah (resolusi dan bayangan dikurangi, 30 fps), musik gamelan prosedural (slendro siang, pelog malam) dengan pengatur volume, pilihan gaya potret, serta ekspor/impor simpanan lewat berkas JSON atau kode salin-tempel untuk pindah perangkat.

## Tokoh utama ikut bekerja

Dengan mode 🧍 Ikuti, tokoh utama bisa mengerjakan hal-hal berikut. Aksi berlabel tahan berjalan beberapa detik (tombol terisi hijau). Kalau kamu menjauh sebelum selesai, pekerjaan batal tanpa biaya; menekan E lagi juga membatalkan.

- 🔨 **Perbaiki sendiri**: datangi bangunan rusak (warung dirusak preman, bangunan kena bencana). Cukup bayar bahan 40% dari biaya tukang. Rusak ringan ±3,5 detik, rusak berat ±6,5 detik.
- 🪣 **Keruk lumpur**: kolam berlumpur setelah banjir bisa dikeruk sendiri dengan biaya 35% (sewa alat dan karung).
- 🔧 **Ganti dinamo aerator**: saat kejadian "Aerator rusak", pilih *Perbaiki sendiri*, lalu datangi kolam utama. Bahannya jauh lebih murah daripada panggil bengkel.
- 🏗️ **Bantu tukang**: berdiri di lokasi proyek (perancah "Sedang dibangun"), maksimal 2 kali per proyek per hari. Setiap bantuan memajukan proyek ±8% (minimal 0,3 hari-kerja) dan menghemat 1,5% biaya bahan.
- 🔦 **Ronda sore**: tiga jam terakhir sebelum tutup, selama belum ada penjaga malam. Berjalan keliling dekat kolam ±1,5 jam game, lalu maling enggan beraksi malam itu. Kadang muncul orang berkerudung membawa jaring di tepi kolam: datangi dan tegur (E) untuk reputasi +0,05 dan hubungan desa +2. Kalau dibiarkan sampai hari berakhir, ia mencuri ±4% ikan.

### Tahap B: sepeda, antar pesanan, pembawa acara

- 🚲 **Sepeda ontel**: beli di tab Usaha (bagian Sepeda, Rp 1,5 jt × tingkat kesulitan). Naik/turun dengan tombol 🚲 di samping layar atau tombol **B**. Jalan ±1,85× lebih cepat. Aksi tahan otomatis turun dari sepeda dulu.
- 🔔 **Bel sepeda**: saat naik sepeda dan ada minimal 2 pemancing duduk dalam radius ±9 m yang belum disapa, tekan E untuk menyapa semuanya sekaligus (kepuasan +0,04 per orang). Bisa dibunyikan lagi sejam (jam game) kemudian.
- 📦 **Antar pesanan sendiri**: pesanan yang sudah diterima dan stoknya cukup punya tombol *Antar sendiri* selain *Kirim kurir*. Ikan diambil dari stok, penanda 📦 kuning muncul di ujung jalan desa sesuai pemesan, dan chip di layar menunjukkan jaraknya. Serahkan dengan E: bayaran +15%, reputasi +0,05, hubungan desa +1. Hanya satu antaran sekaligus; antaran yang belum sampai saat hari berganti diserahkan ke kurir (bayaran normal, tanpa denda). Di sepeda, kardus ikut terlihat di boncengan.
- 🎤 **Pandu lomba**: saat ada Lomba Mancing, datangi gerbang kolam (atau tepi kolam utama) lalu tahan E ±4,5 detik, sekali sehari. Kepuasan semua pengunjung yang ada +0,08, reputasi +0,04, hubungan desa +1, dan pengunjung yang datang sisa hari itu +15%.

## Layani pemancing, buku ikan, HUD ringkas

- 🙋 **Layani pemancing** (inti permainan saat mode 🧍 Ikuti): pemancing yang duduk sesekali memunculkan gelembung kebutuhan di atas kepala. Datangi lalu tekan E.
  - 🪱 Beri umpan (tip toko, peluang strike naik), 🥤 Antar minum (tip warung), 🧶 Urai senar kusut (tahan 1,5 detik), 😴 Tabur pakan di depannya (0,5 kg pakan, peluang strike +30%), 📸 Fotokan tangkapannya (reputasi kecil).
  - Gelembung berubah merah saat hampir habis waktu (±40 detik pada kecepatan 1×). Kalau kelamaan, kepuasan turun dan pemancing kesal 😠.
  - Setiap 4 layanan berturut-turut tanpa ada yang kelamaan: 🔥 Pelayanan prima, reputasi +0,02. Karyawan kadang membantu kebutuhan yang hampir habis waktu (efek setengah).
  - Gelembung baru muncul paling cepat tiap ±10 detik (lebih jarang saat sepi), ada jeda singkat setelah kamu melayani, dan jumlahnya sekaligus maksimal 3 (naik seiring ramainya pengunjung). Tugas harian kini "Layani 5 pemancing".
- 🎣 **Mancing tanpa batas**: tombol Lempar kail bisa dipakai kapan saja selama kolam buka.
- 📖 **Buku ikan** (Kelola › Kolam): 9 jenis ikan + 8 varian langka (Lele Albino saat malam, Mas Kumpay saat hujan, Gurame Soang di sore hari, dan lain-lain). Entri baru memberi XP dan reputasi; varian langka laku 3× lipat. Hadiah komunitas di 5, 10, dan 17 entri. Tombol Lempar kail berpendar saat varian langka sedang muncul.
- 🧭 **HUD ringkas**: catatan misi tampil ringkas dengan pil "📋 Tugas · Prioritas" untuk membuka tugas harian dan prioritas (prioritas penting tetap tampil). Tombol Kamera, Label, Suara, dan Atur pindah ke ⋯ Lainnya. Chip info di bawah jam dibatasi tanggal, jam, cuaca, dan maksimal 2 peringatan; sisanya di "+N info". Saat tokoh berjalan, kartu kiri dan peta memudar supaya dunia terlihat.

## Target pekan dan arah usaha

- 🎯 **Target pekan**: setiap pekan BUMDes memberi satu target, tampil di catatan misi dengan sisa hari dan progres. Jenisnya bergiliran: pendapatan, jumlah pengunjung, kepuasan rata-rata, layani N pemancing, kirim N pesanan, atau 1 entri baru buku ikan.
  - Besarnya mengikuti kinerja pekan lalu (Santai ×0,9, Normal ×1, Sulit ×1,06), jadi tidak bisa dibiarkan menurun.
  - Berhasil: bonus uang (naik tiap pekan) dan reputasi +0,05. Gagal: reputasi −0,12 dan hubungan desa −4.
  - Di Normal dan Sulit, gagal 3 pekan berturut-turut membuat BUMDes mengambil alih pengelolaan (permainan berakhir). Santai tidak bisa kalah.
- 🧭 **Arah usaha** (dipilih di Persimpangan malam hari ke-7; simpanan lama lewat tab Usaha mulai hari ke-8): pilih satu dari empat, saling mengecualikan.
  - 👨‍👩‍👧 Wisata Keluarga: pengunjung +20%, kepuasan +0,05, warung lebih laris; tiket galatama ×0,7.
  - 🏆 Pusat Galatama: tiket galatama ×1,5, lomba lebih ramai dan 30% lebih murah, peluang ikan babon naik; pengunjung harian −10%.
  - 🐟 Juragan Ikan: pesanan +30% dan lebih sering, bibit −20%, jual ikan +25%; pengunjung −10%.
  - 🏞️ Penjaga Sungai: air lebih awet jernih, bibit −10%, penetasan +30%; pengunjung −5%.
  - Arah juga menentukan jenis target pekan yang paling sering muncul. Ganti arah: Rp 10 jt dan reputasi −0,3.

## Ritme notifikasi

- **Satu per satu.** Dialog, kartu, toast, dan pop-up naik level berbagi satu antrean: tidak pernah ada dua yang tampil bersamaan, dan dialog baru tidak menimpa dialog yang sedang terbuka.
- **Jeda.** Setelah satu pemberitahuan ditutup, dialog berikutnya menunggu 20 detik di hari 1–7, 16 detik di hari 8–14, lalu 11 detik. Kartu bertahan 14 detik di dua pekan pertama. Dialog juga menunggu saat kamu sedang berjalan, mengetuk peta, atau mengerjakan sesuatu.
- **Anti salah ketuk.** Dialog yang baru muncul mengabaikan ketukan selama 0,6 detik pertama.
- **Pagi cukup satu dialog.** Di Tujuh Hari Pertama, kabar kemarin, tugas hari ini, dan menu baru digabung. Acara berpilihan mulai hari ke-10, paling banyak satu per dua hari sampai hari ke-14 dan satu per hari sampai hari ke-21.
- Bonus 🔥 Pelayanan prima tampil sebagai teks melayang di atas pemancing; toast hanya muncul sekali untuk menjelaskannya.
- Pembeli ikan dari luar desa datang paling banyak sekali sehari.

## Keringanan perintis (permainan baru)

- Sebelum kolam dibuka tidak ada biaya harian; sampai hari ke-14 biayanya separuh dan belum ada pajak.
- Sewa desa minggu pertama bebas, minggu kedua separuh.
- Di Tujuh Hari Pertama, konsumsi kerja bakti bisa diganti memasak bersama Bu Siti, dan bibit serta pakan pertama bisa dibayar dengan membantu di kios Koh Ahan. Pakan pertama separuh harga.
- Jatah preman dan racun baru bisa muncul mulai hari ke-22, bencana mulai hari ke-18.

## Tab bertahap, misi utama, kartu misi, ekonomi per tingkat
- **Tab dibuka bertahap (permainan baru).** Hari pertama hanya ada Kelola (Kolam, Ikan, Air & Pakan, Harga). Misi dan Catatan terbuka hari ke-2, Cerita hari ke-3, Upgrade dan Keuangan hari ke-4 (Upgrade lebih cepat bila misi Pemancing Pertama selesai), Usaha hari ke-6. Sub-tab Promosi muncul setelah terbuka lewat misi, Tantangan mulai hari ke-7. Tab yang baru terbuka ditandai **Baru** di bar bawah. Save lama dan mode skenario tetap membuka semua tab.
- **Misi utama per arah usaha.** Tiap arah usaha punya 4 tahap dengan hadiah Rp 1 jt / 3 jt / 8 jt / 20 jt, reputasi +0,1, dan XP:
  - 👨‍👩‍👧 Wisata Keluarga: Kolam Ramah Keluarga → Akhir Pekan Ceria → Tujuan Wisata Kabupaten → **Desa Wisata Keluarga**.
  - 🏆 Pusat Galatama: Arena Pertama → Panggung Lomba → Kalender Lomba → **Pusat Galatama Priangan**.
  - 🐟 Juragan Ikan: Pemasok Desa → Langganan Pasar → Rantai Pasok → **Juragan Ikan Priangan**.
  Catatan misi di HUD menampilkan tahap aktif dan syarat berikutnya. Tab Misi menampilkan ketiga jalur: jalur aktif lengkap dengan progres, dua lainnya sebagai gambaran. Sebelum hari ke-8, catatan mengingatkan bahwa arah usaha dipilih mulai hari ke-8. Ganti arah tidak menghapus tahap yang sudah dicapai.
- **Kartu pop-up misi.** Kartu kecil di atas layar (tidak menghentikan permainan, hilang sendiri setelah 11–14 detik, tombol Lihat) muncul saat tab baru terbuka, misi selesai (sekaligus menyebut misi berikutnya), target pekan baru, arah usaha dipilih, dan tahap misi utama selesai. Kartu antre satu per satu dan menunggu saat dialog, mini-game, atau Rencana Zona terbuka. Tantangan warga tetap lewat dialog seperti sebelumnya.
- **Ekonomi berbeda per tingkat.** Pajak & retribusi harian dari pendapatan (tanpa hadiah): Santai 0%, Normal 10%, Sulit 22%. Di Sulit harga jual ikan −15%. Pajak tercatat di Keuangan sebagai "Pajak & retribusi". Simulasi 30 hari pertengahan permainan: laba bersih per hari Santai ±Rp 12,8 jt, Normal ±Rp 11,2 jt, Sulit ±Rp 8,3 jt (sebelumnya ketiganya hampir sama).
- **Biaya layanan pengunjung (mulai Babak 4).** Biaya ikut naik bersama keramaian: 50 pemancing pertama gratis, Rp 14.000 per orang sampai 250, lalu Rp 32.000 per orang. Santai −40%, kepala bagian Kolam −15%, dan paling banyak 40% dari pendapatan setelah jackpot. Jumlah pemancing dan harga tiket tidak diubah. Gaji kepala bagian menjadi Rp 900 rb–1 jt per minggu, manajer umum Rp 4 jt, dan festival Rp 15 jt (dikali biaya tingkat kesulitan).
  - Simulasi 14 hari di Normal, laba per hari sebelum → sesudah: Babak 4 ±Rp 4,9 → 3,6 jt, Babak 5 ±Rp 8,9 → 6,6 jt, Babak 6 ±Rp 23 → 11,4 jt.

## Permintaan harian dari tokoh desa
- Mulai hari ke-2 (hari ke-3 di Mode Belajar), setiap pagi sekitar jam 07.00 satu warga datang membawa permintaan kecil. Permintaan muncul sebagai kartu, di catatan HUD ("Permintaan …"), di baris pertama Tugas harian, dan di bagian atas tab Misi lengkap dengan potret tokoh.
- Jenis permintaan menyesuaikan keadaan permainan dan cerita:
  - Bu Siti dan Bu Haji Enok minta ikan untuk hajatan/pengajian. Diserahkan dengan tombol **Serahkan**, dan jenis yang dipilih yang stoknya cukup.
  - Kang Dedi minta kamu strike sendiri.
  - Neng Rara (setelah babak Viral) minta foto jenis ikan tertentu hasil pancinganmu.
  - Mang Ujang minta melayani pemancing, menguras kolam saat air mulai keruh, atau menjaga air ≥ 60% saat kemarau.
  - Pak Darsa minta menyambut rombongan pemancing.
  - Bu Ratna (Dinas) cek air ≥ 70% saat tutup.
  - Koh Ahan minta satu pesanan dikirim.
- Tokoh yang sama tidak datang dua hari berturut-turut.
- Sifatnya opsional dan tidak mengubah alur cerita.
  - Selesai: hadiah (sekitar 12% pendapatan rata-rata harian), XP, reputasi +0,02, hubungan desa +2. Tiap 5 hari berturut-turut ada bonus 1,5× hadiah.
  - Terlewat sampai tutup hari: hubungan desa −1 dan hitungan beruntun kembali ke nol.

## Pagar kolam & target pekan yang adil
- **Pagar kolam modern (Kolam Beton level 3) tidak lagi saling tembus.** Pagar dibangun ulang tiap kali ada kolam yang digali, digeser, atau diubah bentuknya. Tiang yang jatuh di dalam cincin pagar kolam tetangga dibuang, jadi dua kolam yang berdekatan berbagi satu garis pagar luar dengan jalan setapak di antaranya. Lampu kolam yang berdiri di jalur kolam tetangga juga disembunyikan.
- Letak kolam tidak harus sejajar. Lewat **✏️ Atur** di kartu kolam (Kelola › Kolam), kolam bisa digeser ke mana saja di lahan milikmu (ketuk peta atau tombol panah), dengan bentuk dan ukuran bebas.
- **Target pekan pendapatan** sekarang diambil dari median pendapatan 4 pekan terakhir, bukan dari satu pekan yang mungkin melonjak (misalnya karena jual ikan besar-besaran). Hari kolam tutup (bencana atau libur) mengurangi target secara proporsional, dan teks progres menulis "(−n hari tutup)". Target yang sudah terlanjur melonjak di save lama dipangkas sekali ke batas wajar.
- Judul di catatan HUD diberi jarak, jadi "Target pekan 10 · 7 hari lagi" tidak lagi terbaca "107 hari lagi".

## Tujuan dirampingkan
- Catatan kiri atas HUD sekarang paling banyak berisi:
  - **1 blok utama**: misi utama arah usaha, atau "Misi berikutnya" sebelum arah usaha dipilih;
  - **permintaan hari ini** dari tokoh desa;
  - **2 baris ringkas** satu baris, dengan prioritas tantangan warga yang sedang berjalan → target pekan → misi berikutnya atau ajakan memilih arah usaha.
- Daftar lengkap tetap ada di tab Misi.
- Pada keadaan terpadat (misi utama + permintaan + tantangan + target pekan), tinggi catatan turun dari ±372 px menjadi ±265 px di desktop dan dari ±371 px menjadi ±252 px di HP.
- Tugas harian tidak lagi dobel dengan permintaan tokoh. Kalau Pak Darsa minta menyambut pemancing, tugas "Sambut … pemancing" yang generik disembunyikan; hal yang sama berlaku untuk layani dan jaga air.

## Investasi besar (tempat menghabiskan uang)
Terbuka di hari ke-30 atau saat kas Rp 50 jt, di tab **Usaha** bagian "💼 Investasi besar":
- **Beli kolam pesaing**: harga Rp 60 jt + 50 jt per urutan pesaing (dikali kekuatan pesaing dan tingkat kesulitan). Pesaing yang dibeli jadi **cabang**: tidak lagi menyerang atau ikut peringkat, dan memberi setoran harian ±1% dari harga beli (naik dengan reputasi).
- **Turnamen Mancing Provinsi**: biaya naik seiring hari, pengunjung ×1,7 selama 3 hari, reputasi +0,15 di akhir, jeda 14 hari. Butuh lomba sudah terbuka.
- **Dana desa**: 4 tingkat donasi (Rp 20 jt → 400 jt) yang memberi reputasi, hubungan desa, dan gelar (Donatur Desa → Dermawan Priangan).

## Uji main panjang (bot 80 hari)
`tests/sim/panjang.js` memainkan 80 hari di Normal dan 60 hari di Sulit dengan bencana, jual ikan besar-besaran, pindah kolam, ganti arah usaha, dan investasi, sambil memeriksa angka yang tidak masuk akal. Bug yang ditemukan dan diperbaiki:
- **Target pendapatan setelah longsor**: kolam yang tertimbun membuat pendapatan anjlok, tetapi target pekan tetap dihitung dari median 4 pekan sebelumnya (62 jt, padahal pendapatan tinggal 34 jt). Akibatnya target gagal 3× dan permainan berakhir. Sekarang target pendapatan paling tinggi ±10% di atas pendapatan pekan lalu sebelum dikali faktor pertumbuhan.

## Keterbacaan mode gelap
- Kartu permintaan tokoh, misi utama, dan investasi sebelumnya selalu berlatar putih (token warna `--card` tidak ada), sehingga teks terang di mode gelap tidak terbaca. Sekarang kartu memakai warna permukaan tema. Kartu arah usaha yang belum dipilih tidak lagi dipudarkan dengan transparansi; teksnya memakai warna redup tema. Kontras teks terendah 6,7:1 (gelap) dan 5,6:1 (terang).

## Target adil, reputasi yang harus dijaga, gudang pakan
- **Target pekan**:
  - Target kepuasan maksimal 0,72 (Santai), 0,75 (Normal), 0,80 (Sulit).
  - Target kirim pesanan paling banyak 1 di atas jumlah yang terkirim pekan lalu.
  - Gagal 3× berturut-turut hanya mengakhiri permainan di **Sulit**. Di **Normal** berubah jadi teguran keras BUMDes (reputasi −0,3, hubungan desa −8) lalu hitungan diulang.
- **Reputasi**:
  - Di bawah 4 naik seperti biasa.
  - Di atas 4, hasil bersih harian dari pengunjung dibatasi 0,15 dan menyusut sampai 0,05 di dekat bintang 5.
  - Di atas 4,5 reputasi pelan-pelan turun (8% dari kelebihannya per hari). Bintang 5 harus dijaga dengan kepuasan tinggi.
  - Bot 80 hari kini bertahan di 4,2–4,8 (sebelumnya mentok 4,9–5,0 sejak hari ke-16).
- **Gudang pakan**:
  - Kapasitas 150 kg per kolam aktif (minimal 400 kg), +60% dengan bangunan gudang.
  - Paket yang lebih besar dari sisa ruang tidak lagi dikunci; tombolnya menjadi "Isi N kg" dengan harga sebanding.
- **Kontras**: label "Tujuan sekarang" di tab Cerita, bintang kosong karyawan, dan keahlian terkunci kini terbaca di mode gelap/terang.

## Kalender desa
- **Satu pekan permainan = satu bulan**, 12 pekan = satu tahun desa. Hari ke-1 = 1 Juli 2026. Tanggal tiap hari dalam pekan: Senin 1, Selasa 5, Rabu 10, Kamis 15, Jumat 17, Sabtu 22, Minggu 27. Jadi 17 Agustus selalu jatuh pada hari Jumat di pekan Agustus.
- Tiap bulan punya acara khas dengan efek nyata:

| Bulan | Acara | Efek |
|---|---|---|
| Jan | 🎆 Tahun Baru | pengunjung +40% (1 hari) |
| Feb | 🌧️ Puncak Musim Hujan | hujan lebih sering, pengunjung −10%, bibit −15% |
| Mar | 🕌 Mudik Lebaran | pengunjung +80% (4 hari), pilihan THR karyawan |
| Apr | 🌾 Panen Raya Padi | pakan −30%, pengunjung −10% |
| Mei | 🐟 Musim Pemijahan | bibit −20% |
| Jun | ⛺ Kemah Pramuka | pengunjung +20% (3 hari) |
| Jul | 🎒 Libur Sekolah | pengunjung +15% (3 hari) + bonus libur |
| Agu | 🇮🇩 Agustusan | pengunjung +25% (2 hari) + tawaran Lomba 17-an |
| Sep | ☀️ Puncak Kemarau | kemarau 7 hari, hampir tanpa hujan |
| Okt | 🍚 Sedekah Bumi | permintaan sumbangan 40 ikan (hubungan desa +6), pengunjung +10% |
| Nov | 🎣 Pekan Ikan Nasional | pengunjung +20% (3 hari) |
| Des | 🎉 Libur Akhir Tahun | pengunjung +30% (2 hari) + bonus libur |

- Musim hujan (Nov–Mar) lebih sering hujan; musim kemarau (Jun–Sep) jarang hujan.
- Di awal tiap bulan muncul kartu dan catatan. Saat acara berlangsung ada chip di jam (misalnya "🕌 Mudik Lebaran · 3 hari"). Panel lengkap ada di tab Usaha › Kalender desa.
- Lelang Ikan Raksasa tetap tiap 30 hari.

## Legenda Si Belang
- Mulai hari ke-14, Pak Haji Oman menceritakan legenda yang dulu sering dituturkan almarhum Aki Darma: **Si Belang**, ikan mas belang raksasa (±14 kg) penunggu kolam utama.
- **3 petunjuk** datang selang 3 hari:
  1. Si Belang hanya muncul di **malam purnama**, yaitu Kamis tanggal 15 tiap bulan, jam 19.
  2. Ia hanya mau **Umpan Belang**, diracik di tab Misi seharga Rp 250 rb dan habis sekali pakai.
  3. Air **kolam utama** harus jernih (≥ 75%) dan kolam utama harus aktif.
- Kalau syarat belum lengkap, malam purnama berlalu tanpa Si Belang dan catatan menyebut syarat yang kurang.
- **Duel beberapa malam**: Si Belang punya 3 tenaga. Menang adu tarik saat tenaganya masih 3 atau 2 membuatnya lolos tapi melemah. Ia baru tertangkap saat tenaga tinggal 1.
- **Akhir**:
  - **Lepaskan**: reputasi +0,3, hubungan desa +10, pengunjung +10% selama 14 hari. Ia kembali setahun kemudian (84 hari), 3 kg lebih besar.
  - **Pajang** jadi monumen: reputasi +0,2, pengunjung +12% selamanya, tetapi hubungan desa −8.
- Panel "🌕 Legenda Si Belang" ada di tab Misi: petunjuk, tenaga, purnama berikutnya, dan tombol racik umpan. Di hari purnama muncul chip "🌕 Malam purnama".

## Gotong royong saat bencana

- Setelah bencana yang merusak, Pak Darsa menawarkan kerja bakti warga keesokan paginya (jam 08.00). Kamu cukup menyediakan konsumsi (±Rp 25 rb per warga, mengikuti tingkat kesulitan).
- Jumlah warga = hubungan desa ÷ 10 (Pos Siaga Bencana menambah 3 relawan). Di bawah hubungan **40** tidak ada yang datang.
- Tiap warga = 1 tenaga. Kolam berlumpur dikeruk (2 tenaga), bangunan rusak diperbaiki (1 tenaga, rusak berat 2), kolam tertimbun mulai digali ulang setengah jadi dengan bahan ½ harga (4 tenaga).
- Setelah kerja bakti, hubungan desa +2. Info jumlah warga yang siap ada di tab Upgrade → Proteksi bencana.

## Usaha & fasilitas desa

Delapan bangunan kecil untuk mengisi kavling pengembangan di seberang jalan (tab Upgrade → "Usaha & fasilitas desa"). Masing-masing 2 level, dipasang lewat pilih kavling seperti bangunan lain, dan bisa dipindah.

| Bangunan | Terbuka dari | Efek |
|---|---|---|
| MCK & Tempat Bilas | Pemancing Pertama | Kepuasan +2%/level, sampah 20%/level lebih sedikit |
| Pos Siaga Bencana | Kolam Kembar | Gotong royong +3 relawan/level; Lv 2 bantuan bencana +50% |
| Lumbung Padi | Juragan Kecil | Harga pakan −8%/level |
| Pondok Ikan Asap | Kolam Kembar | Tiap hari mengolah sampai 6/12 ikan kecil jadi ikan asap (+20% bila ada Kafe) |
| Lapak Pasar Ikan | Pengusaha Desa | Menjual sampai 5/10 ikan segar per hari ke warga |
| Kolam Terapi Ikan | Kolam Favorit | Pengunjung keluarga (+5%/level di akhir pekan & libur), kepuasan +2%/level, tiket terapi |
| Homestay Warga | Kolam Favorit | 3/6 kamar; hampir penuh saat acara kalender & malam purnama; hubungan desa naik pelan |
| Panggung Acara Desa | Ramai Pengunjung | Efek ramai acara kalender +30%/+50%; malam Minggu: pengunjung akhir pekan naik, hubungan desa naik |

Pemasukan harian dicatat sekali sehari ("Usaha desa hari ini: …"), totalnya tampil di kepala bagian panel.

## Kehidupan desa: hati, hadiah, antar ke rumah
Buka lewat tab **Cerita › 💞 Warga**.
- **12 warga** punya hubungan 0–10 hati. Mereka berdiri di tempatnya sesuai jam (pagi dan sore di rumah, siang di tempat kerja; Bu Ratna, Koh Ahan, dan Pak Bambang datang di hari tertentu). Dekati lalu tekan **E** untuk mengobrol.
- Hati naik dari sapaan (sekali sehari), hadiah (sekali sehari, dua kali seminggu per orang), permintaan harian, dan pesanan yang diantar. Hadiah yang diberikan langsung lebih berkesan daripada yang dititipkan.
- **Pesanan ke rumah:** mulai hari ke-5, warga kadang memesan ikan pagi hari dengan batas jam. Ikuti penanda 📦 ke rumahnya.
- **Peristiwa hati:** 40 adegan pendek, terbuka di 2/4/6/8 hati (3/6 untuk tamu desa).
- **Sahabat (5 hati)** memberi manfaat tetap, misalnya Mang Ujang −20% biaya kuras dan Koh Ahan −8% bibit. Setiap sahabat juga memotong biaya perbaikan bangunan 5% (paling banyak 30%).

## Mancing di alam, riset, dan ikan dewa
Buka lewat tab **Cerita › Alam**.
- **Empat lokasi:** Kali Cikalong (hari ke-2), Situ Sukamaju (Babak 2), Muara & Pantai Selatan (Babak 4 dan Armada Wisata), Hulu Sungai (Babak 5, atau hari ke-15 di jalur Penjaga Sungai). Tiap lokasi punya ikan, biaya jalan, dan arus sendiri.
- Hasil tangkapan bisa dijual, disimpan di keranjang (untuk hadiah atau dimasak), dijadikan induk kolam, atau dilepas.
- **Lima petunjuk** ikan dewa tersebar di buku Aki, warga, dan sungai.
- **Enam riset** dibeli dengan poin riset. Riset terakhir membuka pencarian ikan dewa.
- **Program ikan dewa:** tangkap sepasang induk pada pagi berkabut (sebelum pukul 09.00), rawat di bak dingin berarus, pijahkan, besarkan anakannya, lalu lepas ke Kali Cikalong.

## Budidaya dan badan usaha
Buka lewat tab **Usaha › Budidaya** dan **Usaha › Badan usaha**.
- **Budidaya** (Babak 3, atau hari ke-10 di jalur Juragan Ikan): kolam terpal, beton, bioflok, dan keramba sungai. Tebar, atur pakan, sortir, obati, lalu panen.
- Hasil panen dijual ke pasar (harga berubah tiap hari), kontrak rumah makan, atau dikirim ke kota. **Gudang pendingin** menahan susut, **rumah olahan** membuat ikan asap, nugget, dan abon.
- **Badan usaha:** perorangan, lalu UMKM (Babak 2: pinjaman bank dan pameran). Di Babak 4 pilih satu: **Koperasi Warga**, **PT bersama Dimas**, atau **Kemitraan BUMDes**.
- **Jalur kedua** terbuka di Babak 4. Efek kedua arah usaha berlaku bersamaan.

## Manajemen dan akhir cerita
Buka lewat tab **Usaha › Manajemen**.
- **Kepala bagian** (Babak 4, butuh 4 hati): Kolam, Wisata, Dapur, Budidaya, Riset. Masing-masing punya kelebihan, kelemahan, gaji, dan semangat. Semangat di bawah 25% membuat bagiannya berhenti.
- **Rapat Senin:** kepala bagian mengajukan usulan yang bisa disetujui atau ditolak.
- **Manajer umum** (Babak 6) menjalankan pekerjaan harian dan menyetujui usulan kecil sesuai batas belanja.
- **Empat akhir cerita:** Desa Wisata Nasional, Juragan Ikan Priangan, Penjaga Kali Cikalong, dan satu akhir tersembunyi. Permainan boleh dilanjutkan setelahnya.

## Uji otomatis

Uji regresi Playwright ada di folder [`tests/`](tests/README.md): `bash tests/run.sh` (UI desktop + HP) dan `bash tests/run.sh --sim` (ditambah simulasi ekonomi dan sampah).
