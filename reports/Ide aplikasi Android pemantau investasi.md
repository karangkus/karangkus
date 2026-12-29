# Bangun pemantau aset berpusat dana kuliah

**Ide yang paling layak: satu aplikasi pencatat semua aset keluarga yang halaman utamanya menjawab "dana kuliah anak sudah cukup atau belum?", dilengkapi kalender kupon SBN.** Jangan mulai dari "semua investasi dalam satu layar", karena sedikitnya lima aplikasi lokal sudah menawarkan hal serupa. Yang tidak terlihat pada mereka adalah pelacakan kupon dan jatuh tempo SBN, serta target kuliah yang menggabungkan aset dari banyak tempat. Untuk dipakai sendiri, aplikasi ini bisa dibuat hampir tanpa biaya data. Untuk dipublikasikan di Play Store, ada dua hal yang harus beres dulu: izin menampilkan harga dan jenis akun developer. Mulailah dari versi pribadi dengan input manual, lalu tambah harga otomatis satu per satu. Batas buktinya: sebagian besar sumber hanya terbaca lewat cuplikan mesin pencari, belum ada sumber harga yang diuji langsung, dan celah pasar di sini adalah kesimpulan saya, bukan hasil survei pengguna.

## Lima ide, dengan nomor 1 sebagai induknya

Ide 2 sampai 5 bisa berdiri sendiri atau menjadi modul dari ide 1. Tingkat kesulitan adalah penilaian saya.

| Ide | Untuk siapa | Fitur inti | Sumber data | Kesulitan |
|---|---|---|---|---|
| **1. Dana Kuliah + semua aset** (rekomendasi) | Orang tua dengan aset di beberapa aplikasi | Target per anak, setoran bulanan, persentase kesiapan dana, porsi tiap aset untuk tiap anak | Input manual, lalu gabungan sumber di bawah | Sedang |
| **2. Kalender SBN dan deposito** | Pemegang ORI, SR, ST, SBR | Kupon bersih per bulan, jatuh tempo, pengingat pencairan awal | Dihitung dari dokumen resmi tiap seri | Rendah |
| **3. Buku emas** | Pemilik emas fisik dan digital | Catatan per keping, nilai jual kembali (buyback), titik impas | Input manual atau pengambil harga buatan komunitas | Rendah-sedang |
| **4. Pantauan tenang saham dan kripto** | Investor yang terlalu sering cek harga | Ringkasan bulanan, widget, peringatan sesuai batas sendiri | Indodax, Yahoo, Finnhub | Sedang; tinggi bila butuh peringatan cepat |
| **5. Rekap harta untuk SPT** | Pelapor pajak dengan banyak jenis aset | Harga perolehan, nilai akhir tahun, ekspor Excel/CSV | Data dari ide 1 | Sedang; format pajak bisa berubah |

