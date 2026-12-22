// Kancil Sang Petualang Cilik — Dunia 1 sampai 7 (Tahap Inti, 70 Level!)
// Berdasarkan Konsep v4 & Full Assets v4

const WORLDS = {
  1: {
    id: 1,
    name: 'Hutan Ujung Kulon',
    region: 'Jawa',
    friend: 'Kukang',
    friendSprite: 'kukang',
    buildingSprite: 'rumah_pohon',
    mapSprite: 'peta_1',
    modeLabel: 'Tap & Go',
    concept: 'Membilang langkah (3×3)',
    fact: 'Kukang adalah hewan malam yang bergerak sangat pelan di hutan Jawa. Ia suka tidur dan mengingatkan kita untuk istirahat!'
  },
  2: {
    id: 2,
    name: 'Desa Jatiluwih',
    region: 'Bali',
    friend: 'Jalak Bali',
    friendSprite: 'jalak',
    buildingSprite: 'pondok_bali',
    mapSprite: 'peta_2',
    modeLabel: 'Susun Kartu',
    concept: 'Susun 2–4 kartu & angka 1–9',
    fact: 'Jalak Bali berbulu putih bersih dengan topeng biru cerah di sekitar matanya. Ia satwa asli Pulau Bali yang sangat langka!'
  },
  3: {
    id: 3,
    name: 'Pasar Terapung',
    region: 'Banjarmasin',
    friend: 'Bekantan',
    friendSprite: 'bekantan',
    buildingSprite: 'perahu_pasar',
    mapSprite: 'peta_3',
    modeLabel: 'Multi-Tujuan',
    concept: 'Membilang barang & suku kata',
    fact: 'Bekantan memiliki hidung panjang yang unik dan pandai berenang di sungai-sungai Kalimantan!'
  },
  4: {
    id: 4,
    name: 'Hutan Tanjung Puting',
    region: 'Kalteng',
    friend: 'Orangutan',
    friendSprite: 'orangutan',
    buildingSprite: 'rumah_pohon',
    mapSprite: 'peta_4',
    modeLabel: 'Rintangan & Rute',
    concept: 'Memilih rute lebih pendek (4×4)',
    fact: 'Orangutan hidup di puncak pohon hutan Kalimantan dan sangat pintar mengingat jalan serta tempat buah matang.'
  },
  5: {
    id: 5,
    name: 'Tana Toraja',
    region: 'Sulsel',
    friend: 'Anoa',
    friendSprite: 'anoa',
    buildingSprite: 'tongkonan',
    mapSprite: 'peta_5',
    modeLabel: 'Kunci & Vokal',
    concept: 'Kunci angka 1–5 & vokal A-I-U-E-O',
    fact: 'Anoa adalah kerbau mini endemik Sulawesi yang tinggal di hutan pegunungan dan suka menjaga lumbung.'
  },
  6: {
    id: 6,
    name: 'Pulau Komodo & Padar',
    region: 'NTT',
    friend: 'Komodo',
    friendSprite: 'komodo',
    buildingSprite: 'gerbang_festival',
    mapSprite: 'peta_6',
    modeLabel: 'Kartu Dadu',
    concept: 'Pengulangan dengan dadu ×2–×5',
    fact: 'Komodo adalah kadal terbesar di dunia yang hanya hidup di Nusa Tenggara Timur, Indonesia!'
  },
  7: {
    id: 7,
    name: 'Cagar Alam Tangkoko',
    region: 'Sulut',
    friend: 'Tarsius',
    friendSprite: 'tarsius',
    buildingSprite: 'rumah_pohon',
    mapSprite: 'peta_7',
    modeLabel: 'Debugging',
    concept: 'Perbaiki 1 kartu yang keliru',
    fact: 'Tarsius memiliki mata besar yang sangat teliti! Ia hidup di hutan Sulawesi Utara dan bisa memutar kepalanya dengan lincah.'
  },
  10: {
    id: 10,
    name: 'Laut Nusantara → Raja Ampat',
    region: 'Maluku & Papua',
    friend: 'Penyu & Kakatua',
    friendSprite: 'penyu',
    buildingSprite: 'gerbang_festival',
    mapSprite: 'peta_10',
    modeLabel: 'Tahap Lanjut',
    concept: 'Lompat, Jurus ⭐ & Festival Raja Ampat',
    fact: 'Penyu menggendong rombongan menyeberangi Laut Nusantara, dan Kakatua Jambul Kuning memandu jalan menuju Festival Nusantara di Raja Ampat!'
  }
};

