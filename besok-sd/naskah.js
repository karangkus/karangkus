// Semua kalimat yang diucapkan di game. Nama kunci = nama berkas di folder suara/ (mis. suara/halo.mp3).
// Mau pakai suara Ayah/Bunda? Rekam kalimatnya, simpan sebagai MP3 dengan nama yang sama, lalu timpa berkasnya.
const NASKAH = {
  "halo": "Halo, Kapten! Sebentar lagi kamu masuk SD. Pilih kaptenmu, yuk.",
  "peta": "Mau latihan apa? Ketuk gambarnya.",
  "misi_ok": "Misi sungguhan selesai! Satu bendera dipasang di sekolah.",
  "semua": "Semua bendera sudah terpasang. Kamu sudah banyak berlatih!",
  "istirahat": "Latihan hari ini cukup. Sekarang main tanpa layar, yuk!",

  "tas_intro": "Ini tas sekolahmu. Dengarkan sampai selesai, baru ambil barangnya.",
  "t1a": "Masukkan buku.",
  "t1b": "Masukkan botol minum.",
  "t1c": "Masukkan topi.",
  "t1d": "Masukkan kotak pensil.",
  "t2a": "Masukkan kotak pensil, lalu botol minum.",
  "t2b": "Masukkan buku, lalu kotak bekal.",
  "t2c": "Masukkan topi, lalu buku.",
  "t2d": "Masukkan dua buku.",
  "t3a": "Masukkan dua buku, lalu topi.",
  "t3b": "Masukkan kotak bekal, lalu botol minum, lalu topi.",
  "t3c": "Masukkan buku, lalu kotak pensil, lalu botol minum.",
  "t3d": "Masukkan topi, lalu dua kotak pensil.",
  "tas_ok1": "Kamu mendengarkan sampai selesai.",
  "tas_ok2": "Kamu ingat urutannya!",
  "tas_ok3": "Pelan-pelan, dan berhasil!",
  "tas_salah": "Hampir. Yuk, dengarkan sekali lagi.",
  "tas_rumah": "Yang ini ditinggal di rumah dulu, ya.",
  "tas_selesai": "Tasnya siap! Kamu menyiapkannya sendiri.",
  "misi_tas": "Sekarang misi sungguhan! Siapkan tasmu. Orang dewasa di rumah menyebutkan dua barang, lalu kamu yang mengambilnya.",

  "baris_intro": "Waktunya masuk kelas. Kalau ada bintang, ketuk tombol kaki untuk jalan. Kalau ada bulan, jadi patung. Jangan bergerak!",
  "baris_balik": "Sekarang aturannya dibalik! Bulan artinya jalan. Bintang artinya patung.",
  "baris_ups": "Ups! Kali ini jadi patung dulu.",
  "baris_ayo": "Ayo, ini waktunya jalan.",
  "baris_selesai": "Sampai di kelas! Kamu bisa menunggu tandanya.",
  "misi_baris": "Sekarang misi sungguhan! Main patung di rumah. Saat lagunya berhenti, jangan bergerak. Lalu gantian, kamu yang menghentikan lagunya.",

  "bicara_intro": "Di sekolah, kadang kita butuh bantuan. Kalau hatimu berdebar, tidak apa-apa. Kita tarik napas dulu.",
  "tarik": "Tarik napas.",
  "hembus": "Hembuskan pelan-pelan.",
  "ucap": "Sekarang giliranmu. Ucapkan dengan suara yang jelas!",
  "s_bekal": "Kotak bekalmu susah dibuka. Apa yang kamu lakukan?",
  "s_bekal_a": "Bu, tolong bantu bukakan.",
  "s_bekal_b": "Diam saja.",
  "s_bekal_c": "Banting kotaknya.",
  "s_bekal_bx": "Kalau diam saja, Bu Guru belum tahu kamu butuh bantuan.",
  "s_bekal_cx": "Kalau dibanting, makanannya tumpah. Ada cara lain.",
  "s_bekal_ok": "Tentu, Ibu bantu. Terima kasih sudah bilang.",
  "s_toilet": "Kamu ingin pipis, tapi pelajaran belum selesai. Apa yang kamu lakukan?",
  "s_toilet_a": "Bu, saya mau ke toilet.",
  "s_toilet_b": "Tahan sampai pulang.",
  "s_toilet_c": "Pergi diam-diam.",
  "s_toilet_bx": "Kalau ditahan, perutmu jadi tidak nyaman. Bu Guru pasti mengizinkan.",
  "s_toilet_cx": "Kalau pergi diam-diam, Bu Guru nanti mencarimu.",
  "s_toilet_ok": "Boleh, silakan. Nanti kembali ke kelas, ya.",
  "s_paham": "Bu Guru sudah menjelaskan, tapi kamu belum mengerti. Apa yang kamu lakukan?",
  "s_paham_a": "Bu, saya belum mengerti.",
  "s_paham_b": "Pura-pura mengerti.",
  "s_paham_c": "Tidak usah ikut belajar.",
  "s_paham_bx": "Kalau pura-pura, Bu Guru tidak tahu harus mengulang.",
  "s_paham_cx": "Kamu tetap bisa ikut. Bu Guru senang ditanya.",
  "s_paham_ok": "Tidak apa-apa. Ibu jelaskan sekali lagi, ya.",
  "s_pensil": "Pensilmu patah. Temanmu punya dua pensil. Apa yang kamu lakukan?",
  "s_pensil_a": "Boleh aku pinjam pensilmu?",
  "s_pensil_b": "Tidak usah menulis.",
  "s_pensil_c": "Ambil saja pensilnya.",
  "s_pensil_bx": "Kamu tetap bisa menulis. Coba bilang ke temanmu.",
  "s_pensil_cx": "Kalau langsung diambil, temanmu bisa sedih. Kita minta izin dulu.",
  "s_pensil_ok": "Boleh! Ini, pakai saja.",
  "s_lutut": "Kamu jatuh di halaman, dan lututmu sakit. Apa yang kamu lakukan?",
  "s_lutut_a": "Bu, lutut saya sakit.",
  "s_lutut_b": "Sembunyi saja.",
  "s_lutut_c": "Lanjut lari kencang.",
  "s_lutut_bx": "Kalau sembunyi, Bu Guru tidak bisa mengobati lukamu.",
  "s_lutut_cx": "Kalau lari lagi, lututmu bisa tambah sakit.",
  "s_lutut_ok": "Sini, Ibu bersihkan dulu lukanya.",
  "bicara_selesai": "Kamu berani bicara. Orang dewasa jadi tahu cara membantumu.",
  "misi_bicara": "Sekarang misi sungguhan! Main sekolah-sekolahan. Orang dewasa di rumah jadi guru, dan kamu minta izin ke toilet.",

  "urut_makan": "Waktunya istirahat! Mana yang dilakukan dulu? Ketuk gambarnya berurutan.",
  "urut_toilet": "Sekarang kita ke toilet. Mana yang dilakukan dulu?",
  "urut_sepatu": "Sekarang pakai sepatu. Mana yang dilakukan dulu?",
  "k_cuci": "Cuci tangan pakai sabun.",
  "k_buka": "Buka kotak bekal.",
  "k_makan": "Makan pelan-pelan.",
  "k_sampah": "Buang sampah di tempatnya.",
  "k_ketuk": "Ketuk pintunya dulu.",
  "k_pipis": "Pipis di kloset.",
  "k_siram": "Siram sampai bersih.",
  "k_kaus": "Pakai kaus kaki.",
  "k_sepatu": "Masukkan kaki ke sepatu.",
  "k_rekat": "Rapatkan perekatnya.",
  "urut_salah": "Hmm, ada yang dilakukan sebelum itu. Yang mana, ya?",
  "urut_selesai": "Urutannya pas! Kamu bisa melakukannya sendiri.",
  "misi_urut": "Sekarang misi sungguhan! Buka dan tutup kotak bekalmu sendiri, lima kali. Hitung keras-keras, ya!"
};

