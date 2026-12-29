# Pesaing dan celah: aplikasi pemantau portofolio dan net worth untuk pengguna Android Indonesia (per 29 Desember 2026)

**Batas metode, berlaku untuk semua temuan.** Jaringan sesi memblokir pembukaan langsung semua situs yang dicoba (Google Play, App Store, Reddit, getquin, investortrust, pasardana). Semua temuan dibaca dari ringkasan dan kutipan mesin pencari, bukan halaman penuh. URL adalah halaman yang muncul sebagai sumber. Harga dan fitur harus dicek ulang di halaman resmi sebelum dipakai untuk keputusan. "Tidak disebut" bukan berarti "tidak ada".

## 1. Aplikasi Indonesia: apa yang dilacak, dan mana yang tutup?

### Takeaway
Aplikasi investasi besar terutama menampilkan aset yang dibeli di dalamnya. Pengecualian terpenting adalah Bank Jago, yang sejak April 2026 menarik data KSEI lintas sekuritas. Ceruk "satu aplikasi semua aset" TIDAK kosong: ada sedikitnya lima pemain lokal kecil (Rutinvestasi, CatatDuit, MonTrack, Weltrack, NetWort). Yang tidak terlihat pada mereka adalah pelacakan SBN mendalam (kupon, jatuh tempo).

### Cited Findings