// Obstacle types: 'log' (batang_kayu), 'puddle' (genangan_air), 'croc' (buaya_ramah - walkable bridge in L59!)
// Items: { x, y, sprite, label, syl, key }
const LEVELS = [
  // ================= DUNIA 1: UJUNG KULON (Tap & Go, 3x3) =================
  { id: 1, w: 1, size: 3, mode: 'tap', start: [0, 1], goal: [1, 1], goalSprite: 'daun_sarang', rocks: [], items: [], hintDir: 'R', text: 'Pe-lan, pe-lan… Kancil ke semak satu langkah ke kanan!' },
  { id: 2, w: 1, size: 3, mode: 'tap', start: [1, 0], goal: [1, 1], goalSprite: 'daun_sarang', rocks: [], items: [], hintDir: 'D', text: 'Ambil daun pisang untuk payung, satu langkah ke bawah!' },
  { id: 3, w: 1, size: 3, mode: 'tap', start: [0, 1], goal: [2, 1], goalSprite: 'jembatan_bambu', rocks: [], items: [], text: 'Minum di sungai kecil. Dua langkah ke kanan: satu, dua!' },
  { id: 4, w: 1, size: 3, mode: 'tap', start: [1, 2], goal: [1, 0], goalSprite: 'kukang', rocks: [], items: [], text: 'Kukang ada di pohon atas! Dua langkah ke atas.' },
  { id: 5, w: 1, size: 3, mode: 'tap', start: [2, 1], goal: [0, 1], goalSprite: 'jembatan_bambu', rocks: [], items: [], text: 'Antar Kukang ke kolam cuci muka, dua langkah ke kiri.' },
  { id: 6, w: 1, size: 3, mode: 'tap', start: [0, 0], goal: [0, 2], goalSprite: 'fruit_mix', rocks: [], items: [], text: 'Ambil buah yang jatuh untuk bekal, dua langkah ke bawah.' },
  { id: 7, w: 1, size: 3, mode: 'tap', start: [0, 0], goal: [1, 1], goalSprite: 'daun_sarang', rocks: [], items: [], text: 'Kembalikan anak burung ke sarangnya: kanan lalu bawah!' },
  { id: 8, w: 1, size: 3, mode: 'tap', start: [0, 2], goal: [1, 1], goalSprite: 'tas_kancil', rocks: [], items: [], text: 'Temukan tas petualang di balik akar: atas lalu kanan!' },
  { id: 9, w: 1, size: 3, mode: 'tap', start: [0, 0], goal: [2, 1], goalSprite: 'rumah_pohon', rocks: [[1, 1, 'log']], items: [], text: 'Ikuti kilau cahaya ke rumah pohon. Awas batang kayu!' },
  { id: 10, w: 1, size: 3, mode: 'tap', start: [2, 2], goal: [0, 0], goalSprite: 'peta_1', rocks: [[1, 1, 'log']], items: [], mapPiece: 1, text: 'Mini-Boss! Ambil Kepingan Peta 1 (Jawa) di puncak pohon!' },

  // ================= DUNIA 2: JATILUWIH BALI (Susun Kartu, 3x3) =================
  { id: 11, w: 2, size: 3, mode: 'card', maxQ: 4, start: [0, 1], goal: [2, 1], goalSprite: 'pondok_bali', goalNum: 2, rocks: [], items: [], text: 'Antar surat ke pondok nomor 2! Taruh dua kartu kanan lalu tekan JALAN!' },
  { id: 12, w: 2, size: 3, mode: 'card', maxQ: 4, start: [1, 0], goal: [1, 2], goalSprite: 'pondok_bali', goalNum: 7, rocks: [], items: [], text: 'Kirim surat ke pondok nomor 7! Susun dua kartu bawah.' },
  { id: 13, w: 2, size: 3, mode: 'card', maxQ: 4, start: [0, 0], goal: [2, 1], goalSprite: 'pondok_3', goalNum: 3, rocks: [[2, 0, 'log']], items: [], text: 'Kancil, antar surat ke Pondok nomor 3! Susun 3 kartu jalur L.' },
  { id: 14, w: 2, size: 3, mode: 'card', maxQ: 4, start: [0, 2], goal: [1, 0], goalSprite: 'pondok_bali', goalNum: 4, rocks: [[0, 1, 'log']], items: [], text: 'Antar surat ke pondok nomor 4! Awas batang kayu tumbang.' },
  { id: 15, w: 2, size: 3, mode: 'card', maxQ: 4, start: [0, 0], goal: [2, 0], goalSprite: 'pondok_bali', goalNum: 5, rocks: [[1, 0, 'log']], items: [], text: 'Lewat bawah menuju pondok nomor 5 di pinggir sawah!' },
  { id: 16, w: 2, size: 3, mode: 'card', maxQ: 4, start: [0, 1], goal: [2, 2], goalSprite: 'pondok_bali', goalNum: 6, rocks: [], items: [], text: 'Menuju pondok nomor 6 lewat jalur zig-zag 3 kartu.' },
  { id: 17, w: 2, size: 3, mode: 'card', maxQ: 4, start: [2, 2], goal: [0, 1], goalSprite: 'pondok_bali', goalNum: 1, rocks: [[1, 2, 'log']], items: [], text: 'Kembali ke pondok nomor 1! Hati-hati batang kayu di bawah.' },
  { id: 18, w: 2, size: 3, mode: 'card', maxQ: 4, start: [0, 0], goal: [2, 2], goalSprite: 'pondok_bali', goalNum: 8, rocks: [[1, 1, 'puddle']], items: [], text: 'Lewati pematang sawah menuju pondok nomor 8, hindari genangan!' },
  { id: 19, w: 2, size: 3, mode: 'card', maxQ: 4, start: [2, 0], goal: [0, 2], goalSprite: 'pondok_bali', goalNum: 9, rocks: [[1, 0, 'log'], [1, 1, 'puddle']], items: [], text: 'Surat penting ke balai desa pondok nomor 9 lewat jalan memutar!' },
  { id: 20, w: 2, size: 3, mode: 'card', maxQ: 4, start: [0, 2], goal: [2, 0], goalSprite: 'peta_2', goalNum: 9, rocks: [[0, 0, 'log'], [2, 2, 'puddle']], items: [], mapPiece: 2, text: 'Mini-Boss! Surat terakhir untuk Kepingan Peta 2 (Bali)!' },

  // ================= DUNIA 3: PASAR TERAPUNG (Multi-Tujuan & Suku Kata) =================
  { id: 21, w: 3, size: 3, mode: 'card', maxQ: 5, start: [0, 1], goal: [2, 1], goalSprite: 'perahu_pasar', rocks: [], items: [{ x: 1, y: 1, sprite: 'fruit_mix', label: 'Pisang' }], text: 'Ambil buah pisang lalu antar ke perahu Bekantan!' },
  { id: 22, w: 3, size: 3, mode: 'card', maxQ: 5, start: [0, 0], goal: [2, 2], goalSprite: 'perahu_pasar', rocks: [], items: [{ x: 1, y: 0, sprite: 'fruit_mix', label: 'Jeruk 1' }, { x: 1, y: 1, sprite: 'fruit_mix', label: 'Jeruk 2' }], text: 'Ambil dua buah jeruk: satu, dua, lalu ke perahu Bekantan!' },
  { id: 23, w: 3, size: 3, mode: 'card', maxQ: 6, start: [0, 0], goal: [2, 0], goalSprite: 'perahu_pasar', rocks: [], items: [{ x: 0, y: 1, sprite: 'kerang', label: 'Kerang 1' }, { x: 1, y: 1, sprite: 'kerang', label: 'Kerang 2' }, { x: 2, y: 1, sprite: 'kerang', label: 'Kerang 3' }], text: 'Ambil 3 kerang hias untuk hiasan festival!' },
  { id: 24, w: 3, size: 3, mode: 'card', maxQ: 5, start: [0, 2], goal: [2, 0], goalSprite: 'perahu_pasar', rocks: [[1, 1, 'log']], items: [{ x: 1, y: 2, sprite: 'topi_purun', label: 'Topi' }], text: 'Ambil topi anyaman purun lalu ke perahu dermaga!' },
  { id: 25, w: 3, size: 4, mode: 'card', maxQ: 6, start: [0, 1], goal: [3, 1], goalSprite: 'perahu_pasar', rocks: [[1, 2, 'log']], items: [{ x: 1, y: 1, sprite: 'kerang', label: 'Kerang' }, { x: 2, y: 1, sprite: 'fruit_mix', label: 'Buah' }], text: 'Ambil kerang dan buah lalu ke perahu Bekantan!' },
  { id: 26, w: 3, size: 4, mode: 'card', maxQ: 6, start: [0, 0], goal: [3, 0], goalSprite: 'perahu_pasar', rocks: [], word: 'TAHU', items: [{ x: 1, y: 0, syl: 'TA' }, { x: 2, y: 0, syl: 'HU' }], text: 'Ambil ubin TA lalu HU menjadi kata TAHU!' },
  { id: 27, w: 3, size: 4, mode: 'card', maxQ: 6, start: [0, 1], goal: [3, 2], goalSprite: 'perahu_pasar', rocks: [[2, 1, 'puddle']], word: 'MADU', items: [{ x: 1, y: 1, syl: 'MA' }, { x: 1, y: 2, syl: 'DU' }], text: 'Ambil suku kata MA dan DU menjadi kata MADU!' },
  { id: 28, w: 3, size: 4, mode: 'card', maxQ: 6, start: [0, 2], goal: [3, 0], goalSprite: 'perahu_pasar', rocks: [[1, 1, 'log']], word: 'LABU', items: [{ x: 1, y: 2, syl: 'LA' }, { x: 2, y: 2, syl: 'BU' }], text: 'Ambil LA lalu BU menjadi LABU, antar ke perahu sayur!' },
  { id: 29, w: 3, size: 4, mode: 'card', maxQ: 6, start: [0, 0], goal: [3, 3], goalSprite: 'perahu_pasar', rocks: [[2, 0, 'log'], [1, 2, 'puddle']], word: 'SOTO', items: [{ x: 0, y: 1, syl: 'SO' }, { x: 1, y: 1, syl: 'TO' }], text: 'Ambil SO lalu TO menjadi SOTO hangat!' },
  { id: 30, w: 3, size: 4, mode: 'card', maxQ: 7, start: [0, 0], goal: [3, 3], goalSprite: 'peta_3', rocks: [[1, 1, 'log'], [2, 2, 'puddle']], mapPiece: 3, items: [{ x: 1, y: 0, sprite: 'lampion_123', label: 'Lampion 1' }, { x: 2, y: 1, sprite: 'lampion_123', label: 'Lampion 2' }, { x: 3, y: 2, sprite: 'lampion_123', label: 'Lampion 3' }], text: 'Mini-Boss! Nyalakan 3 lampion lalu ambil Kepingan Peta 3 (Kalimantan)!' },

  // ================= DUNIA 4: TANJUNG PUTING (Rintangan & Rute, 4x4) =================
  { id: 31, w: 4, size: 4, mode: 'card', maxQ: 6, start: [0, 1], goal: [3, 1], goalSprite: 'rumah_pohon', rocks: [[1, 1, 'log']], items: [], text: 'Hujan semalam menjatuhkan batang kayu! Cari jalan memutar ke rumah pohon.' },
  { id: 32, w: 4, size: 4, mode: 'card', maxQ: 6, start: [0, 0], goal: [2, 2], goalSprite: 'fruit_mix', rocks: [[1, 0, 'puddle'], [1, 1, 'puddle']], items: [], text: 'Hindari genangan air untuk mengambil buah hutan!' },
  { id: 33, w: 4, size: 4, mode: 'card', maxQ: 6, start: [0, 3], goal: [3, 1], goalSprite: 'jembatan_bambu', rocks: [[1, 2, 'log'], [2, 2, 'log']], items: [], text: 'Dua batang kayu membentuk pagar. Pilih rute ke jembatan sungai!' },
  { id: 34, w: 4, size: 4, mode: 'card', maxQ: 7, start: [0, 1], goal: [3, 1], goalSprite: 'orangutan', rocks: [[1, 1, 'log'], [2, 1, 'log']], items: [], text: 'Ada jalan atas dan bawah menuju Orangutan. Mana yang lebih sedikit langkahnya?' },
  { id: 35, w: 4, size: 4, mode: 'card', maxQ: 7, start: [0, 0], goal: [3, 3], goalSprite: 'rumah_pohon', rocks: [[1, 0, 'log'], [2, 2, 'puddle']], items: [{ x: 0, y: 2, sprite: 'fruit_mix', label: 'Madu' }], text: 'Ambil madu di bawah lalu lanjut ke rumah pohon Orangutan!' },
  { id: 36, w: 4, size: 4, mode: 'card', maxQ: 7, start: [0, 3], goal: [3, 0], goalSprite: 'jembatan_bambu', rocks: [[0, 1, 'log'], [1, 2, 'puddle'], [2, 1, 'log']], items: [], text: 'Lewati lorong sempit di antara 3 rintangan menuju air terjun kecil!' },
  { id: 37, w: 4, size: 4, mode: 'card', maxQ: 7, start: [0, 0], goal: [3, 2], goalSprite: 'orangutan', rocks: [[1, 1, 'puddle'], [2, 1, 'log']], items: [{ x: 1, y: 0, sprite: 'fruit_mix', label: 'Buah 1' }, { x: 2, y: 0, sprite: 'fruit_mix', label: 'Buah 2' }], text: 'Ambil 2 buah di jalur atas lalu antar ke Orangutan!' },
  { id: 38, w: 4, size: 4, mode: 'card', maxQ: 7, start: [0, 2], goal: [3, 0], goalSprite: 'orangutan', rocks: [[1, 2, 'log'], [1, 0, 'puddle'], [2, 2, 'puddle']], items: [{ x: 0, y: 1, sprite: 'daun_sarang', label: 'Daun Obat' }], text: 'Ambil daun obat lalu antar zig-zag ke anak Orangutan!' },
  { id: 39, w: 4, size: 4, mode: 'card', maxQ: 7, start: [3, 3], goal: [0, 0], goalSprite: 'rumah_pohon', rocks: [[2, 3, 'log'], [2, 1, 'puddle'], [1, 1, 'log']], items: [], text: 'Menuju jembatan akar lewat jalur memutar!' },
  { id: 40, w: 4, size: 4, mode: 'card', maxQ: 8, start: [0, 3], goal: [3, 0], goalSprite: 'peta_4', rocks: [[1, 3, 'log'], [1, 1, 'puddle'], [2, 2, 'log'], [3, 2, 'puddle']], items: [], mapPiece: 4, text: 'Mini-Boss! Labirin hutan 4 rintangan untuk Kepingan Peta 4 (Kalteng)!' },

  // ================= DUNIA 5: TANA TORAJA (Kunci, Pintu & Vokal, 4x4) =================
  { id: 41, w: 5, size: 4, mode: 'card', maxQ: 6, start: [0, 1], goal: [3, 1], goalSprite: 'tongkonan', goalNum: '1', rocks: [], items: [{ x: 1, y: 1, sprite: 'key_door_2', key: '1', label: 'Kunci 1' }], text: 'Ambil Kunci 1 dulu lalu buka pintu lumbung nomor 1!' },
  { id: 42, w: 5, size: 4, mode: 'card', maxQ: 6, start: [0, 0], goal: [3, 2], goalSprite: 'tongkonan', goalNum: '2', rocks: [[2, 0, 'log']], items: [{ x: 1, y: 1, sprite: 'key_door_2', key: '2', label: 'Kunci 2' }], text: 'Ambil Kunci 2 lalu buka pintu lumbung nomor 2!' },
  { id: 43, w: 5, size: 4, mode: 'card', maxQ: 6, start: [0, 2], goal: [3, 1], goalSprite: 'tongkonan', rocks: [[1, 0, 'river'], [1, 1, 'river'], [1, 3, 'river']], bridges: [[1, 2]], items: [], text: 'Sungai deras menghalangi jalan! Lewati jembatan bambu menuju rumah adat Tongkonan!' },
  { id: 44, w: 5, size: 4, mode: 'card', maxQ: 7, start: [0, 0], goal: [3, 3], goalSprite: 'tongkonan', goalNum: '3', rocks: [[1, 1, 'log'], [2, 1, 'log']], items: [{ x: 0, y: 2, sprite: 'key_door_2', key: '3', label: 'Kunci 3' }], text: 'Ambil Kunci 3 di balik batang kayu lalu buka lumbung 3!' },
  { id: 45, w: 5, size: 4, mode: 'card', maxQ: 7, start: [0, 1], goal: [3, 1], goalSprite: 'tongkonan', goalNum: '2', rocks: [[2, 2, 'puddle']], items: [{ x: 1, y: 0, sprite: 'key_door_2', key: '2', label: 'Kunci 2' }], text: 'Pintu bernomor 2 terkunci! Ambil Kunci 2 di atas.' },
  { id: 46, w: 5, size: 4, mode: 'card', maxQ: 6, start: [0, 2], goal: [3, 2], goalSprite: 'tongkonan', goalNum: 'A', rocks: [[2, 1, 'log']], word: 'A - ANOA', items: [{ x: 1, y: 2, syl: 'A', label: 'Kunci A' }], text: 'Ambil Kunci huruf A (A, seperti Anoa) lalu buka Pintu A!' },
  { id: 47, w: 5, size: 4, mode: 'card', maxQ: 6, start: [0, 0], goal: [3, 1], goalSprite: 'tongkonan', goalNum: 'I', rocks: [[1, 1, 'puddle']], word: 'I - IKAN', items: [{ x: 2, y: 0, syl: 'I', label: 'Kunci I' }], text: 'Ambil Kunci huruf I (I, seperti Ikan) lalu buka Pintu I!' },
  { id: 48, w: 5, size: 4, mode: 'card', maxQ: 7, start: [0, 3], goal: [3, 0], goalSprite: 'tongkonan', goalNum: 'U', rocks: [[1, 2, 'log'], [2, 1, 'puddle']], word: 'U - UDANG', items: [{ x: 1, y: 3, syl: 'U', label: 'Kunci U' }], text: 'Hindari 2 rintangan, ambil Kunci U (Udang) lalu buka Pintu U!' },
  { id: 49, w: 5, size: 4, mode: 'card', maxQ: 7, start: [0, 1], goal: [3, 2], goalSprite: 'tongkonan', goalNum: 'E', rocks: [[1, 0, 'river'], [1, 2, 'river'], [1, 3, 'river']], bridges: [[1, 1]], word: 'E - ELANG', items: [{ x: 2, y: 1, syl: 'E', label: 'Kunci E' }], text: 'Seberangi sungai lewat jembatan bambu, ambil Kunci E (Elang) lalu buka Pintu E!' },
  { id: 50, w: 5, size: 4, mode: 'card', maxQ: 8, start: [0, 3], goal: [3, 0], goalSprite: 'peta_5', goalNum: 'O', rocks: [[1, 3, 'log'], [2, 2, 'puddle'], [0, 1, 'log']], word: 'O - ORANGUTAN', items: [{ x: 1, y: 1, syl: 'O', label: 'Kunci O' }, { x: 2, y: 0, sprite: 'fruit_mix', label: 'Bekal' }], mapPiece: 5, text: 'Mini-Boss! Ambil Kunci O (Orangutan) & bekal untuk Kepingan Peta 5 (Sulsel)!' },

  // ================= DUNIA 6: PULAU KOMODO (Kartu Dadu ×2–×5, 4x4 - 5x5) =================
  { id: 51, w: 6, size: 4, mode: 'dice', maxQ: 2, start: [0, 1], goal: [3, 1], goalSprite: 'komodo', rocks: [], items: [], hintDir: 'R', hintDice: 3, text: 'Komodo suka jalan berirama! Pakai kartu Kanan lalu tekan dadu ×3!' },
  { id: 52, w: 6, size: 4, mode: 'dice', maxQ: 2, start: [1, 0], goal: [1, 3], goalSprite: 'komodo', rocks: [], items: [], hintDir: 'D', hintDice: 3, text: 'Turun bukit 3 petak! Susun kartu Bawah dengan dadu ×3.' },
  { id: 53, w: 6, size: 4, mode: 'dice', maxQ: 2, start: [0, 2], goal: [3, 2], goalSprite: 'gerbang_festival', rocks: [], items: [{ x: 1, y: 2, sprite: 'kerang', label: 'Kerang 1' }, { x: 2, y: 2, sprite: 'kerang', label: 'Kerang 2' }], text: 'Ambil kerang berjajar di pantai pink dengan Kanan ×3!' },
  { id: 54, w: 6, size: 5, mode: 'dice', maxQ: 2, start: [0, 2], goal: [4, 2], goalSprite: 'komodo', rocks: [], items: [{ x: 1, y: 2, sprite: 'fruit_mix', label: 'Buah 1' }, { x: 2, y: 2, sprite: 'fruit_mix', label: 'Buah 2' }, { x: 3, y: 2, sprite: 'fruit_mix', label: 'Buah 3' }], text: 'Ambil 3 buah di jalan lurus! Pakai Kanan ×4.' },
  { id: 55, w: 6, size: 4, mode: 'dice', maxQ: 2, start: [0, 0], goal: [3, 2], goalSprite: 'komodo', rocks: [[1, 1, 'log']], items: [], text: 'Jalur L ke sarang Komodo: cukup 2 kartu! Kanan ×3 lalu Bawah ×2.' },
  { id: 56, w: 6, size: 5, mode: 'dice', maxQ: 2, start: [2, 4], goal: [2, 0], goalSprite: 'gerbang_festival', rocks: [[1, 2, 'log'], [3, 2, 'log']], items: [], text: 'Naik bukit Padar ke puncak! Gunakan Atas ×4.' },
  { id: 57, w: 6, size: 5, mode: 'dice', maxQ: 3, start: [0, 1], goal: [4, 3], goalSprite: 'komodo', rocks: [[2, 1, 'log'], [2, 2, 'puddle']], items: [], text: 'Hindari batu dengan 3 kartu dadu: Kanan ×2, Bawah ×2, Kanan ×2!' },
  { id: 58, w: 6, size: 5, mode: 'dice', maxQ: 2, start: [0, 4], goal: [4, 0], goalSprite: 'komodo', rocks: [[1, 3, 'puddle'], [2, 2, 'log']], items: [{ x: 0, y: 0, sprite: 'fruit_mix', label: 'Buah' }], text: 'Ambil buah di sudut atas lalu ke kanan: Atas ×4 lalu Kanan ×4!' },
  { id: 59, w: 6, size: 6, mode: 'dice', maxQ: 2, start: [0, 2], goal: [5, 2], goalSprite: 'komodo', rocks: [], bridges: [[1, 2], [2, 2], [3, 2], [4, 2]], crocBridge: true, items: [], text: 'Dongeng Kancil menghitung buaya! Seberangi 5 langkah: Kanan ×5!' },
  { id: 60, w: 6, size: 5, mode: 'dice', maxQ: 3, start: [0, 4], goal: [4, 0], goalSprite: 'peta_6', rocks: [[2, 4, 'log'], [2, 2, 'puddle'], [3, 1, 'log']], items: [{ x: 0, y: 0, sprite: 'kerang', label: 'Kerang' }], mapPiece: 6, text: 'Mini-Boss! Pita cuma 3 slot, wajib kartu dadu untuk Kepingan Peta 6 (NTT)!' },

  // ================= DUNIA 7: TANGKOKO SULUT (Debugging — Perbaiki 1 Kartu!) =================
  { id: 61, w: 7, size: 4, mode: 'debug', maxQ: 4, start: [0, 1], goal: [3, 1], goalSprite: 'tarsius', rocks: [], items: [], preset: [{ d: 'R' }, { d: 'L' }, { d: 'R' }], bugIdx: 1, text: 'Tarsius: "Ada 1 kartu arah terbalik! Tekan JALAN dulu, lalu ketuk kartu yang salah untuk menggantinya."' },
  { id: 62, w: 7, size: 4, mode: 'debug', maxQ: 5, start: [0, 0], goal: [2, 0], goalSprite: 'tarsius', rocks: [[3, 0, 'log']], items: [], preset: [{ d: 'R' }, { d: 'R' }, { d: 'R' }], bugIdx: 2, text: 'Kartu kelebihan satu langkah! Hapus 1 kartu agar Kancil tidak menabrak kayu.' },
  { id: 63, w: 7, size: 4, mode: 'debug', maxQ: 4, start: [1, 3], goal: [1, 0], goalSprite: 'rumah_pohon', rocks: [], items: [], preset: [{ d: 'U' }, { d: 'U' }], bugIdx: -1, text: 'Kurang satu kartu untuk sampai ke pohon Tarsius! Tambahkan 1 kartu Atas.' },
  { id: 64, w: 7, size: 4, mode: 'debug', maxQ: 4, start: [0, 1], goal: [2, 2], goalSprite: 'tarsius', rocks: [[1, 1, 'log']], items: [], preset: [{ d: 'R' }, { d: 'D' }, { d: 'R' }], bugIdx: 0, text: 'Kancil menabrak batang kayu! Coba perbaiki urutan kartu pertama & kedua.' },
  { id: 65, w: 7, size: 4, mode: 'debug', maxQ: 5, start: [0, 0], goal: [2, 2], goalSprite: 'tarsius', rocks: [[2, 1, 'puddle']], items: [{ x: 1, y: 2, sprite: 'fruit_mix', label: 'Buah' }], preset: [{ d: 'D' }, { d: 'D' }, { d: 'L' }, { d: 'R' }], bugIdx: 2, text: 'Salah belok di bawah! Ketuk kartu ke-3 untuk membuangnya lalu tambah Kanan.' },
  { id: 66, w: 7, size: 5, mode: 'debug', maxQ: 3, start: [0, 2], goal: [4, 2], goalSprite: 'tarsius', rocks: [], items: [], preset: [{ d: 'R', m: 2 }], bugIdx: 0, allowDice: true, text: 'Angka dadu kurang! Seharusnya Kanan ×4, bukan ×2.' },
  { id: 67, w: 7, size: 4, mode: 'debug', maxQ: 5, start: [0, 3], goal: [3, 1], goalSprite: 'tarsius', rocks: [[1, 2, 'log'], [2, 2, 'puddle']], items: [], preset: [{ d: 'U' }, { d: 'U' }, { d: 'D' }, { d: 'R' }, { d: 'R' }], bugIdx: 2, text: 'Langkah ke berapa yang salah? Perbaiki kartu di tengah jalur!' },
  { id: 68, w: 7, size: 5, mode: 'debug', maxQ: 3, start: [2, 0], goal: [2, 3], goalSprite: 'tarsius', rocks: [[2, 4, 'log']], items: [], preset: [{ d: 'D', m: 5 }], bugIdx: 0, allowDice: true, text: 'Dadu kebanyakan! Seharusnya Bawah ×3 supaya berhenti tepat di Tarsius.' },
  { id: 69, w: 7, size: 4, mode: 'debug', maxQ: 5, start: [0, 1], goal: [3, 1], goalSprite: 'tarsius', rocks: [], word: 'TAHU', items: [{ x: 1, y: 1, syl: 'TA' }, { x: 2, y: 1, syl: 'HU' }], preset: [{ d: 'R' }, { d: 'U' }, { d: 'R' }, { d: 'R' }], bugIdx: 1, text: 'Ada 1 kartu nyasar ke atas! Hapus kartu yang salah agar mengambil TA lalu HU.' },
  { id: 70, w: 7, size: 4, mode: 'debug', maxQ: 6, start: [0, 3], goal: [3, 0], goalSprite: 'peta_7', rocks: [[1, 3, 'log'], [2, 1, 'puddle']], items: [{ x: 0, y: 1, sprite: 'fruit_mix', label: 'Hadiah' }], preset: [{ d: 'U' }, { d: 'U' }, { d: 'R' }, { d: 'R' }, { d: 'D' }, { d: 'R' }], bugIdx: 4, mapPiece: 7, text: 'Mini-Boss Tahap Inti! Perbaiki kartu yang salah untuk Kepingan Peta 7 & Sertifikat!' },

  // ================= DUNIA 10: LAUT NUSANTARA -> RAJA AMPAT (L91-100 · Tahap Lanjut) =================
  { id: 91, w: 10, size: 5, mode: 'card', maxQ: 8, start: [0, 4], goal: [4, 0], goalSprite: 'penyu', rocks: [[2, 0, 'coral'], [1, 2, 'coral'], [3, 2, 'coral']], items: [{ x: 2, y: 4, sprite: 'fruit_mix', label: 'Bekal 1' }, { x: 3, y: 1, sprite: 'kerang', label: 'Bekal 2' }], text: 'Berangkat dari pantai Sumatra! Ambil 2 bekal dan hindari 3 karang laut menuju Penyu!' },
  { id: 92, w: 10, size: 5, mode: 'dice', maxQ: 4, start: [0, 2], goal: [4, 2], goalSprite: 'mercusuar', goalNum: '2', rocks: [[2, 0, 'river'], [2, 1, 'river'], [2, 3, 'river'], [2, 4, 'river']], bridges: [[2, 2]], items: [{ x: 1, y: 2, sprite: 'key_door_2', key: '2', label: 'Kunci 2' }], text: 'Singgah di pulau kecil! Ambil Kunci 2, lewati jembatan bambu, dan pakai kartu dadu!' },
  { id: 93, w: 10, size: 5, mode: 'dice', maxQ: 4, start: [0, 2], goal: [4, 2], goalSprite: 'mercusuar', rocks: [[2, 2, 'coral']], items: [{ x: 1, y: 2, sprite: 'kerang', label: 'Kerang' }], allowJump: true, text: 'Awas karang di tengah arus laut! Pakai kartu Lompat untuk melompati karang!' },
  { id: 94, w: 10, size: 5, mode: 'debug', maxQ: 6, start: [0, 4], goal: [4, 2], goalSprite: 'penyu', rocks: [[2, 3, 'coral'], [2, 2, 'coral']], items: [{ x: 0, y: 2, sprite: 'kerang', label: 'Kerang' }], preset: [{ d: 'U' }, { d: 'U' }, { d: 'R' }, { d: 'D' }, { d: 'R' }, { d: 'R' }], bugIdx: 3, allowJump: true, text: 'Anak penyu tersesat! Perbaiki kartu yang keliru atau lompati karang di tengah!' },
  { id: 95, w: 10, size: 5, mode: 'dice', maxQ: 4, start: [0, 4], goal: [4, 1], goalSprite: 'kakatua', rocks: [[1, 4, 'coral'], [2, 3, 'coral'], [3, 2, 'coral']], items: [{ x: 0, y: 3, sprite: 'kerang', label: 'Kerang 1' }, { x: 1, y: 3, sprite: 'kerang', label: 'Kerang 2' }, { x: 1, y: 2, sprite: 'kerang', label: 'Kerang 3' }, { x: 2, y: 2, sprite: 'kerang', label: 'Kerang 4' }, { x: 3, y: 1, sprite: 'kerang', label: 'Kerang 5' }], jurus: ['U', 'R'], jurusLabel: 'Atas, Kanan', text: 'Kepulauan Banda, Maluku! Kumpulkan 5 kerang hias dengan Jurus ⭐ (Atas, Kanan)!' },
  { id: 96, w: 10, size: 5, mode: 'card', maxQ: 9, start: [0, 4], goal: [4, 0], goalSprite: 'mercusuar', rocks: [[1, 3, 'coral'], [2, 3, 'coral'], [2, 1, 'coral'], [3, 2, 'coral'], [1, 1, 'coral']], bridges: [[2, 2]], items: [{ x: 0, y: 2, sprite: 'key_door_2', key: '1', label: 'Kunci 1' }], text: 'Labirin karang laut! Ambil Kunci 1 lalu lewati jembatan di tengah menuju mercusuar!' },
  { id: 97, w: 10, size: 5, mode: 'dice', maxQ: 5, start: [0, 4], goal: [4, 0], goalSprite: 'penyu', rocks: [[1, 2, 'coral'], [3, 2, 'coral']], items: [{ x: 0, y: 0, sprite: 'hadiah_pusaran', label: 'Bingkisan 1' }, { x: 4, y: 4, sprite: 'hadiah_pusaran', label: 'Bingkisan 2' }], text: 'Antar 2 bingkisan hadiah ke tuan rumah festival! Manfaatkan kartu dadu ya!' },
  { id: 98, w: 10, size: 5, mode: 'dice', maxQ: 3, start: [0, 4], goal: [4, 0], goalSprite: 'kakatua', rocks: [[1, 4, 'coral'], [3, 0, 'coral']], items: [{ x: 2, y: 2, sprite: 'kerang', label: 'Kerang' }], jurus: ['U', 'R'], jurusLabel: 'Atas, Kanan', text: 'Hemat kartu! Jalur panjang dengan pita pendek — gunakan Jurus ⭐ dan kartu dadu!' },
  { id: 99, w: 10, size: 5, mode: 'dice', maxQ: 5, start: [0, 4], goal: [4, 0], goalSprite: 'mercusuar', rocks: [[2, 4, 'coral'], [4, 2, 'coral']], items: [{ x: 1, y: 4, sprite: 'kerang', label: 'Kerang 1' }, { x: 4, y: 1, sprite: 'kerang', label: 'Kerang 2' }], allowJump: true, text: 'Sudah dekat Raja Ampat! Lompati karang laut dan kumpulkan kerang terakhir!' },
  { id: 100, w: 10, size: 5, mode: 'dice', maxQ: 5, start: [0, 4], goal: [4, 0], goalSprite: 'gerbang_festival', rocks: [[2, 2, 'coral']], items: [{ x: 0, y: 0, sprite: 'hadiah_pusaran', label: 'Hadiah 1' }, { x: 2, y: 0, sprite: 'fruit_mix', label: 'Hadiah 2' }, { x: 4, y: 2, sprite: 'kerang', label: 'Hadiah 3' }], allowJump: true, jurus: ['U', 'R'], jurusLabel: 'Atas, Kanan', mapPiece: 10, text: 'Grand Finale! Festival Nusantara di Raja Ampat! Kumpulkan hadiah dan nyalakan Peta 10!' }
];