Ide 1 unggul karena menggabungkan kebutuhan Anda dalam satu alur, bukan karena permintaannya sudah terbukti. [Rutinvestasi](https://rutinvestasi.com/), [CatatDuit](https://www.catatduit.app/), [MonTrack](https://moneytracker.id/), [Weltrack](https://weltrack.online/), dan [NetWort](https://networt.id/) sudah melacak berbagai aset. Empat di antaranya memasang harga sekitar Rp29.000-49.000 per bulan. Bank Jago juga menarik data saham, reksa dana, dan obligasi dari KSEI, tetapi pengguna harus punya RDN Jago ([Fortune Indonesia](https://www.fortuneidn.com/finance/gandeng-ksei-bank-jago-luncurkan-layanan-portfolio-investasi-00-5mjpg-gpjl85)). Jadi, aplikasi yang hanya menggabungkan saham dan reksa dana punya alasan hidup yang lemah.

Kalkulator tujuan pun bukan hal baru. Bibit sudah menghitung setoran untuk tujuan pendidikan ([Bibit](https://blog.bibit.id/blog-1/2020/3/4/fitur-goal-setting-rencanakan-investasi-sesuai-tujuan-kamu)). Pembedanya adalah menghitung aset **di luar** satu aplikasi. Ide 2 paling sederhana, tetapi pasarnya kecil: sekitar **1,13 juta investor SBN ritel** ([Okezone](https://economy.okezone.com/read/2026/12/14/320/3259816/investor-sbn-ritel-tembus-1-13-juta-orang-pada-2026-penerbitan-capai-rp167-71-triliun)).

## Dana kuliah harus dihitung dengan beberapa skenario

Kenaikan biaya kuliah adalah angka paling menentukan sekaligus paling diperdebatkan. Inflasi kelompok pendidikan menurut BPS hanya **1,35%** per tahun pada Oktober 2026 ([NU Online](https://www.nu.or.id/nasional/bps-catat-inflasi-tahunan-oktober-2026-capai-3-23-persen-transportasi-dan-pangan-tertinggi-s5uBl)). Data biaya kuliah 2016-2025 yang juga berbasis BPS naik hampir tiga kali lipat ([Databoks](https://databoks.katadata.co.id/pendidikan/statistik/6ab49cc1d19c4/rata-rata-biaya-kuliah-di-indonesia-naik-hampir-3-kali-lipat-selama-2016-2025)), setara sekitar **12,6%** per tahun menurut hitungan saya. Penyebab selisihnya belum diketahui. Karena itu, sediakan pilihan awal 3%, 8%, dan 12% yang bisa diubah. Ketiganya usulan saya, bukan angka resmi.

Contohnya, anak masuk kuliah 12 tahun lagi dan total biaya empat tahun dengan harga hari ini Rp294 juta (uang masuk Rp50 juta, uang kuliah Rp25 juta per tahun, biaya hidup Rp36 juta per tahun). Tabungan yang sudah ada Rp30 juta. Hasil investasi bersih diasumsikan 6% sebelum kuliah dan 4% selama kuliah, sedangkan biaya hidup naik 3%.

| Kenaikan uang kuliah per tahun | Dana yang dibutuhkan saat masuk | Setoran per bulan |
|---|---|---|
| 5% | Rp474 juta | Rp1,99 juta |
| 8% | Rp595 juta | Rp2,57 juta |
| 12,6% | Rp880 juta | Rp3,94 juta |

Setoran hampir dua kali lipat hanya karena satu asumsi berubah. Aplikasi yang menampilkan satu angka pasti akan menyesatkan. Tampilkan "kesiapan dana 62-85%", misalnya, bukan "dana Anda pasti cukup".

## Sumber harga cukup untuk pribadi, belum aman untuk publik

Tabel ini menunjukkan titik awal yang masuk akal. **Belum satu pun sumber harga ini dipanggil langsung**, jadi keandalan dan keterlambatannya masih harus diuji.

| Aset | Titik awal versi pribadi | Catatan penting |
|---|---|---|
| Saham Indonesia | Yahoo (kode `.JK`), cadangan harga manual | Jalurnya tidak resmi; alat aksesnya menyebut data ini hanya untuk pemakaian pribadi ([yfinance](https://github.com/ranaroussi/yfinance)) |
| Saham AS | Finnhub gratis, 60 permintaan/menit | Paket gratis berlisensi pribadi ([Finnhub](https://finnhub.io/pricing)) |
| Kripto | Indodax, langsung dalam rupiah | Tanpa kunci akses ([dokumentasi Indodax](https://github.com/btcid/indodax-official-api-docs/blob/master/Public-RestAPI.md)); hak pakai komersial belum jelas |
| SBN ritel | Dihitung sendiri | ORI dan SR bisa diperdagangkan; tanpa harga pasar, tampilkan nilai pokok dengan label jelas |
| Emas | Input manual, lalu [logam-mulia-api](https://github.com/iamutaki/logam-mulia-api) | Proyek hobi tanpa jaminan akurasi; tidak ditemukan sumber resmi untuk developer |
| Reksa dana | [reksadana-id](https://github.com/risan/reksadana-id), diperbarui harian | Dikelola pihak ketiga; hak pakai ulang belum jelas |
| Kurs dolar | [Frankfurter](https://frankfurter.dev/) | Kurs harian, bukan detik ini |
| Tabungan, deposito, properti, utang | Input manual | Tidak perlu harga otomatis |

**SBN paling mudah dibuat akurat.** Kupon bersih bulanan = nilai pokok × kupon tahunan ÷ 12 × 0,9, karena pajaknya 10%. Pada pokok Rp10 juta dan kupon 6,75%, hasilnya Rp56.250 kotor atau **Rp50.625 bersih**. Angka kotor dan pajaknya cocok dengan contoh di [memorandum SBR015T2](https://images.bareksa.com/sbn/memoinfo/Memorandum_Informasi_SBR015T2_Final.pdf). Untuk ST dan SBR, simpan kupon per periode karena angkanya disesuaikan tiap tiga bulan dan tidak turun di bawah batas minimum ([Bareksa](https://www.bareksa.com/berita/sbn/2026-12-16/bi-rate-625-kupon-sbr-dan-st-berpotensi-naik-hingga-775)).

**Emas harus dinilai dengan harga buyback.** Pada 26 Desember 2026, Antam 1 gram dijual Rp2.442.000 dan dibeli kembali Rp2.172.000 ([Kontan](https://pusatdata.kontan.co.id/news/harga-emas-antam-2612-rp-2442000-simak-selisihnya-dengan-buyback)). Dari angka itu, harga buyback perlu naik sekitar **12,4%** agar pembeli impas. Pajak buyback di atas Rp10 juta masih simpang siur: laporan Desember 2026 menyebut 1,5% ([Industry.co.id](https://www.industry.co.id/read/160741/harga-emas-14-desember-2026-antam-dan-pegadaian-kompak-tak-berubah)), sedangkan satu sekuritas menyebut 0,25% ([KAF Sekuritas](https://www.kafsekuritas.co.id/id/post/apa-itu-spread-emas-antam-arti-cara-hitung-dan-data-terbaru-november-2026)). Buat tarifnya bisa diubah per pembeli.

## Versi pertama cukup manual, tujuan kuliah, dan SBN

Versi pertama (MVP) sebaiknya memuat lima hal saja: catatan semua aset, target satu anak dengan tiga skenario, kalender kupon SBN, pengingat, dan cadangan data ke file. Setiap harga wajib menampilkan sumber dan waktu pembaruan. Tunda foto tangkapan layar, sinkronisasi antar-HP, ekspor pajak, dan peringatan harga cepat.

| Urutan | Yang dibuat | Lanjut bila |
|---|---|---|
| 0. Uji ide | Spreadsheet atau AppSheet berisi data Anda sendiri | Anda benar-benar memakainya selama sebulan |
| 1. Versi pertama | Aplikasi Android dengan input manual, dana kuliah, dan SBN | Total cocok dengan aplikasi aslinya dan kupon cocok dengan uang masuk |
| 2. Harga otomatis | Kripto, kurs, reksa dana, lalu saham dan emas | Harga manual tetap berfungsi saat sumber mati |
| 3. Kenyamanan | Widget, impor CSV, beberapa anak, rekap akhir tahun | Fitur itu diminta pengguna, bukan sekadar menarik |
| 4. Publikasi | Uji tertutup, lisensi data, kebijakan privasi | Dua hambatan di bagian berikutnya sudah terjawab |

AppSheet gratis untuk pemakaian pribadi dan sampai 10 penguji ([Google](https://support.google.com/appsheet/answer/10104499)). Untuk aplikasi sebenarnya, saya memilih **Kotlin dengan Jetpack Compose**, perangkat standar Android, karena widget dan pengingat didukung penuh. Pilih Flutter bila Anda juga ingin versi iPhone.

Jangan janjikan harga real-time. Pembaruan latar belakang Android berjarak **paling cepat 15 menit** ([Android](https://developer.android.com/develop/background-work/background-tasks/persistent/getting-started/define-work)) dan bisa tertunda saat HP diam ([Android](https://developer.android.com/training/monitoring-device-state/doze-standby)). Untuk tujuan 12 tahun, itu tidak masalah. Satu eksperimen pada trader profesional bahkan menemukan bahwa informasi harga yang lebih jarang menghasilkan **laba 53% lebih tinggi** ([NBER](https://www.nber.org/papers/w22605)). Belum tentu hasilnya sama untuk orang tua di Indonesia, tetapi temuan ini mendukung ringkasan bulanan sebagai tampilan awal.

## Pakai sendiri mudah, Play Store punya dua hambatan

| | Pakai sendiri dan keluarga | Terbit di Play Store |
|---|---|---|
| Pemasangan | Lewat kabel dari komputer (ADB), tanpa verifikasi; atau akun distribusi terbatas gratis sampai [50 perangkat](https://developer.android.com/developer-verification/guides/limited-distribution) | Pendaftaran [US$25](https://developer.android.com/developer-verification/guides/faq); akun pribadi baru perlu [12 penguji selama 14 hari](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) |
| Data harga | Sumber gratis umumnya untuk pemakaian pribadi | Perlu lisensi atau izin tertulis |
| Data pengguna | Tetap di HP Anda | Sebaiknya tetap di HP pengguna, tanpa server Anda |

**Hambatan pertama adalah hak menampilkan harga.** BEI melarang penyebaran ulang datanya tanpa persetujuan tertulis ([ketentuan BEI](https://www.idx.co.id/media/lbxk4zpy/final-general-term-of-use-version-0-3-2024-efektif-1-january-2024-1.pdf)). Paket gratis CoinGecko juga tidak memberi hak komersial ([CoinGecko](https://support.coingecko.com/articles/1043089972-what-are-the-differences-between-commercial-and-custom-licenses)). Biaya lisensi BEI terkini belum bisa dipastikan. Versi publik tanpa harga saham otomatis adalah jalan keluar yang realistis.

**Hambatan kedua adalah jenis akun.** Google mengarahkan aplikasi produk dan layanan keuangan ke akun organisasi ([Google Play](https://support.google.com/googleplay/android-developer/answer/13634885?hl=en)). Belum ditemukan penjelasan apakah aplikasi yang hanya mencatat aset termasuk di dalamnya. Tanyakan secara tertulis sebelum membangun versi publik.

Dari sisi OJK, pencatat aset tampaknya tidak memerlukan izin, tetapi ini tafsir saya, bukan pernyataan OJK. Risikonya berubah bila aplikasi merekomendasikan produk tertentu, karena rekomendasi produk pasar modal memerlukan izin penasihat investasi ([FAQ OJK](https://ojk.go.id/id/regulasi/Documents/Pages/POJK-6-Tahun-2026-Perilaku-Penyampai-Informasi-Sektor-Jasa-Keuangan/FAQ%20POJK%20Nomor%206%20Tahun%202026.pdf)). Hindari tombol beli, saran "beli/jual", dan tautan komisi. Jangan pernah meminta kata sandi bank atau sekuritas. Simpan label seperti "Kuliah anak 1", bukan nama lengkap anak.

## Yang perlu dicek lebih dulu

Sebelum menulis kode, kerjakan empat pemeriksaan ini secara berurutan:

1. **Coba lima pesaing lokal di atas.** Cari kupon SBN dan target kuliah lintas aplikasi. Bila sudah ada dan bagus, memakai aplikasi mereka lebih masuk akal daripada membuat sendiri.
2. **Bicara dengan 5-10 orang tua.** Tanyakan cara mereka mencatat sekarang dan apakah mereka mau memasukkan data secara manual. Ini titik gagal yang paling mungkin.
3. **Uji sumber harga selama satu-dua minggu.** Bandingkan dengan aplikasi sekuritas, Indodax, dan situs Antam.
4. **Cocokkan aturan dengan dokumen resmi.** Prioritasnya pajak emas, memorandum tiap seri SBN, dan biaya kampus tujuan.

## Kesimpulan

Nilai aplikasi ini bukan pada banyaknya harga yang tampil, melainkan pada keputusan yang dibantunya: berapa yang harus disetor bulan ini dan kapan uangnya cair. Itu kabar baik untuk pembuat perorangan, karena bagian paling berguna, yaitu tujuan kuliah dan SBN, justru paling sedikit bergantung pada data berlisensi.

Buat dulu untuk keluarga sendiri. Kalau setelah sebulan Anda masih membukanya tanpa dipaksa, barulah pertanyaan Play Store layak dijawab.