**Konsolidasi resmi (data KSEI)**
- Bank Jago meluncurkan tampilan portofolio terintegrasi pada 17 April 2026. Isinya reksa dana, saham, dan obligasi dalam satu tab, terhubung KSEI, Bibit, dan Stockbit. — [Kompas](https://money.kompas.com/read/2026/04/18/130500826/nasabah-bank-jago-kini-bisa-pantau-seluruh-portofolio-investasi-di-satu), [Investortrust](https://investortrust.id/financial/100465/rayakan-5-tahun-aplikasi-jago-bank-jago-arto-rilis-fitur-integrasi-portofolio-investasi)
- Menurut Jago, data diambil dari KSEI lewat SID, sehingga investasi di sekuritas lain ikut tergabung otomatis. — [Jago](https://www.jago.com/en/blog/keuntungan-tab-investasi-jago-pantau-semua-portofolio-terintegrasi-ksei)
- Syaratnya, pengguna harus punya RDN Bank Jago (ditemukan dalam liputan peluncuran). — [Fortune Indonesia](https://www.fortuneidn.com/finance/gandeng-ksei-bank-jago-luncurkan-layanan-portfolio-investasi-00-5mjpg-gpjl85), [Neraca](https://www.neraca.co.id/article/236012/bank-jago-integrasikan-pemantauan-portofolio-dalam-satu-aplikasi)
- 3,6 juta pengguna Jago terhubung ke Bibit/Stockbit (Desember 2022 s.d. Juli 2026); hampir 2 juta di antaranya pengguna RDN. — [Antara](https://www.antaranews.com/berita/5683360/bank-jago-ungkap-36-juta-penggunanya-terhubung-ke-bibit-dan-stockbit)
- KSEI punya AKSes. Panduan Portofolioku (versi April 2020, mungkin usang) menunjukkan saldo efek dan RDN, tab ekuitas dan reksa dana, serta pilihan tanggal sampai 90 hari ke belakang. — [KSEI](https://ksei.co.id/files/Panduan_Pengguna_Web_AKSes_-_Portofolioku.pdf)
- AKSes Mobile KSEI tersedia di Android; versi 1.2.81 tercatat diperbarui 29 Mei 2026. — [AppBrain](https://www.appbrain.com/app/akses-mobile-ksei/com.kseimobile)

**Aplikasi jual-beli (memantau aset sendiri)**
- Bareksa menggabungkan reksa dana, SBN, emas, dan robo advisor dalam satu total portofolio di halaman utama (artikel 2022). — [Bareksa](https://www.bareksa.com/berita/bareksa/2022-01-13/pantau-porto-investasi-lebih-mudah-ini-tampilan-baru-aplikasi-super-app-bareksa)
- tanamduit mencakup reksa dana, SBN, dan emas; pemantauan ada di beranda. — [Google Play](https://play.google.com/store/apps/details?id=com.mercatocapitale.tanamduit&hl=en_US)
- Pluang menggabungkan saham Indonesia, saham AS, kripto, emas, dan reksa dana. — [Pluang](https://pluang.com/akademi/berita-analisis/aplikasi-trading-multi-aset-indonesia); lebih dari 950 saham IDX. — [Google Play](https://play.google.com/store/apps/details?id=com.EmasDigi&hl=en_IN)
- Stockbit menyediakan jalur resmi pemindahan saham dari sekuritas lain. — [Bantuan Stockbit](https://help.stockbit.com/id/article/transfer-saham-bagaimana-cara-pindah-saham-dari-sekuritas-lain-ke-stockbit-sekuritas-digital-1lqii6l/)

**Pelacak lokal independen (pesaing langsung)**

| Produk | Aset yang disebut | Cara input | Harga yang terlihat | SBN? |
|---|---|---|---|---|
| [Rutinvestasi](https://rutinvestasi.com/) | Saham ID/AS, reksa dana, kripto, emas, kas | Chat, voice note, foto layar AI, web | Gratis; Pro Rp49.000/bln atau Rp490.000/thn | Tidak disebut |
| [CatatDuit](https://www.catatduit.app/) | Saham IDX/AS, kripto, reksa dana, emas | Offline-first; saham dan kripto otomatis, reksa dana dan emas manual | Rp49.000/bln | Tidak disebut |
| [MonTrack](https://moneytracker.id/) | Saham, kripto, obligasi, emas | AI Scanner | Pro Rp30.000/bln (coret Rp50.000); juga disebut Premium Rp18.000/bln | "Obligasi" ada, detail SBN tidak ditemukan |
| [Weltrack](https://weltrack.online/) | Bank, saham, emas, kripto | Tidak diketahui | Gratis sampai 15 aset; Rp29.000/bln | Tidak disebut |
| [NetWort](https://networt.id/) | Saham AS/IDX, ETF, kripto, logam mulia, properti; IDR | Tidak diketahui | Tidak ditemukan | Tidak disebut |
| [Catatan Investasi](https://play.google.com/store/apps/details?id=com.devapp.profitcalc&hl=gsw) (Android) | Kripto, saham, reksa dana, emas | Manual | Tidak ditemukan | Tidak disebut |

- NetWorth Anda (proyek GitHub) adalah web app offline yang sudah mencakup SBN (ORI, SR, SBR, ST), saham IDX, dan emas Antam/UBS. Penanganan kupon dan jatuh tempo tidak dijelaskan di hasil pencarian. — [GitHub](https://github.com/mariofahmi/NetWorth-Anda)
- ANGONDUIT (GitHub) melacak saham IDX, saham AS, kripto, emas, dan e-IPO dengan valuasi IDR/USD serta ekspor Excel/CSV. — [GitHub](https://github.com/NagataDarmawan/ANGONDUIT)
- Trade, Inc. melacak saham IDX dan AS dalam rupiah, dengan impor tangkapan layar broker, Excel, atau CSV. — [Trade, Inc.](https://tradeinc.app/en)

**Pencatat keuangan dan status tutup**
- Finku tampak aktif: riwayat versinya menyebut Premium gratis sampai Maret 2027. — [App Store](https://apps.apple.com/us/app/finku-budget-money-manager/id1587320325)
- Sribuu menghentikan fitur investasi emas (nonaktif per 30 Juni 2023). Tidak ada bukti aplikasinya tutup; jejak terbaru yang ditemukan dari akhir 2024. — [Sribuu](https://sribuu.id/goldsunset/), [App Store](https://apps.apple.com/id/app/sribuu-budget-money-manager/id1542637665)

### Inferences
- "Semua investasi dalam satu aplikasi" sudah menjadi klaim umum dan bukan pembeda.
- Jago mengikis nilai pelacak yang hanya memuat saham dan reksa dana. Ruang tersisa: emas fisik/digital, kripto, deposito, tabungan, properti, dan utang; pengguna tanpa RDN Jago; serta analisis per tujuan. Liputan Jago tidak menyebut emas atau kripto, tetapi pengecualian itu tidak dikonfirmasi resmi.
- Banyaknya proyek kecil dan GitHub menandakan minat pembuat dan hambatan masuk rendah, bukan bukti permintaan berbayar.

### Gaps
- Ajaib, Pintu, Finansialku: tidak ditemukan pernyataan resmi soal pelacakan aset luar. Status Finansialku, Sribuu, dan Zapfin pada 2026 tidak terkonfirmasi. Tidak ditemukan bukti penutupan aplikasi pelacak mana pun.
- Jumlah unduhan, rating, umur produk, dan ketersediaan Google Play untuk Rutinvestasi, CatatDuit, MonTrack, Weltrack, dan NetWort tidak terverifikasi. Ada beberapa produk berbeda bernama CatatDuit dan MonTrack.
- Tidak diketahui apakah pengembang independen bisa mengakses data KSEI.

## 2. Pelacak global: dukungan IDX, IDR, Antam, SBN; harga; open source

### Takeaway
Pelacak global mahal bagi pasar Indonesia, dan tidak ditemukan satu pun yang menyebut Antam atau SBN. Dukungan IDX Delta, getquin, Kubera, dan CoinStats tidak dapat dikonfirmasi. Ghostfolio dan Wealthfolio menarik sebagai rujukan, tetapi lisensi AGPL-3.0 membawa kewajiban.

### Cited Findings

| Produk | Harga (sumber sekunder, 2026) | Open source | Dukungan Indonesia |
|---|---|---|---|
| getquin | Gratis; Premium EUR 89,99/thn; Wealth EUR 149,99/thn — [Wealthypot](https://wealthypot.com/portfolio-trackers/getquin/), [StockMarketStack](https://stockmarketstack.com/tools/getquin) | Tidak ditemukan | Satu sumber mendaftar pasar EU, UK, US, CA saja |
| Delta | Gratis sampai 10 aset; PRO US$6,99/bln atau US$53,88/thn, batas 40 aset — [SaaSOdds](https://www.saasodds.com/blog/delta-alternatives). Sumber lain memberi angka berbeda (hingga US$99,99/thn) — [Holdy](https://holdyapp.com/blog/tools-and-apps/delta-alternatives/) | Tidak ditemukan | Tidak ditemukan |
| Kubera | Essentials US$250/thn, tanpa paket gratis, uji coba 14 hari — [SaaSOdds](https://www.saasodds.com/blog/delta-alternatives) | Tidak ditemukan | Tidak ditemukan |
| CoinStats | Sekitar US$13,99/bln (ditagih tahunan) atau US$18,99/bln; sumber saling bertentangan — [Bitget](https://www.bitget.com/academy/how-does-coinstats-compare-to-other-crypto-portfolio-trackers-in-terms-of-fees-and-supported-exchanges-in-2026) | Tidak ditemukan | Tidak ditemukan |
| Ghostfolio | Gratis self-host; hosted US$48/thn | AGPL-3.0 | Tidak dikonfirmasi |
| Wealthfolio | Aplikasi gratis; add-on Connect berbayar | AGPL-3.0 | Tidak dikonfirmasi |
| Portfolio Performance | Gratis | EPL-1.0 | Tidak dikonfirmasi |

Sumber tiga baris terakhir: [StockMarketStack](https://stockmarketstack.com/compare/ghostfolio-vs-portfolio-performance-vs-wealthfolio), [Greenline](https://usegreenline.com/en-ca/articles/wealthfolio-vs-ghostfolio). (Atribusi harga getquin, Delta, Kubera, dan CoinStats ke tautan tertentu bersifat terbaik-upaya karena hasil pencarian menggabungkan beberapa situs.)

- Sejak v3.9.1 (27 September 2026) Wealthfolio menyediakan APK Android di GitHub; tidak ada listing Google Play saat dicek pengulas pada 4 Oktober 2026. — [StockMarketStack](https://stockmarketstack.com/tools/wealthfolio)
- Ghostfolio adalah server web (PostgreSQL dan Redis); Wealthfolio aplikasi desktop/mobile dengan berkas SQLite lokal. — [StockMarketStack](https://stockmarketstack.com/compare/ghostfolio-vs-portfolio-performance-vs-wealthfolio)
- Yahoo Finance memuat saham IDX dengan akhiran .JK dalam IDR, dengan kuotasi tertunda. — [Yahoo Finance BBNI.JK](https://finance.yahoo.com/quote/BBNI.JK/)
- Contoh pelacak global gagal menangani IDX: Monize mengirim simbol tanpa .JK, sehingga bisa salah harga atau kosong. — [GitHub](https://github.com/kenlasko/monize/issues/2767)
- Portseido mengklaim melacak lebih dari 70 bursa dalam IDR untuk investor Indonesia. — [Portseido](https://www.portseido.com/portfolio-tracker/indonesia/)
- Portfolio X (iOS) menambahkan Bursa Efek Indonesia dan IDR pada versi 2.9. — [App Store](https://apps.apple.com/vn/app/portfolio-x-stock-tracker/id6482978134)

### Inferences
- Pelacak yang memakai Yahoo Finance secara teknis berpeluang memuat saham IDX, tetapi reksa dana Indonesia, harga buyback Antam, dan kupon SBN perlu input manual atau sumber lokal.
- Pelacak lokal (Rp29.000-49.000/bln) jauh lebih murah daripada Kubera, tetapi tidak selalu jauh lebih murah daripada Delta PRO tahunan.
- Memodifikasi kode AGPL-3.0 untuk produk tertutup berisiko lisensi; perlu telaah lisensi.

### Gaps
- Daftar bursa resmi Delta, getquin, Kubera, CoinStats, dan perilaku .JK di Ghostfolio/Wealthfolio/Portfolio Performance belum diperiksa.

## 3. Keluhan dan permintaan pengguna

### Takeaway
Bukti langsung lemah. Yang terbaca: AKSes KSEI dikeluhkan soal login, kecepatan, dan data; aplikasi jual-beli dikeluhkan terutama soal dana dan verifikasi. Reddit dan Kaskus tidak berhasil diakses atau ditemukan.

### Cited Findings
- AKSes Mobile KSEI di Android: ulasan mengeluhkan banner survei yang tak bisa ditutup setelah login, galat saat memuat data, dan lambat. — [AppBrain](https://www.appbrain.com/app/akses-mobile-ksei/com.kseimobile)
- AKSes di App Store: salah satu cuplikan menunjukkan rating 2,9 dari 271 penilaian (tanggal tidak jelas). Ulasan menyebut crash, gagal login, permintaan Face ID, saldo beda dengan versi web, dan portofolio saham tidak terlihat. — [App Store](https://apps.apple.com/id/app/akses-mobile-ksei/id1493505948)
- Pluang: keluhan top up, refund, dan penarikan cukup sering di ulasan terbaru. — [BrandList](https://brandlist.id/keuangan/investasi/pluang/)
- Studi sentimen ulasan Google Play menemukan proporsi ulasan negatif Bareksa tinggi. — [ResearchGate](https://www.researchgate.net/publication/394910603_Analisis_Sentimen_Pelanggan_Terhadap_Aplikasi_Investasi_di_Indonesia)
- Jurnal Untar membahas sulitnya memantau saham yang tersebar di beberapa broker dan pemakaian Excel untuk harga rata-rata. — [Untar](https://journal.untar.ac.id/index.php/jiksi/article/download/17848/9854/50772)
- Spreadsheet lokal sudah mengisi celah. Cashcrush punya tab saham, reksa dana, SBN, net worth, dan rebalancing. — [Cashcrush](https://clicky.id/cashcrush/portofolio). Template Andre mencakup saham, deposito, tabungan emas, reksa dana, obligasi ritel, dan saldo BPJS. — [Andre.id](https://template.andre.id/koleksi/lifetime-assets-tracker)

### Inferences
- Template yang memuat SBN, deposito, emas, dan BPJS sekaligus adalah sinyal bahwa cakupan aplikasi belum memenuhi sebagian pengguna. Ini sinyal tidak langsung.
- Kecocokan saldo, kemudahan login, dan kecepatan layak menjadi syarat dasar kualitas.

### Gaps
- Tidak ada utas r/finansial atau Kaskus yang bisa dikutip. Rating dan ulasan Google Play untuk Bibit, Ajaib, dan pelacak lokal belum terbaca. Perlu 5-10 wawancara atau pembacaan ulasan manual sebelum membangun.

## 4. Tabungan pendidikan anak: yang ada dan yang kurang

### Takeaway
Goal setting sudah umum, tetapi berpusat pada produk di dalam aplikasi. Tidak ditemukan aplikasi yang menghubungkan target biaya per jenjang/anak dengan gabungan aset lintas platform (SBN, emas, reksa dana, tabungan).

### Cited Findings
- Bibit Goals: pengguna memilih tujuan, target dana, dan jangka waktu; aplikasi menghitung setoran bulanan dan menyarankan alokasi sesuai profil risiko. Pendidikan termasuk tujuan bawaan (artikel 2020). — [Bibit](https://blog.bibit.id/blog-1/2020/3/4/fitur-goal-setting-rencanakan-investasi-sesuai-tujuan-kamu)
- Panduan Bibit (2022): SBN dan reksa dana obligasi untuk 1-5 tahun; saham dan reksa dana saham untuk lebih dari 5 tahun. — [Bibit Weekly](https://blog.bibit.id/blog-1/bibit-weekly-30-juli-2022-kesimpulan-tentang-dana-pendidikan-anak)
- Bareksa menangani topik ini lewat artikel yang mempromosikan produk, misalnya artikel uang pangkal Rp80 juta (Januari 2026). — [Bareksa](https://www.bareksa.com/berita/reksa-dana/2026-01-12/uang-pangkal-sekolah-capai-rp80-juta-ini-cara-siapkan-biaya-pendidikan-pakai-reksa-dana/amp)
- Jago Junior diluncurkan 23 November 2026 untuk usia 10-17 tahun, fokus pada pengelolaan pengeluaran, belum untuk menabung. Orang tua dapat mengatur batas transaksi harian dan memantau riwayat. — [Infobank](https://infobanknews.com/jago-junior-hadir-di-aplikasi-bank-jago-ini-fitur-transaksi-dan-pengamanannya), [CNBC Indonesia](https://www.cnbcindonesia.com/market/20261123141223-17-787630/kejar-pertumbuhan-dpk-bank-jago--arto--bidik-tabungan-anak/amp)
- Kenaikan biaya sangat bervariasi menurut wilayah. Pendidikan tinggi di Kalimantan Selatan naik 10,99% yoy (November 2026). — [Radar Banjarmasin](https://radarbanjarmasin.jawapos.com/pendidikan/2612010059/biaya-pendidikan-tinggi-di-kalsel-naik-1099-persen-dalam-setahun). Kelompok pendidikan di Kalimantan Utara hanya 0,33% yoy (November 2026). — [Berau Post](https://beraupost.jawapos.com/kaltara/2612060004/biaya-pendidikan-di-kaltara-alami-inflasi-tahunan-033-persen-pada-november-2026-ini-pemicunya)
- Klaim industri "15-20% per tahun" berasal dari artikel Bareksa 2021, bukan data BPS. — [Bareksa](https://www.bareksa.com/berita/belajar-investasi/2021-06-07/jelang-tahun-ajaran-baru-sekolah-ini-6-tips-siapkan-dana-pendidikan)

### Inferences
- Fitur yang tampak kurang: menandai porsi aset di berbagai aplikasi untuk satu anak; target per jenjang; asumsi kenaikan biaya yang bisa diubah per kota/kampus; jadwal pemindahan ke aset aman menjelang masuk kuliah; pencocokan jatuh tempo SBN dengan tahun masuk; akses bersama suami-istri; mode syariah.
- Aplikasi sebaiknya tidak mematok inflasi 15-20%; tampilkan skenario rendah, sedang, dan tinggi.

### Gaps
- Angka nasional inflasi pendidikan Juni 2026 bertentangan antar laporan (3,17% vs 1,27% yoy) dan jangan dipakai tanpa cek BPS.
- Tidak ada survei tentang porsi orang tua yang menyiapkan dana, asumsi kalkulator Bibit, atau versi Goals 2026.

## 5. Ukuran pasar dan kepemilikan lintas aplikasi

### Takeaway
Basis pengguna besar dan tumbuh: 35,78 juta SID, 23,69 juta akun konsumen kripto, sekitar 1,13 juta investor SBN ritel, dan sekitar 5,7 juta nasabah bank emas. Tidak ada data langsung tentang jumlah aplikasi per orang, tetapi data SID mengindikasikan jutaan orang terdaftar di lebih dari satu kelas aset.

### Cited Findings

| Kelas aset | Angka | Tanggal | Sumber |
|---|---|---|---|
| Pasar modal (total SID) | 35.781.181, naik 76% | 21 Des 2026 | [Bisnis](https://market.bisnis.com/read/20261223/7/2031856/ksei-jumlah-investor-pasar-modal-ri-tumbuh-76-jadi-3578-juta) |
| Reksa dana | 34.480.763 SID | Des 2026 | [Liputan6](https://www.liputan6.com/bisnis/read/8359245/ksei-investor-pasar-modal-bertambah-15-juta-sepanjang-2026) |
| Saham (C-BEST) | 10.561.498 SID | Des 2026 | [Investortrust](https://investortrust.id/market/126512/investor-pasar-modal-ri-melonjak-76-di-2026-tetapi-gairah-transaksi-saham-melemah) |
| SBN (KSEI) | 1.688.671 SID | Des 2026 | [Investortrust](https://investortrust.id/market/126512/investor-pasar-modal-ri-melonjak-76-di-2026-tetapi-gairah-transaksi-saham-melemah) |
| SBN ritel (pemerintah) | sekitar 1,13 juta | pertengahan Des 2026 | [Okezone](https://economy.okezone.com/read/2026/12/14/320/3259816/investor-sbn-ritel-tembus-1-13-juta-orang-pada-2026-penerbitan-capai-rp167-71-triliun) |
| Kripto (akun konsumen) | 23,69 juta | Okt 2026 | [Investortrust](https://investortrust.id/market/124964/ojk-catat-jumlah-konsumen-kripto-ri-tembus-23-69-juta-per-oktober-2026) |
| Bank emas (Pegadaian + BSI) | 5,7 juta, dari 3,2 juta pada Feb 2025 | Mar 2026 | [Kontan](https://keuangan.kontan.co.id/news/emas-jadi-investasi-andalan-menko-airlangga-nasabah-bullion-bank-naik-jadi-57-juta) |

- Penerbitan SBN ritel 2026 mencapai Rp167,71 triliun. — [Okezone](https://economy.okezone.com/read/2026/12/14/320/3259816/investor-sbn-ritel-tembus-1-13-juta-orang-pada-2026-penerbitan-capai-rp167-71-triliun); naik 9,6% dari 2025. — [Bareksa](https://www.bareksa.com/berita/sbn/2026-12-09/rekap-penjualan-sbn-ritel-2026-rp167-triliun-naik-96)
- Investor bertambah tetapi transaksi ritel melemah: porsi ritel 37% pada November 2026, turun dari 48% pada Oktober. — [KabarBursa](https://www.kabarbursa.com/makro/jumlah-investor-terus-bertambah-sepanjang-2026-mengapa-transaksi-ritel-justru-menyusut)
- Survei Muda Bicara ID (1-30 Maret 2026, 800 responden usia 17-40): saham/reksa dana digital 23,1%, emas fisik 18,4%, emas digital 12,6%, kripto 11,6%. — [GoodStats](https://data.goodstats.id/statistic/anak-muda-kian-melek-investasi-emas-jadi-instrumen-favorit-2026-CbGSt)

### Inferences
- **Hitungan sendiri:** 34,48 + 10,56 + 1,69 = 46,73 juta keanggotaan kelas, dibanding 35,78 juta SID unik. Kelebihan 10,95 juta berarti sekurangnya sekitar 9,3 juta SID (sekitar 26%) terdaftar di dua kelas atau lebih (10,95 dikurangi 1,69, karena yang terdaftar di ketiganya tak bisa melebihi jumlah SID SBN). Asumsi: tanggal sama dan tiap kelas adalah bagian dari total. Terdaftar tidak sama dengan memegang saldo aktif, dan dua kelas tidak sama dengan dua aplikasi.
- Angka kripto, emas, dan SID tidak boleh dijumlahkan: orangnya tumpang tindih, dan satu orang dapat punya beberapa akun kripto.
- Selisih SBN KSEI (1,69 juta) dan pemerintah (1,13 juta) kemungkinan karena cakupan berbeda; penyebabnya tidak ditemukan.
- SBN adalah ceruk kecil tetapi jumlah investornya bernilai: penerbitan 2026 dibagi seluruh investor kumulatif setara kira-kira Rp148 juta per orang. Ini hitungan kasar, bukan rata-rata pembelian.

### Gaps
- Tidak ada survei jumlah aplikasi investasi per orang. Angka tabungan emas Pegadaian dan BSI berbeda-beda cakupan antar laporan.

## 6. Monetisasi dan harga di Indonesia

### Takeaway
Pelacak lokal umumnya freemium dengan langganan Rp29.000-49.000/bulan. Aplikasi investasi memberikan pemantauan gratis dan mendapat uang dari jalur lain, sehingga pelacak berbayar harus menjual sesuatu yang lebih dari sekadar ringkasan saldo.

### Cited Findings

| Model | Contoh dan harga |
|---|---|
| Freemium langganan | [Rutinvestasi](https://rutinvestasi.com/) Rp49.000/bln atau Rp490.000/thn, trial Pro 7 hari; [CatatDuit](https://www.catatduit.app/) Rp49.000/bln; [MonTrack](https://moneytracker.id/) Pro Rp30.000/bln; [Weltrack](https://weltrack.online/) Rp29.000/bln, klaim hemat 45% bila tahunan |
| Beli sekali | [Money Lover](https://apps.apple.com/id/app/money-lover-money-manager/id486312413) lifetime Rp209.000 atau Rp399.000 (listing App Store beda tanggal) |
| Langganan tambahan | Money Lover, tautan rekening: Rp19.000/bln atau Rp199.000/thn (tanggal listing tidak jelas) — [App Store](https://apps.apple.com/id/app/money-lover-money-manager/id486312413) |
| Langganan alat saham | [Stockbit Pro](https://stockbit.com/info/pro-tools) Rp150.000-250.000/bln tergantung durasi; nasabah sekuritasnya bisa memperoleh gratis (halaman tanpa tanggal) |
| Loyalitas berdasar dana | [Pluang Plus](https://pluang.com/akademi/berita-analisis/tarik-dana-tanpa-biaya-pluang-plus) otomatis dan gratis mulai nilai investasi bersih Rp100 juta |
| Langganan digratiskan sementara | [Finku](https://apps.apple.com/us/app/finku-budget-money-manager/id1587320325) US$3,99/bln atau US$27,99/thn; Premium gratis sampai Maret 2027 |

### Inferences
- Titik uji harga yang wajar: gratis untuk pencatatan dasar, lalu sekitar Rp29.000-49.000/bln atau sekali beli Rp200.000-400.000. Beli sekali cocok untuk aplikasi offline karena biaya server kecil.
- Finku menggratiskan Premium dapat menandakan langganan pencatat keuangan sulit dijual, tetapi alasannya tidak diketahui.

### Gaps
- Tidak ada data konversi berbayar, pendapatan, atau retensi. Harga Finansialku dan Sribuu tidak ditemukan.

## 7. Sintesis celah untuk ide aplikasi (inferensi)

### Takeaway
Celah terkuat adalah kedalaman pada aset khas Indonesia dan tujuan keluarga, bukan sekadar "semua aset di satu layar".

### Cited Findings
- Dasar bukti ada pada bagian 1-6. Tambahan: seorang pengembang proyek iOS lokal mencatat pengingat jatuh tempo dan kupon otomatis untuk deposito dan SBN belum dibuat. — [GitHub](https://github.com/krisnapramulyap/PersonalFinanceTracker/pull/111)

### Inferences

| Celah | Kekuatan bukti | Risiko |
|---|---|---|
| Kalender kupon dan jatuh tempo SBN/deposito, arus kas, pengingat | Sedang: tidak terlihat di pesaing mana pun | Hanya sekitar 1,13 juta investor SBN ritel; fitur mudah ditiru |
| Dana kuliah per anak yang menggabungkan aset lintas platform | Sedang: Goals Bibit berfokus pada investasi di dalam aplikasinya | Permintaan belum terbukti; data biaya kampus perlu dirawat |
| Emas gabungan: fisik per keping, Pegadaian, BSI, digital, dinilai dengan harga buyback | Sedang-rendah: pesaing punya emas, kedalamannya tak terverifikasi | Sumber data harga |
| Offline, tanpa kredensial, ekspor dan cadangan | Rendah sebagai pembeda: CatatDuit dan NetWorth Anda sudah mengklaim offline | Input manual melelahkan |
| Impor tangkapan layar/CSV | Rendah sebagai pembeda: Rutinvestasi, MonTrack, dan Trade, Inc. sudah punya | Biaya AI dan privasi |
| Konsolidasi saham dan reksa dana saja | Lemah: Jago dan AKSes sudah ada | Bersaing dengan data resmi |

### Gaps
- Sebelum membangun, cek langsung di Google Play apakah para pelacak lokal sudah punya kupon/jatuh tempo SBN dan tujuan pendidikan.
