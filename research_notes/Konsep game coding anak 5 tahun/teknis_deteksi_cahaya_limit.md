# Teknis: Deteksi Cahaya Gelap, Jarak Pandang, dan Limit Waktu Main (Web/PWA, Android, iOS)

Catatan riset, Desember 2026. Batasan jaringan: developer.mozilla.org, www.w3.org, developer.chrome.com, dan humanfactors.jmir.org **tidak bisa diakses** dari sesi ini (diblokir allowlist jaringan). Status Web API di bawah ini diambil dari cuplikan hasil pencarian, bukan dari membaca halaman aslinya. Bagian Gaps menandai mana yang perlu dicek ulang.

## Web: AmbientLightSensor, kamera, dan kecerahan layar

### Takeaway
Di web, AmbientLightSensor praktis belum bisa dipakai untuk produk: di Chromium masih di balik flag, dan Safari/Firefox tidak mendukung (lihat Gaps). Fallback yang realistis adalah kamera depan lewat getUserMedia dengan rata-rata luminans frame, diproses lokal. Itu butuh izin kamera dan hasilnya hanya perkiraan relatif, bukan lux. Web juga tidak punya API untuk membaca kecerahan layar.

### Cited Findings
- Dokumentasi Chrome mencantumkan `AmbientLightSensor` "behind the `#enable-generic-sensor-extra-classes` flag in Chromium", sama seperti Magnetometer. Postingan mailing list W3C tahun 2021 juga menyebut flag ini masih harus dinyalakan — [Chrome Generic Sensor doc (cuplikan pencarian)](https://developer.chrome.com/docs/capabilities/web-apis/generic-sensor.md.txt); [W3C public-device-apis log 2021](https://lists.w3.org/Archives/Public/public-device-apis-log/2021Sep/0033.html)
- Dulu API ini memakai flag lain, `chrome://flags/#enable-generic-sensor` (era Chrome Canary 2016) — [W3C mailing list 2016](https://lists.w3.org/Archives/Public/public-device-apis/2016Nov/0014.html)
- Spesifikasi W3C Ambient Light Sensor masih berstatus Working Draft (versi WD 12 Feb 2025) — [W3C TR WD-ambient-light-20250212](https://www.w3.org/TR/2025/WD-ambient-light-20250212/)
- Pencarian tidak menemukan bukti AmbientLightSensor sudah dirilis tanpa flag sampai 2025/2026 — [hasil pencarian, lihat Chromium sensor tree](https://chromium.googlesource.com/chromium/src/+/HEAD/third_party/blink/renderer/modules/sensor)

### Inferences
- Untuk PWA, anggap AmbientLightSensor **tidak tersedia**. Paling jauh, pakai feature-detect (`'AmbientLightSensor' in window`) sebagai progressive enhancement.
- Fallback kamera: `getUserMedia({video:{facingMode:'user'}})`, gambar frame ke canvas kecil (misalnya 32x32), hitung rata-rata luma (0.2126R+0.7152G+0.0722B) beberapa detik sekali, lalu buang frame. Jangan simpan atau kirim apa pun. Batasannya: auto-exposure kamera mengkompensasi gelap sehingga frame "dinormalisasi", wajah anak mendominasi frame, dan cahaya layar sendiri ikut menerangi wajah di ruang gelap. Jadi metode ini hanya mendeteksi kondisi "sangat gelap" secara kasar. Izin kamera di browser juga muncul berulang dan membingungkan anak 5 tahun.
- Web tidak punya API baca kecerahan layar. `prefers-color-scheme` hanya mencerminkan preferensi tema light/dark OS dan **tidak** mengindikasikan cahaya ruangan. Media query `light-level` sempat ada di draft Media Queries 5, tapi menurut pengetahuan umum tidak diimplementasikan browser (perlu verifikasi).
- Rekomendasi: di web, ganti deteksi otomatis dengan **check-in manual**. Sebelum main, tampilkan ikon lampu/matahari: "Lampunya sudah nyala?" Orang tua yang menjawab. Deteksi otomatis cukup di native Android.

### Gaps
- Tabel kompatibilitas MDN/caniuse untuk AmbientLightSensor dan nilai mitigasi privasi spesifikasi (pembulatan lux dan threshold check, sering disebut pembulatan ke 50 lux) tidak bisa diverifikasi karena MDN, w3.org/TR, dan developer.chrome.com diblokir di sesi ini.
- Status Safari/Firefox tidak terverifikasi dari sumber primer. Berdasarkan pengetahuan umum, keduanya tidak mendukung.

## Android: sensor cahaya (lux) dan kecerahan layar

### Takeaway
Android adalah platform terbaik untuk deteksi gelap. `Sensor.TYPE_LIGHT` memberi nilai lux langsung, ada di hampir semua perangkat (sensornya juga dipakai untuk auto-brightness), dan tidak butuh izin runtime.

### Cited Findings
- `TYPE_LIGHT` mengembalikan `event.values[0]` dalam satuan lx (illuminance). Sensor lingkungan bersifat hardware dan opsional, "with the exception of the light sensor, which most device manufacturers use to control screen brightness". Ketersediaannya tetap wajib dicek saat runtime — [Android Developers: Environment sensors](https://developer.android.com/develop/sensors-and-location/sensors/sensors_environment)
- Data sensor cahaya "usually requires no calibration, filtering". Daftarkan listener di `onResume()` dan unregister di `onPause()` agar baterai tidak terkuras — [Android Developers: Environment sensors](https://developer.android.com/develop/sensors-and-location/sensors/sensors_environment)
- Plugin Flutter `light` (v5.0.0): Android memakai Environment Sensors API tanpa izin runtime, stream lux berupa integer. Di iOS plugin ini memakai **SensorKit** (iOS 14+, perlu entitlement SensorKit dari Apple) — [pub.dev/packages/light](https://pub.dev/packages/light)
- Plugin Flutter `screen_brightness` (v2.1.x) mendukung Android, iOS, macOS, dan Windows. Ada getter `ScreenBrightness.instance.system` untuk membaca kecerahan sistem. Izin WRITE_SETTINGS hanya diperlukan untuk mengubah kecerahan sistem — [pub.dev/packages/screen_brightness](https://pub.dev/packages/screen_brightness)

### Inferences
- Implementasi: `SensorManager.getDefaultSensor(TYPE_LIGHT)`. Jika null, fallback ke check-in manual. Hitung rata-rata bergerak 3–5 detik, lalu terapkan hysteresis (lihat bagian threshold).
- Posisi sensor dekat kamera depan, jadi bisa tertutup tangan anak dan terbaca 0 lux sesaat. Karena itu peringatan baru dipicu setelah gelap bertahan lebih dari N detik.
- Kecerahan layar bisa dipakai sebagai sinyal tambahan. Contoh: lux rendah dan brightness layar tinggi menghasilkan kontras ekstrem, jadi tampilkan peringatan.

### Gaps
- Tidak ada data akurasi absolut sensor lux antar merek HP. Kalibrasinya diketahui bervariasi, tapi tidak ditemukan sumber kuantitatif.

## iOS: tidak ada API publik sensor cahaya

### Takeaway
iOS tidak punya API publik real-time untuk ambient light sensor. SensorKit memang menyediakan lux, tapi hanya untuk riset yang disetujui Apple dan datanya tertahan 24 jam, jadi tidak bisa dipakai. Alternatif yang ada adalah estimasi lewat metadata kamera (EXIF BrightnessValue/ISO/exposure). Kecerahan layar (`UIScreen.brightness`) bisa dibaca.

### Cited Findings
- Developer forum Apple: tidak ada cara resmi mengakses ambient light sensor. IOKit bukan API publik di iOS — [Apple Developer Forums 81806](https://developer.apple.com/forums/thread/81806); [Apple Developer Forums 72435](https://developer.apple.com/forums/thread/72435)
- Thread 2025/2026 soal iPhone Air: tidak ada API publik untuk iluminansi/kromatisitas real-time. `SRAmbientLightSample` (SensorKit) punya lux dan kromatisitas tapi ada holding period 24 jam — [Apple Developer Forums 850773](https://developer.apple.com/forums/thread/850773); [SRAmbientLightSample doc](https://developer.apple.com/documentation/sensorkit/srambientlightsample.md)
- Entitlement SensorKit `com.apple.developer.sensorkit.reader.allow` hanya diberikan untuk studi riset yang disetujui. Data baru tertahan 24 jam sebelum bisa diakses — [Apple entitlement doc](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.sensorkit.reader.allow.md); [Apple Forums 810406](https://developer.apple.com/forums/thread/810406)
- Workaround umum: baca `kCGImagePropertyExifBrightnessValue` dari metadata frame kamera. Nilainya mencerminkan apa yang "dilihat" kamera, bukan sensor ambient yang sebenarnya. Pernah ada bug nilai EXIF brightness di iOS 9.0–9.1 — [Apple Forums 19745](https://developer.apple.com/forums/thread/19745); [B4X forum solusi](https://www.b4x.com/android/forum/threads/a-solution-for-getting-ambient-light-brightness.63106)
- ARKit memberikan akses data EXIF frame kamera di iOS 16+ — [Unity ARKit camera docs](https://docs.unity3d.com/Packages/com.unity.xr.arkit@6.3/manual/arkit-camera.html)
- Pedoman App Store kategori Kids (1.3/5.1.4): tidak boleh ada tautan keluar atau pembelian kecuali di balik parental gate, tidak boleh mengirim PII atau informasi perangkat ke pihak ketiga, dan secara umum tidak boleh ada analitik atau iklan pihak ketiga. Aplikasi yang mengumpulkan foto/video dari anak wajib punya kebijakan privasi dan patuh COPPA/GDPR — [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- Halaman Kids apps Apple tidak memuat larangan eksplisit penggunaan kamera — [Apple: Kids apps](https://developer.apple.com/app-store/kids-apps/)

### Inferences
- Plugin Flutter `light` di iOS **tidak bisa dipakai** untuk aplikasi konsumen karena bergantung pada SensorKit (entitlement riset dan delay 24 jam).
- Opsi iOS: (a) AVCaptureSession kamera depan resolusi rendah, ambil `BrightnessValue` dari metadata EXIF tiap sample buffer. BrightnessValue berskala APEX (Bv). Ini perkiraan kasar dan belum terkalibrasi resmi ke lux. (b) Check-in manual oleh orang tua (paling ramah privasi dan review). Pemakaian kamera wajib disertai `NSCameraUsageDescription` dan penjelasan bahwa diproses lokal. Di aplikasi kategori Kids, ini menambah risiko friksi saat review dan kekhawatiran orang tua.
- `UIScreen.main.brightness` (0–1) bisa dibaca dan mencerminkan auto-brightness, jadi secara tidak langsung berkorelasi dengan cahaya ruangan jika auto-brightness aktif. Ini sinyal murah tanpa izin, tapi tidak bisa diandalkan bila orang tua mengatur brightness manual.

### Gaps
- Tidak ditemukan dokumentasi Apple yang memetakan EXIF BrightnessValue ke lux. Angka absolutnya belum terverifikasi.
- Halaman dokumentasi `UIScreen.brightness` tidak dibuka langsung. Ketersediaan getter-nya terkonfirmasi tidak langsung lewat plugin screen_brightness (iOS supported, getter system).

## Threshold lux praktis dan hysteresis

### Takeaway
Tidak ada standar pediatri resmi untuk lux minimum saat main tablet. Panduan industri dan sekolah menyebut 300–500 lux untuk kenyamanan dan sekitar 500 lux untuk meja belajar. Penelitian 2026 menemukan iluminansi ruangan yang lebih tinggi saat anak prasekolah memakai tablet berasosiasi dengan sumbu bola mata yang lebih pendek (kurang miopik).

### Cited Findings
- Studi JMIR Human Factors 2026 terhadap 199 anak prasekolah: median iluminansi ambien saat penggunaan tablet berasosiasi terbalik secara signifikan dengan axial length. Studi ini cross-sectional (bukan kausal) dan tidak memberi target lux — [JMIR Human Factors 2026;13:e79266](https://humanfactors.jmir.org/2026/1/e79266)
- Kisaran nyaman 300–500 lux. Standar Taiwan CNS 12112 untuk membaca/menulis sekitar 500–750 lux. Standar meja sekolah dasar Kemendikbud Taiwan sekitar 500 lux (sumber produsen lampu, bukan klinis) — [BenQ: choosing light bulbs for kids](https://academy.benq.com/content/b2c/en-us1/knowledge-center-new/eye-protection/choosing-light-bulbs-for-kids.html); [BenQ zh-tw](https://www.benq.com/zh-tw/reading/mindduo/eye-protection/choosing-light-bulbs-for-kids.html)
- Membaca dalam gelap tidak menyebabkan kerusakan permanen, tapi bisa menyebabkan eye strain jangka pendek — [Canadian Association of Optometrists](https://opto.ca/health-library/why-proper-lighting-is-important-while-reading)
- AOSP: sistem baru mengubah jam bila selisihnya lebih dari beberapa detik (relevan untuk toleransi pada bagian limit waktu) — [AOSP Time overview](https://source.android.com/docs/core/connect/time)

### Inferences
- Usulan ambang (desain, bukan standar klinis):
  - **< 50 lux**: "terlalu gelap". Jeda game, tampilkan karakter maskot "Nyalakan lampu dulu yuk" (audio, tanpa teks).
  - **50–150 lux**: peringatan lembut (ikon lampu berkedip), game tetap jalan.
  - **≥ 150 lux** (ideal ≥ 300): normal.
- Hysteresis: masuk mode gelap jika rata-rata 5 detik < 50 lux, keluar hanya jika rata-rata > 100 lux selama 3 detik. Ini mencegah kedip-kedip saat tangan menutupi sensor.
- Sediakan "kalibrasi" opsional di menu orang tua: rekam lux ruangan saat lampu nyala dan mati, lalu set ambang di tengahnya. Berguna karena sensor antar-HP bervariasi.

### Gaps
- Sumber primer JMIR tidak bisa dibuka (host diblokir). Detail angka median lux dan metode pengukurannya belum diverifikasi.
- Tidak ditemukan pedoman WHO/AAP/IDAI yang menetapkan lux minimum untuk layar anak.

## Deteksi jarak pandang (viewing distance)

### Takeaway
Layak di native lewat ukuran wajah atau jarak antar-mata dari kamera depan (ML Kit/Vision), tapi semua perkiraannya kasar. Fitur bawaan Apple Screen Distance (iOS 17+) sudah melakukannya di tingkat OS untuk anak di bawah 13 tahun. Sebaiknya game merekomendasikan fitur OS itu daripada membuat sendiri.

### Cited Findings
- Apple Screen Distance (iOS 17): memakai kamera TrueDepth, memperingatkan bila perangkat dipegang lebih dekat dari 12 inci (~30 cm) dalam waktu lama. Fitur ini aktif default untuk anak di bawah 13 tahun dalam Family Sharing, dengan tujuan membangun kebiasaan sehat yang bisa menurunkan risiko miopia — [Apple Support 105007](https://support.apple.com/105007); [Apple Support HT213862](https://support.apple.com/HT213862)
- Butuh TrueDepth: iPhone XS ke atas dan iPad Pro 11"/12.9" 2018+ — [MacRumors](https://www.macrumors.com/2023/06/15/ios-17-screen-distance-feature)
- Peringatannya berupa layar penuh yang hilang setelah jarak diperbaiki — [Romper](https://www.romper.com/parenting/apple-new-vision-health-feature-for-kids)
- Kritik: sekadar menjauhkan HP kemungkinan tidak menyelesaikan miopia — [Business Insider](https://www.businessinsider.in/how-to-turn-on-off-screen-distance-iphone-ios-17-2023-9)

### Inferences
- DIY Android/iOS: ML Kit Face Detection (Android/iOS) atau Vision `VNDetectFaceLandmarksRequest` (iOS) memberi bounding box/landmark mata. Rumus pinhole: jarak ≈ (IPD rata-rata anak ~5 cm × focal length piksel) / jarak mata dalam piksel. Error kira-kira ±20–30% tanpa kalibrasi. Cukup untuk ambang "terlalu dekat < 25–30 cm". Implikasinya kamera menyala terus, jadi baterai, izin, dan privasi (anak sangat sensitif) jadi beban.
- Rekomendasi MVP: jangan pakai kamera. Arahkan orang tua untuk menyalakan Screen Distance (iOS) atau fitur sejenis di Android (misalnya Samsung Kids/Digital Wellbeing, belum diverifikasi). Masukkan pengingat "jauhkan layar" berupa animasi maskot tiap N menit.

### Gaps
- Fitur jarak bawaan Android (Samsung/Google) tidak diteliti dalam sesi ini.
- Akurasi ML Kit untuk estimasi jarak pada wajah anak tidak ditemukan sumbernya.

## Penegakan limit waktu dan cooldown yang sulit dibobol

### Takeaway
Gabungkan jam dinding (wall clock) dengan jam monotonik (Android `SystemClock.elapsedRealtime`, iOS `ProcessInfo.systemUptime`/`CLOCK_MONOTONIC`), dan opsional waktu server. Cooldown dihitung dari waktu nyata yang sudah berlalu. Pembukaan kunci ada di balik parental gate. Untuk penegakan level OS, arahkan ke Google Family Link atau Apple Screen Time. Screen Time API (FamilyControls) hanya relevan untuk aplikasi parental control dan butuh entitlement khusus, jadi berlebihan untuk game.

### Cited Findings
- Android: `System.currentTimeMillis()` bisa diubah pengguna, sedangkan `SystemClock.elapsedRealtime()` (sejak boot, termasuk deep sleep) tidak bisa diubah pengguna. Broadcast `ACTION_TIME_CHANGED` (TIME_SET) dan `ACTION_TIMEZONE_CHANGED` memberi tahu bila jam diubah — [Android SystemClock reference](https://developer.android.com/reference/android/os/SystemClock.html)
- Celah: broadcast tidak diterima setelah app di-force-stop. `elapsedRealtime` reset saat reboot, sehingga "ubah jam lalu reboot" bisa membobol metode delta — [Stack Overflow arsip: detect clock change after force stop](https://kaweah.freedombox.rocks/kiwix/stackoverflow.com_en_all_2023-11/questions/47151170/detect-user-change-clock-time-after-force-stop-app)
- Apple Screen Time API terdiri dari tiga framework: FamilyControls (otorisasi), ManagedSettings (restriksi), DeviceActivity (monitoring). Sejak iOS 16 bisa mengotorisasi pengguna individu. Untuk distribusi diperlukan entitlement Family Controls (Distribution) yang harus diajukan. Developer melaporkan bug threshold DeviceActivity di iOS 26.x — [Apple Screen Time API docs](https://developer.apple.com/documentation/screentimeapidocumentation.md); [WWDC22 What's new in Screen Time API](https://developer.apple.com/videos/play/wwdc2022/110336/); [Apple Forums: Family Controls](https://developer.apple.com/forums/tags/family-controls)
- Parental gate menurut Apple adalah "adult-level tasks", contohnya soal matematika atau menjawab pertanyaan. Untuk anak pra-baca, Apple menyarankan "voiceover prompt" agar anak tahu harus memanggil orang tua. Parental gate wajib untuk kategori Kids — [Apple: Kids apps](https://developer.apple.com/app-store/kids-apps/)

### Inferences
- Algoritma yang disarankan (offline-first):
  1. Simpan state `{sessionStartWall, sessionStartMono, bootId/lastMono, playedMsToday, cooldownUntilWall, cooldownRemainingMs}` di storage lokal (SharedPreferences/Keychain/IndexedDB), ditandatangani HMAC agar tidak mudah diedit.
  2. Hitung waktu bermain hanya dari selisih jam monotonik saat app foreground (tick tiap detik, persist tiap 10 detik).
  3. Cooldown disimpan sebagai **sisa durasi** dan dikurangi oleh waktu monotonik yang berlalu. Bila terdeteksi reboot (mono < lastMono), pakai selisih wall clock **hanya jika positif dan masuk akal**. Jika jam mundur, jangan pernah mengurangi cooldown (anggap 0 berlalu).
  4. Jika online, sinkronkan dengan waktu server/NTP sebagai otoritas (opsional, tanpa PII).
  5. Anti-reinstall: risiko kecil untuk anak 5 tahun. Di iOS, Keychain bertahan setelah uninstall. Di Android, Auto Backup bisa membantu.
- Anak 5 tahun kemungkinan besar tidak akan mengubah jam sistem. Ancaman realistisnya adalah menutup dan membuka app, kill app, atau reinstall oleh kakak. Langkah 1–3 sudah cukup.
- Parental gate untuk anak 5 tahun yang belum lancar membaca dan berhitung: soal matematika ringan (misalnya "17 × 3") masih efektif. Alternatif lain: tekan-tahan dua titik selama 3 detik, instruksi teks seperti "geser angka tujuh puluh dua", atau PIN 4 digit yang diatur orang tua. Hindari soal yang bisa ditebak lewat gambar.
- Kelembutan UX: sebelum limit habis beri peringatan 2 menit, biarkan level yang sedang berjalan selesai, lalu tampilkan animasi maskot "tidur" dan countdown visual (jam pasir). Tidak ada tombol "lanjut" kecuali lewat gate.
- Integrasi OS: cukup tampilkan panduan di menu orang tua untuk mengatur Family Link (Android) atau Screen Time (iOS). Menggunakan FamilyControls di dalam game tidak sepadan (entitlement, kompleksitas, bug).
- Angka "anjuran dokter": aturan 20-20-20 dan batas screen time anak 2–5 tahun (AAP/WHO sekitar ≤1 jam/hari) belum diverifikasi dalam riset ini (lihat Gaps). Jadikan nilai default yang bisa diatur, misalnya sesi 15–20 menit, istirahat 30–60 menit, maksimal 1 jam/hari.

### Gaps
- Dokumentasi resmi Google Family Link API untuk developer tidak diteliti. Sepengetahuan umum tidak ada API publik untuk mengintegrasikan limit game ke Family Link.
- Rekomendasi medis (AAP/WHO/IDAI, aturan 20-20-20) tidak diverifikasi di sesi ini. Kemungkinan dicakup peneliti lain.
- Mekanisme setara monotonik di web (`performance.now()` hanya per-halaman) tidak tahan reload. PWA paling rentan karena localStorage bisa dihapus, jadi di web perlu waktu server jika ingin robust.

## Rekomendasi tech stack untuk tim kecil/solo (Android + iOS + Web)

### Takeaway
Tidak ditemukan perbandingan berkualitas khusus game edukasi anak. Berdasarkan kebutuhan (UI drag-and-drop blok coding sederhana, audio narasi, akses sensor/kamera native, satu codebase), **Flutter + Flame** paling seimbang. **Godot** unggul untuk animasi atau game yang lebih "game", tapi akses sensor native perlu plugin. **PWA murni** paling mudah didistribusikan, tapi paling lemah untuk deteksi cahaya dan penegakan limit.

### Cited Findings
- Flame adalah engine game Flutter paling populer (game loop, sprite, collision, audio) — [LogRocket: comparing Flutter game engines](https://blog.logrocket.com/comparing-flutter-game-engines)
- Artikel 2026: Flutter jalur cepat dan murah untuk game kecil, "None of this makes Flutter a AAA engine". Tim game-only tanpa pengalaman Flutter disarankan memakai engine khusus (opini) — [DEV: Flutter game development in 2026](https://dev.to/synfinity-dynamics-pvt-ltd/flutter-game-development-in-2026-can-you-build-real-games-with-flutter-peh)
- Godot gratis, open-source berlisensi MIT, memakai sistem scene node dan GDScript, serta lintas platform — [SaaSHub Flutter vs Godot](https://www.saashub.com/compare-flutter-vs-godot-engine)
- Opini komunitas: bagi yang mulai dari nol tanpa pengalaman Flutter atau pindah dari Unity, Godot kemungkinan lebih cocok — [Lemmy](https://lemmy.nekusoul.de/post/425232/1642854)
- Plugin Flutter siap pakai: `light` (lux Android) dan `screen_brightness` (baca brightness Android/iOS) — [pub.dev light](https://pub.dev/packages/light); [pub.dev screen_brightness](https://pub.dev/packages/screen_brightness)

### Inferences
- Matriks ringkas:
  - **Flutter + Flame**: + satu codebase Android/iOS/Web, plugin sensor/kamera/ML Kit matang, UI anak (tombol besar, drag-drop) mudah. − Web build cukup berat, dan fitur sensor di web hilang.
  - **Godot 4**: + editor visual, animasi/tween bagus, gratis MIT, export web. − Akses sensor lux Android perlu plugin Android custom (mungkin JNI). Export web untuk proyek C# terbatas di Godot 4 (pengetahuan umum, perlu verifikasi), jadi gunakan GDScript.
  - **Unity**: + ekosistem besar. − Overhead dan biaya lisensi untuk tim kecil, ukuran build besar, dan web build berat di HP murah.
  - **PWA (mis. Phaser/PixiJS + Blockly-like)**: + tanpa store review, instan. − Tidak ada sensor cahaya, kamera hanya kasar, limit waktu mudah dibobol (hapus data situs), notifikasi iOS terbatas.
- Strategi yang disarankan: Flutter + Flame native Android/iOS sebagai produk utama. Web hanya sebagai demo, memakai check-in manual cahaya dan limit berbasis server.
- Fallback cahaya per platform:
  - **Android**: TYPE_LIGHT, dengan check-in manual jika sensor tidak ada.
  - **iOS**: check-in manual dan sinyal `UIScreen.brightness`, plus opsi kamera EXIF jika orang tua mengizinkan.
  - **Web**: check-in manual, plus opsi kamera luma.

### Gaps
- Tidak ada sumber primer (dokumen export resmi Godot/Flutter) yang dibaca. Batasan export web (misalnya C# di Godot 4.x, ukuran bundle Flutter web) perlu diverifikasi di godotengine.org dan docs.flutter.dev.
- Tidak ditemukan studi kasus game edukasi anak yang membandingkan stack-stack ini.