/* ---------- Di kelas: huruf, angka, menulis, membaca ---------- */
const HURUF = { a:"apel", b:"buku", c:"cangkir", d:"dadu", e:"ember", f:"foto", g:"gelas", h:"hujan", i:"ikan", j:"jeruk", k:"kaki", l:"lilin", m:"meja", n:"nanas", o:"orang", p:"pensil", q:"", r:"roti", s:"sapu", t:"topi", u:"ular", v:"vas", w:"wortel", x:"", y:"yoyo", z:"" };
const ANGKA = ["nol", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh"];
const KATA = [["bu","ku"], ["to","pi"], ["bo","la"], ["me","ja"], ["ro","ti"], ["da","du"], ["sa","pu"], ["su","su"], ["ka","ki"], ["ba","ju"]];
Object.assign(NASKAH, {
  "kelas": "Ini kelasmu. Mau latihan apa?",
  "nama_label": "Ini label nama. Yang mana namamu?",
  "nama_label_x": "Itu nama temanmu. Lihat huruf pertamanya.",
  "nama_susun": "Sekarang susun namamu. Mulai dari huruf pertama.",
  "nama_susun_x": "Hampir. Lihat label namamu, lalu coba lagi.",
  "huruf_x": "Belum pas. Dengarkan lagi, ya.",
  "nama_selesai": "Kamu mengenali huruf-huruf di namamu.",
  "misi_nama": "Sekarang misi sungguhan! Cari huruf pertama namamu di rumah. Coba lihat di buku atau bungkus makanan.",
  "angka_x": "Belum pas. Dengarkan lagi, ya.",
  "ambil_kurang": "Masih kurang. Ambil lagi, ya.",
  "ambil_lebih": "Kebanyakan. Ketuk pensil di kotak untuk mengembalikannya.",
  "ambil_ok": "Jumlahnya pas!",
  "engklek": "Sekarang main engklek!",
  "engklek_x": "Lihat kotak sesudahnya. Yang mana, ya?",
  "angka_selesai": "Kamu berhitung satu per satu sampai pas.",
  "misi_angka": "Sekarang misi sungguhan! Buat engklek sepuluh kotak, lalu lompat sambil berhitung.",
  "tulis": "Ikuti garisnya dengan jarimu. Mulai dari titik merah.",
  "tulis_lagi": "Sekarang yang ini.",
  "tulis_selesai": "Jarimu sudah hafal jalannya. Nanti coba dengan pensil, ya.",
  "misi_tulis": "Sekarang misi sungguhan! Tulis namamu di kertas dengan pensil. Lalu tempel di pintu kamar.",
  "baca": "Dengarkan dua bunyi ini. Kalau digabung, jadi apa?",
  "baca_sendiri": "Ketuk hurufnya untuk mendengar bunyinya. Lalu pilih gambarnya.",
  "baca_x": "Belum pas. Kita gabungkan pelan-pelan.",
  "baca_selesai": "Kamu menggabungkan bunyi jadi kata. Itu awal dari membaca!",
  "misi_baca": "Sekarang misi sungguhan! Pilih tiga benda di rumah. Ucapkan namanya sambil bertepuk tangan. Me, ja. Meja!"
});
for (const [h, k] of Object.entries(HURUF)) {
  const H = h.toUpperCase();
  NASKAH["h_" + h] = `${H}.`;
  NASKAH["c_" + h] = `Cari huruf ${H}.`;
  NASKAH["w_" + h] = k ? `Ya, ini huruf ${H}. ${H}, ${k}.` : `Ya, ini huruf ${H}.`;
}
ANGKA.forEach((n, i) => {
  if (!i) return;
  NASKAH["n_" + i] = n[0].toUpperCase() + n.slice(1) + ".";
  NASKAH["a_" + i] = `Cari angka ${n}.`;
  NASKAH["p_" + i] = `Ambil ${n} pensil.`;
  if (i < 4) NASKAH["m_" + i] = `Maju ${n} langkah.`;
});
for (const k of KATA) { NASKAH["kt_" + k.join("")] = `Digabung jadi ${k.join("")}!`; for (const s of k) NASKAH["sk_" + s] = s + "."; }
if (typeof module !== "undefined") module.exports = NASKAH;
