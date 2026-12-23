// Semua gambar game, digambar dengan SVG. Tiap fungsi mengembalikan teks SVG.
const W = { tinta:"#1b2a41", merah:"#db2b34", kuning:"#ffc42e", hijau:"#1f9e89", biru:"#2f7de1", putih:"#fff", bata:"#c4472b", kulit:"#e0a070", coklat:"#7a4a2b", abu:"#c9d3dc", ungu:"#6b2d5c", khaki:"#cbb07a" };
const G = `stroke="${W.tinta}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const svg = (isi, vb = "0 0 100 100", kelas = "") => `<svg viewBox="${vb}" class="${kelas}" aria-hidden="true">${isi}</svg>`;

function mulut(mood, x, y) {
  return {
    senang: `<path d="M${x-14} ${y} q14 20 28 0z" fill="#8c1f28" ${G}/>`,
    bicara: `<ellipse cx="${x}" cy="${y+5}" rx="10" ry="12" fill="#8c1f28" ${G}/>`,
    cemas: `<path d="M${x-12} ${y+8} q6 -9 12 0 q6 9 12 0" fill="none" ${G}/>`,
    sedih: `<path d="M${x-12} ${y+10} q12 -14 24 0" fill="none" ${G}/>`,
    diam: `<path d="M${x-11} ${y+5} h22" fill="none" ${G}/>`
  }[mood];
}
// Kepala anak; k = 0 rambut pendek, 1 kuncir dua, 2 kerudung
function kepala(k, mood) {
  const kulit = ["#d9925f", "#e8b183", "#c98052"][k], r = "#2b1d1a";
  const belakang = [``,
    `<ellipse cx="38" cy="96" rx="15" ry="25" fill="${r}" ${G}/><ellipse cx="162" cy="96" rx="15" ry="25" fill="${r}" ${G}/><circle cx="46" cy="76" r="7" fill="${W.merah}"/><circle cx="154" cy="76" r="7" fill="${W.merah}"/>`,
    `<path d="M40 84 Q40 18 100 18 Q160 18 160 84 Q164 140 142 152 Q100 172 58 152 Q36 140 40 84z" fill="#fff" ${G}/>`][k];
  const depan = [
    `<path d="M48 82 Q44 26 100 26 Q156 26 152 82 Q140 58 122 60 Q104 46 84 60 Q60 56 48 82z" fill="${r}" ${G}/>`,
    `<path d="M48 84 Q46 26 100 26 Q154 26 152 84 Q138 54 100 54 Q62 54 48 84z" fill="${r}" ${G}/>`,
    ``][k];
  const muka = k == 2 ? `<ellipse cx="100" cy="88" rx="44" ry="43" fill="${kulit}" ${G}/>`
    : `<circle cx="49" cy="92" r="10" fill="${kulit}" ${G}/><circle cx="151" cy="92" r="10" fill="${kulit}" ${G}/><circle cx="100" cy="84" r="52" fill="${kulit}" ${G}/>`;
  const alis = mood == "cemas" || mood == "sedih" ? `<path d="M72 74 l14 -6 M128 74 l-14 -6" fill="none" ${G}/>` : "";
  return `${belakang}${muka}${depan}${alis}<g class="mata"><circle cx="80" cy="88" r="6.5" fill="${W.tinta}"/><circle cx="120" cy="88" r="6.5" fill="${W.tinta}"/><circle cx="82" cy="86" r="2" fill="#fff"/><circle cx="122" cy="86" r="2" fill="#fff"/></g><circle cx="68" cy="102" r="7" fill="#e2574c" opacity=".35"/><circle cx="132" cy="102" r="7" fill="#e2574c" opacity=".35"/>${mulut(mood, 100, 104)}`;
}
function anak(k = 0, mood = "senang", jubah = true) {
  const kulit = ["#d9925f", "#e8b183", "#c98052"][k];
  const bawah = k == 0
    ? `<path d="M72 206 h56 l4 34 h-28 l-4 -14 l-4 14 h-28z" fill="${W.merah}" ${G}/>`
    : k == 1 ? `<path d="M74 204 h52 l14 40 h-80z" fill="${W.merah}" ${G}/>` : `<path d="M74 204 h52 l12 62 h-76z" fill="${W.merah}" ${G}/>`;
  return svg(`${jubah ? `<path class="jubah" d="M72 146 Q30 210 22 254 Q60 240 100 252 Q140 240 178 254 Q170 210 128 146z" fill="${W.kuning}" ${G}/>` : ""}
  <path d="M82 236 v34 M118 236 v34" stroke="${kulit}" stroke-width="15"/><path d="M82 254 v14 M118 254 v14" stroke="#fff" stroke-width="16"/>
  <path d="M68 280 q0 -16 22 -13 v13z M132 280 q0 -16 -22 -13 v13z" fill="${W.tinta}" ${G}/>${bawah}
  <path d="M72 150 L50 192" stroke="${kulit}" stroke-width="15" stroke-linecap="round"/><path d="M128 150 L150 192" stroke="${kulit}" stroke-width="15" stroke-linecap="round"/>
  <path d="M74 142 Q100 134 126 142 L146 168 L132 180 L128 172 V210 H72 V172 L68 180 L54 168z" fill="#fff" ${G}/>
  <path d="M94 146 h12 l-2 9 l5 30 l-9 9 l-9 -9 l5 -30z" fill="${W.merah}" ${G}/>${kepala(k, mood)}`, "0 0 200 290", "anak");
}
const wajah = (k, mood) => svg(kepala(k, mood), "24 10 152 160");
function guru(mood = "senang", papan = "") {
  return svg(`<path d="M60 170 Q100 150 140 170 L152 300 H48z" fill="${W.khaki}" ${G}/><path d="M66 176 L46 236" stroke="${W.khaki}" stroke-width="22" stroke-linecap="round"/>
  <path d="M136 178 L160 ${papan ? 150 : 236}" stroke="${W.khaki}" stroke-width="22" stroke-linecap="round"/>
  <path d="M46 86 Q44 22 100 22 Q156 22 154 86 Q162 160 144 190 Q100 214 56 190 Q38 160 46 86z" fill="${W.ungu}" ${G}/>
  <ellipse cx="100" cy="92" rx="40" ry="42" fill="${W.kulit}" ${G}/><circle cx="84" cy="90" r="5.5" fill="${W.tinta}"/><circle cx="116" cy="90" r="5.5" fill="${W.tinta}"/><circle cx="72" cy="104" r="6" fill="#e2574c" opacity=".35"/><circle cx="128" cy="104" r="6" fill="#e2574c" opacity=".35"/>
  ${mulut(mood, 100, 106)}${papan ? `<circle cx="162" cy="146" r="11" fill="${W.kulit}" ${G}/>` : ""}`, "20 10 170 290", "guru");
}

const bintang = `<path d="M50 10 L62 37 L91 40 L69 60 L76 89 L50 73 L24 89 L31 60 L9 40 L38 37z" fill="${W.kuning}" ${G}/>`;
const bulan = `<path d="M62 12 A40 40 0 1 0 88 66 A32 32 0 0 1 62 12z" fill="#a9c4ff" ${G}/>`;
const kaki = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="10" ry="16" fill="${W.tinta}"/><circle cx="-9" cy="-20" r="4.5" fill="${W.tinta}"/><circle cx="0" cy="-23" r="4.5" fill="${W.tinta}"/><circle cx="9" cy="-20" r="4.5" fill="${W.tinta}"/></g>`;

const I = {
  buku: `<path d="M18 20 h54 q10 0 10 10 v52 h-54 q-10 0 -10 -10z" fill="${W.biru}" ${G}/><path d="M18 72 q0 -8 10 -8 h54" fill="#fff" ${G}/><path d="M36 34 h30 M36 46 h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  pensil: `<path d="M30 38 l6 -26 l8 -6 l4 8 l-4 24z" fill="${W.kuning}" ${G}/><path d="M56 38 l2 -26 l8 -6 l6 8 l-2 24z" fill="${W.merah}" ${G}/><rect x="8" y="36" width="84" height="42" rx="12" fill="${W.hijau}" ${G}/><path d="M12 50 h76" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/><path d="M78 50 v14" ${G}/>`,
  botol: `<rect x="38" y="8" width="24" height="16" rx="5" fill="${W.merah}" ${G}/><path d="M34 24 h32 q8 8 8 20 v38 q0 10 -10 10 h-28 q-10 0 -10 -10 v-38 q0 -12 8 -20z" fill="#bfe6ff" ${G}/><path d="M28 56 q11 -7 22 0 t22 0 v24 q0 9 -9 9 h-26 q-9 0 -9 -9z" fill="#4ba9ee"/>`,
  bekal: `<rect x="10" y="40" width="80" height="44" rx="10" fill="${W.kuning}" ${G}/><path d="M8 42 q0 -18 16 -18 h52 q16 0 16 18z" fill="${W.merah}" ${G}/><rect x="40" y="34" width="20" height="18" rx="4" fill="#fff" ${G}/>`,
  topi: `<path d="M16 60 q0 -44 34 -44 t34 44z" fill="${W.merah}" ${G}/><path d="M10 60 h70 q16 4 14 18 q-40 -10 -84 -4 q-6 -8 0 -14z" fill="#fff" ${G}/><circle cx="50" cy="16" r="5" fill="#fff" ${G}/><path d="M42 34 h16 v12 q-8 8 -16 0z" fill="${W.kuning}" ${G}/>`,
  robot: `<path d="M50 20 v-10" ${G}/><circle cx="50" cy="9" r="5" fill="${W.merah}"/><rect x="26" y="20" width="48" height="32" rx="8" fill="${W.abu}" ${G}/><circle cx="41" cy="36" r="5" fill="${W.tinta}"/><circle cx="59" cy="36" r="5" fill="${W.tinta}"/><rect x="30" y="56" width="40" height="28" rx="6" fill="${W.hijau}" ${G}/><path d="M30 62 l-14 10 M70 62 l14 10 M42 84 v9 M58 84 v9" ${G}/>`,
  bola: `<circle cx="50" cy="52" r="38" fill="#fff" ${G}/><path d="M50 34 l17 12 l-6 20 h-22 l-6 -20z" fill="${W.tinta}"/><path d="M50 34 v-19 M67 46 l19 -6 M61 66 l11 16 M39 66 l-11 16 M33 46 l-19 -6" ${G}/>`,
  bantal: `<path d="M14 28 q36 10 72 0 q-8 24 0 48 q-36 -10 -72 0 q8 -24 0 -48z" fill="#f49ab4" ${G}/><circle cx="36" cy="48" r="5" fill="#fff"/><circle cx="60" cy="42" r="5" fill="#fff"/><circle cx="54" cy="60" r="5" fill="#fff"/>`,
  tas: `<path d="M34 24 q0 -16 16 -16 t16 16" fill="none" ${G}/><path d="M16 90 V48 q0 -28 34 -28 t34 28 v42z" fill="${W.merah}" ${G}/><path d="M16 50 q34 22 68 0" fill="none" ${G}/><rect x="28" y="62" width="44" height="28" rx="6" fill="${W.kuning}" ${G}/><path d="M44 72 h12" ${G}/>`,
  jalan: kaki(34, 66, -12) + kaki(66, 42, 12),
  omong: `<path d="M10 16 h80 v50 h-42 l-20 20 v-20 h-18z" fill="#fff" ${G}/><path d="M26 34 h48 M26 48 h30" stroke="${W.merah}" stroke-width="6" stroke-linecap="round"/>`,
  // langkah-langkah
  cuci: `<path d="M20 12 h28 q12 0 12 12 v8 h-14 v-6 h-26z" fill="${W.abu}" ${G}/><path d="M53 36 v12" stroke="#4ba9ee" stroke-width="7" stroke-linecap="round" stroke-dasharray="8 7"/><path d="M14 74 q14 -24 36 -18 l26 -2 q10 2 4 10 l-22 6 l26 0 q8 4 0 10 l-34 8 q-22 4 -36 -2z" fill="${W.kulit}" ${G}/><circle cx="34" cy="56" r="8" fill="#fff" ${G}/><circle cx="68" cy="50" r="6" fill="#fff" ${G}/><circle cx="82" cy="62" r="5" fill="#fff" ${G}/>`,
  buka: `<path d="M16 40 L28 10 q34 -8 62 6 L84 40z" fill="${W.merah}" ${G}/><rect x="10" y="40" width="80" height="44" rx="10" fill="${W.kuning}" ${G}/><path d="M20 42 q14 -18 28 0z" fill="#fff" ${G}/><circle cx="60" cy="42" r="9" fill="#ff8a3c" ${G}/><path d="M70 42 q4 -12 12 0z" fill="#59b85a" ${G}/>`,
  makan: `<path d="M12 54 h76 q-2 32 -38 32 t-38 -32z" fill="${W.biru}" ${G}/><path d="M20 54 q8 -22 30 -20 t30 20z" fill="#fff" ${G}/><path d="M66 46 L88 12" stroke="${W.abu}" stroke-width="7" stroke-linecap="round"/><ellipse cx="62" cy="48" rx="10" ry="7" fill="${W.abu}" ${G}/>`,
  sampah: `<path d="M22 42 h56 l-6 48 h-44z" fill="${W.hijau}" ${G}/><path d="M16 42 h68" ${G}/><path d="M40 54 l2 26 M60 54 l-2 26" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M42 26 l6 -16 l14 4 l2 14z" fill="#fff" ${G}/>`,
  ketuk: `<rect x="14" y="8" width="54" height="84" rx="3" fill="#a5673a" ${G}/><circle cx="58" cy="54" r="4" fill="${W.kuning}"/><path d="M92 78 l-26 -20 q-10 -12 2 -18 l26 6z" fill="${W.kulit}" ${G}/><path d="M50 30 l-8 -8 M46 42 h-12 M58 26 v-10" ${G}/>`,
  pipis: `<rect x="22" y="8" width="42" height="30" rx="5" fill="#fff" ${G}/><path d="M18 42 h62 q2 28 -24 32 l4 18 h-28 l2 -20 q-16 -8 -16 -30z" fill="#fff" ${G}/><ellipse cx="49" cy="43" rx="32" ry="7" fill="#d8eefc" ${G}/>`,
  siram: `<path d="M12 48 h54 q-2 26 -20 28 l3 16 h-26 l1 -18 q-12 -6 -12 -26z" fill="#fff" ${G}/><path d="M56 14 l30 -4 l4 24 q-14 8 -28 2z" fill="${W.biru}" ${G}/><path d="M58 26 q-18 0 -20 24" stroke="#4ba9ee" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M88 20 h9" ${G}/>`,
  kaus: `<path d="M34 10 h30 v40 l18 18 q8 14 -6 20 q-10 4 -18 -4 l-24 -24z" fill="#fff" ${G}/><path d="M34 22 h30" stroke="${W.merah}" stroke-width="8"/><path d="M58 84 q4 -14 20 -18" fill="none" ${G}/>`,
  sepatu: `<path d="M40 6 v36 h24 v-36" fill="${W.kulit}" ${G}/><path d="M34 26 h36 v18 h-36z" fill="#fff" ${G}/><path d="M24 48 h40 q4 14 26 16 q6 6 4 18 h-70z" fill="${W.tinta}" ${G}/><path d="M22 84 h72" stroke="#fff" stroke-width="7"/>`,
  rekat: `<path d="M12 40 h38 q6 18 34 20 q8 6 6 20 h-78z" fill="${W.tinta}" ${G}/><path d="M10 84 h80" stroke="#fff" stroke-width="7"/><path d="M34 58 l26 -14 l6 12 l-26 12z" fill="${W.kuning}" ${G}/><path d="M88 14 q-20 2 -26 26 M62 40 l-2 -12 M62 40 l11 -6" fill="none" ${G}/>`,
  // benda untuk huruf dan kata
  apel: `<path d="M50 30 q-34 -16 -36 20 q2 40 26 40 q10 -4 20 0 q24 0 26 -40 q-2 -36 -36 -20z" fill="${W.merah}" ${G}/><path d="M50 30 q0 -14 8 -20" fill="none" ${G}/><path d="M58 18 q14 -12 24 0 q-12 10 -24 0z" fill="#59b85a" ${G}/>`,
  cangkir: `<path d="M74 44 q20 0 16 18 q-4 12 -20 12" fill="none" stroke="${W.tinta}" stroke-width="12"/><path d="M74 44 q20 0 16 18 q-4 12 -20 12" fill="none" stroke="#fff" stroke-width="5"/><path d="M16 36 h60 q0 50 -22 50 h-16 q-22 0 -22 -50z" fill="${W.biru}" ${G}/><path d="M34 26 q-6 -8 0 -16 M52 26 q-6 -8 0 -16" fill="none" ${G}/>`,
  dadu: `<rect x="14" y="14" width="72" height="72" rx="14" fill="#fff" ${G}/>${[[34,34],[66,34],[50,50],[34,66],[66,66]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="${W.merah}"/>`).join("")}`,
  ember: `<path d="M18 38 Q50 -14 82 38" fill="none" ${G}/><path d="M14 36 h72 l-10 54 h-52z" fill="${W.biru}" ${G}/><ellipse cx="50" cy="37" rx="36" ry="8" fill="#bfe6ff" ${G}/>`,
  foto: `<rect x="12" y="10" width="76" height="80" fill="#fff" ${G}/><rect x="20" y="18" width="60" height="50" fill="#7fd0ee" ${G}/><path d="M20 68 l18 -22 l12 12 l10 -8 l20 18z" fill="#58b368" ${G}/><circle cx="66" cy="30" r="6" fill="${W.kuning}"/>`,
  gelas: `<path d="M24 12 h52 l-8 78 h-36z" fill="#e6f6ff" ${G}/><path d="M29 44 h42 l-5 42 h-32z" fill="#4ba9ee"/>`,
  hujan: `<path d="M20 52 q-16 -4 -8 -20 q8 -10 18 -6 q12 -22 34 -8 q24 -4 24 18 q-2 16 -16 16z" fill="#fff" ${G}/><path d="M28 64 l-6 18 M50 64 l-6 24 M72 64 l-6 18" stroke="#2f7de1" stroke-width="7" stroke-linecap="round"/>`,
  ikan: `<path d="M66 50 L92 28 V72z" fill="${W.merah}" ${G}/><ellipse cx="42" cy="50" rx="34" ry="24" fill="#ff8a3c" ${G}/><circle cx="26" cy="44" r="5" fill="${W.tinta}"/><path d="M44 36 q10 14 0 28" fill="none" ${G}/>`,
  jeruk: `<circle cx="50" cy="56" r="34" fill="#ff8a3c" ${G}/><path d="M50 24 q6 -18 28 -12 q-6 16 -28 12z" fill="#59b85a" ${G}/><circle cx="38" cy="54" r="2.5" fill="${W.tinta}"/><circle cx="56" cy="66" r="2.5" fill="${W.tinta}"/><circle cx="60" cy="46" r="2.5" fill="${W.tinta}"/>`,
  kaki: `<path d="M34 6 h26 v44 q4 14 24 22 q10 6 4 18 h-46 q-14 0 -12 -20z" fill="${W.kulit}" ${G}/><path d="M66 90 v-8 M76 90 v-8" fill="none" ${G}/>`,
  lilin: `<rect x="34" y="40" width="32" height="50" fill="${W.merah}" ${G}/><path d="M50 40 v-10" ${G}/><path d="M50 6 q14 16 0 26 q-14 -10 0 -26z" fill="${W.kuning}" ${G}/>`,
  meja: `<path d="M18 44 v46 M82 44 v46" stroke="${W.tinta}" stroke-width="13"/><path d="M18 44 v44 M82 44 v44" stroke="#a5673a" stroke-width="6"/><rect x="6" y="30" width="88" height="16" rx="4" fill="#c98548" ${G}/>`,
  nanas: `<path d="M50 34 L34 8 L48 18 L52 4 L58 18 L70 8z" fill="#59b85a" ${G}/><ellipse cx="50" cy="62" rx="24" ry="30" fill="${W.kuning}" ${G}/><path d="M32 48 L66 82 M28 64 L52 90 M68 48 L34 82 M72 64 L48 90" stroke="#c98a12" stroke-width="3"/>`,
  orang: `<circle cx="50" cy="26" r="18" fill="${W.kulit}" ${G}/><path d="M18 92 q0 -42 32 -42 t32 42z" fill="${W.hijau}" ${G}/><circle cx="44" cy="25" r="2.5" fill="${W.tinta}"/><circle cx="56" cy="25" r="2.5" fill="${W.tinta}"/>`,
  roti: `<path d="M16 40 q-10 -26 20 -26 h32 q26 2 16 26 v46 h-68z" fill="#c98548" ${G}/><path d="M26 42 q-6 -18 12 -18 h26 q16 0 10 18 v34 h-48z" fill="#ffe3b0"/>`,
  sapu: `<path d="M50 4 v48" stroke="${W.tinta}" stroke-width="12" stroke-linecap="round"/><path d="M50 6 v46" stroke="#c98548" stroke-width="5"/><path d="M36 50 h28 l14 42 h-56z" fill="${W.kuning}" ${G}/><path d="M40 62 l-6 28 M50 62 v28 M60 62 l6 28" ${G}/>`,
  ular: `<path d="M16 82 h50 q16 -4 10 -18 q-6 -8 -26 -8 h-14 q-18 -4 -14 -20 q6 -14 30 -14 h12" fill="none" stroke="${W.tinta}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 82 h50 q16 -4 10 -18 q-6 -8 -26 -8 h-14 q-18 -4 -14 -20 q6 -14 30 -14 h12" fill="none" stroke="#59b85a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="64" cy="20" r="3.5" fill="${W.tinta}"/><path d="M75 22 h12 l5 -5 M87 22 l5 5" stroke="${W.merah}" stroke-width="3" fill="none"/>`,
  vas: `<path d="M36 44 h28 q-4 10 10 20 q8 18 -8 28 h-32 q-16 -10 -8 -28 q14 -10 10 -20z" fill="${W.biru}" ${G}/><path d="M50 44 V24" ${G}/><circle cx="50" cy="18" r="13" fill="${W.merah}" ${G}/><circle cx="50" cy="18" r="4" fill="${W.kuning}"/>`,
  wortel: `<path d="M46 30 q-6 -20 4 -24 q4 8 4 20 q8 -14 18 -14 q0 14 -14 22z" fill="#59b85a" ${G}/><path d="M34 34 q18 -10 32 2 q-2 34 -20 58 q-18 -30 -12 -60z" fill="#ff8a3c" ${G}/><path d="M36 50 h12 M42 66 h12" ${G}/>`,
  yoyo: `<path d="M50 4 v40" ${G}/><circle cx="50" cy="62" r="30" fill="${W.merah}" ${G}/><circle cx="50" cy="62" r="13" fill="${W.kuning}" ${G}/>`,
  susu: `<path d="M26 34 L36 12 h28 l10 22 v56 h-48z" fill="#fff" ${G}/><path d="M26 34 h48" ${G}/><rect x="28" y="50" width="44" height="26" fill="${W.biru}"/><circle cx="50" cy="63" r="8" fill="#fff"/>`,
  baju: `<path d="M34 14 L10 30 L20 50 L30 44 V88 H70 V44 L80 50 L90 30 L66 14 q-16 14 -32 0z" fill="${W.kuning}" ${G}/><path d="M50 30 v50" stroke="${W.tinta}" stroke-width="3" stroke-dasharray="1 10" stroke-linecap="round"/>`,
  satu: `<path d="M16 88 L24 62 L74 12 l14 14 L38 76z" fill="${W.kuning}" ${G}/><path d="M16 88 l10 -4 l-6 -6z" fill="${W.tinta}"/><path d="M66 20 l14 14" stroke="${W.merah}" stroke-width="7"/>`,
  // lambang latihan di kelas
  nama: `<path d="M50 26 V6" ${G}/><rect x="6" y="24" width="88" height="60" rx="10" fill="#fff" ${G}/><path d="M6 40 V34 q0 -10 10 -10 h68 q10 0 10 10 v6z" fill="${W.merah}" ${G}/><text x="50" y="74" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="34" fill="${W.tinta}">Aa</text>`,
  angka: `<g fill="#fff" ${G}><rect x="6" y="50" width="30" height="38"/><rect x="36" y="32" width="30" height="38"/><rect x="66" y="14" width="30" height="38"/></g><g font-family="Andika,sans-serif" font-weight="700" font-size="27" text-anchor="middle" fill="${W.tinta}"><text x="21" y="79">1</text><text x="51" y="61">2</text><text x="81" y="43">3</text></g>`,
  tulis: `<path d="M8 84 q14 -26 26 -8 t26 -6" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M52 74 L58 52 L82 8 l12 7 L70 60z" fill="${W.kuning}" ${G}/>`,
  baca: `<path d="M50 28 q-18 -14 -42 -8 v56 q24 -6 42 8 q18 -14 42 -8 v-56 q-24 -6 -42 8z" fill="#fff" ${G}/><path d="M50 28 v56" ${G}/><path d="M18 36 q12 -2 22 4 M18 50 q12 -2 22 4 M60 40 q10 -6 22 -4 M60 54 q10 -6 22 -4" stroke="${W.biru}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  // lambang pilihan
  titik: `<circle cx="22" cy="50" r="9" fill="${W.tinta}"/><circle cx="50" cy="50" r="9" fill="${W.tinta}"/><circle cx="78" cy="50" r="9" fill="${W.tinta}"/>`,
  tumpah: `<g transform="rotate(130 50 45)"><rect x="24" y="30" width="54" height="32" rx="8" fill="${W.kuning}" ${G}/></g><circle cx="20" cy="82" r="8" fill="#ff8a3c" ${G}/><path d="M40 90 q14 -18 28 0z" fill="#fff" ${G}/><path d="M82 74 l8 -8 M84 86 h10" ${G}/>`,
  rumah: `<path d="M20 48 h60 v42 h-60z" fill="#fff" ${G}/><path d="M10 50 L50 14 L90 50z" fill="${W.bata}" ${G}/><rect x="42" y="62" width="17" height="28" fill="${W.biru}" ${G}/>`,
  pintu: `<rect x="12" y="10" width="46" height="80" fill="${W.tinta}" ${G}/><path d="M12 10 l28 10 v78 l-28 -8z" fill="#a5673a" ${G}/><g transform="translate(46 26) scale(.55)">${kaki(34, 66, 78)}${kaki(62, 90, 78)}</g>`,
  tanya: `<path d="M32 34 q0 -20 19 -20 t19 18 q0 12 -12 18 q-8 4 -8 14" fill="none" stroke="${W.merah}" stroke-width="12" stroke-linecap="round"/><circle cx="50" cy="84" r="8" fill="${W.merah}"/>`,
  jempol: `<path d="M12 46 h16 v40 h-16z" fill="${W.biru}" ${G}/><path d="M28 50 l16 -12 l4 -24 q14 0 12 22 h22 q10 6 4 16 q4 8 -3 14 q2 10 -6 12 q0 8 -8 8 h-24 l-17 -6z" fill="${W.kulit}" ${G}/>`,
  main: `<circle cx="50" cy="56" r="30" fill="${W.merah}" ${G}/><path d="M22 46 q28 14 56 0 M20 62 q30 16 60 0" stroke="#fff" stroke-width="6" fill="none"/>`,
  patah: `<path d="M10 74 L40 44 l12 12 L22 86 l-14 2z" fill="${W.kuning}" ${G}/><path d="M56 38 L80 14 l12 12 L68 50 l-4 -8z" fill="${W.kuning}" ${G}/><path d="M80 14 l12 12" stroke="${W.merah}" stroke-width="8"/>`,
  pinjam: `<path d="M8 84 L58 34 l12 12 L20 96 l-14 2z" transform="translate(6 -8)" fill="${W.kuning}" ${G}/><path d="M40 28 L74 6 l8 12 L50 42 l-12 0z" fill="${W.merah}" ${G}/>`,
  ambil: `<path d="M10 40 L56 40 v16 H10 L2 48z" fill="${W.kuning}" ${G}/><path d="M96 30 h-22 q-24 -2 -30 10 l12 4 l-14 4 v10 l14 2 q10 10 22 4 h18z" fill="${W.kulit}" ${G}/>`,
  kosong: `<rect x="20" y="10" width="60" height="80" rx="4" fill="#fff" ${G}/><path d="M32 30 h36 M32 46 h36 M32 62 h36" stroke="${W.abu}" stroke-width="4"/>`,
  lutut: `<path d="M30 6 q-4 34 6 44 q8 10 4 44 h26 q4 -36 -2 -50 q-4 -14 0 -38z" fill="${W.kulit}" ${G}/><path d="M36 42 l26 12 M36 54 l26 -12" stroke="${W.merah}" stroke-width="8" stroke-linecap="round"/>`,
  semak: `<path d="M8 86 q-6 -26 16 -30 q2 -28 28 -24 q26 -6 26 22 q22 6 14 32z" fill="#3f9a48" ${G}/><circle cx="42" cy="64" r="5" fill="#fff"/><circle cx="60" cy="64" r="5" fill="#fff"/><circle cx="43" cy="65" r="2.5" fill="${W.tinta}"/><circle cx="61" cy="65" r="2.5" fill="${W.tinta}"/>`,
  lari: `<path d="M36 60 h30 q2 10 24 12 v14 h-54z" fill="${W.merah}" ${G}/><path d="M36 86 h54" stroke="#fff" stroke-width="6"/><path d="M4 56 h20 M10 70 h16 M2 84 h22" ${G}/>`,
  bendera: `<path d="M22 94 V8" ${G}/><path d="M22 12 h60 l-14 18 l14 18 h-60z" fill="${W.kuning}" ${G}/>`,
  pulang: `<path d="M14 48 L50 16 L86 48 V88 H60 V64 H40 V88 H14z" fill="#fff" ${G}/>`,
  dengar: `<path d="M12 38 h18 l24 -20 v64 l-24 -20 h-18z" fill="#fff" ${G}/><path d="M66 36 q10 14 0 28 M78 26 q18 24 0 48" fill="none" ${G}/>`,
  stop: `<path d="M26 92 q-4 -20 -16 -34 q-2 -10 8 -8 l12 12 v-38 q5 -8 11 0 v-12 q6 -8 12 0 v10 q6 -7 12 0 v14 q6 -6 11 1 v32 q-2 16 -10 23z" fill="${W.kulit}" ${G}/><path d="M41 24 v26 M53 22 v28 M65 36 v16" fill="none" ${G}/>`
};
const ikon = n => svg(I[n]);

// Latar layar
function latar(j) {
  const ubin = Array.from({ length: 13 }, (_, i) => `<path d="M${600 + (i - 6) * 90} 590 L${600 + (i - 6) * 200} 800" stroke="#fff" opacity=".28" stroke-width="4"/>`).join("") + `<path d="M0 640 h1200 M0 710 h1200" stroke="#fff" opacity=".28" stroke-width="4"/>`;
  const dinding = `<rect width="1200" height="800" fill="#eef7f1"/><rect y="330" width="1200" height="270" fill="${W.hijau}"/><rect y="322" width="1200" height="12" fill="${W.tinta}" opacity=".85"/><rect y="580" width="1200" height="220" fill="#d9774a"/><rect y="576" width="1200" height="14" fill="#fff"/>${ubin}`;
  const isi = {
    kelas: `${dinding}<rect x="330" y="70" width="540" height="190" rx="6" fill="#23493f" stroke="#a5673a" stroke-width="14"/><path d="M380 200 q40 -60 80 0 t80 0" stroke="#fff" opacity=".55" stroke-width="5" fill="none"/><path d="M640 190 l30 -60 l30 60z M740 130 h60 v60 h-60z" stroke="#fff" opacity=".55" stroke-width="5" fill="none"/>`,
    kamar: `<rect width="1200" height="800" fill="#ffd968"/><g fill="#fff" opacity=".45">${Array.from({ length: 24 }, (_, i) => `<circle cx="${(i % 8) * 160 + (i % 16 > 7 ? 80 : 0)}" cy="${70 + (i / 8 | 0) * 150}" r="12"/>`).join("")}</g><rect x="80" y="90" width="210" height="220" fill="#24477a" stroke="#fff" stroke-width="16"/><circle cx="210" cy="170" r="30" fill="#fff6c9"/><path d="M185 90 v220 M80 200 h210" stroke="#fff" stroke-width="10"/><rect y="560" width="1200" height="240" fill="#b9673b"/><path d="M0 560 h1200 M0 640 h1200 M0 720 h1200" stroke="#8f4a27" stroke-width="5"/>`,
    halaman: `<rect width="1200" height="800" fill="#7fd0ee"/><g fill="#fff"><path d="M90 150 q10 -44 60 -34 q30 -44 74 -4 q52 -4 46 38z"/><path d="M880 110 q10 -38 54 -30 q26 -38 64 -4 q46 -4 42 34z"/></g><path d="M0 420 q150 -110 320 -20 q180 -130 420 0 q200 -110 460 10 v400 H0z" fill="#58b368"/>
      <g ${G}><rect x="250" y="280" width="700" height="200" fill="#fdfefb"/><rect x="250" y="390" width="700" height="90" fill="${W.hijau}"/><path d="M215 285 L290 175 H910 L985 285z" fill="${W.bata}"/><path d="M500 285 L600 165 L700 285z" fill="${W.kuning}"/><rect x="545" y="340" width="110" height="140" fill="#a5673a"/><path d="M600 340 v140"/>
      ${[300, 420, 700, 820].map(x => `<rect x="${x}" y="325" width="80" height="70" fill="#bfe6ff"/><path d="M${x + 40} 325 v70"/>`).join("")}<path d="M1060 480 V130"/><rect x="1060" y="134" width="96" height="32" fill="${W.merah}"/><rect x="1060" y="166" width="96" height="32" fill="#fff"/></g>
      <text x="600" y="262" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="800" font-size="46" fill="${W.tinta}">SD</text>
      <path d="M0 478 h1200 v322 H0z" fill="#d9774a"/><path d="M0 478 h1200" stroke="${W.tinta}" stroke-width="4"/>`,
    langit: `<rect width="1200" height="800" fill="#7fd0ee"/><path d="M0 560 q300 -130 620 -10 q300 -100 580 0 v250 H0z" fill="#58b368"/>`
  }[j];
  return `<svg class="latar" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${isi}</svg>`;
}
