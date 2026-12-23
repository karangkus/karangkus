"use strict";
{
const $ = s => layar.querySelector(s), layar = document.getElementById("layar");
const acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- simpanan (hanya di perangkat ini) ---------- */
const KUNCI = "besok-sd-v1";
const awal = () => ({ kap: 0, lvl: { tas: 1, baris: 1, bicara: 1, urut: 1, nama: 1, angka: 1, tulis: 1, baca: 1 }, area: "halaman", nama: "", huruf: {}, angka: {}, tulisKe: 0, katas: 0, main: {}, rumah: {}, situasi: 0, sesi: { n: 0, t: 0 } });
let D = awal();
try {
  const s = JSON.parse(localStorage.getItem(KUNCI));
  if (s) D = { ...D, ...s, lvl: { ...D.lvl, ...s.lvl } };
} catch {}
const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(D)); } catch {} };

/* ---------- adegan: janji dari adegan lama tidak pernah selesai, jadi alurnya berhenti sendiri ---------- */
let adegan = 0, ulang = null;
const jeda = ms => { const a = adegan; return new Promise(r => setTimeout(() => a === adegan && r(), ms)); };

/* ---------- suara ---------- */
const pemutar = new Audio();
let selesaiBicara = null, ac = null;
function bungkam() { const f = selesaiBicara; selesaiBicara = null; pemutar.pause(); if (f) f(); }
function ucap(id) {
  bungkam();
  const a = adegan, t = $("#teks");
  if (t && !id.startsWith("misi_")) t.textContent = NASKAH[id]; // isi misi sudah tertulis di kartunya
  return new Promise(r => {
    let jam;
    const beres = () => { clearTimeout(jam); if (selesaiBicara === beres) selesaiBicara = null; if (a === adegan) r(); };
    // Bila rekaman gagal diputar, tulisan tetap tampil cukup lama untuk dibacakan orang dewasa.
    const gagal = () => { if (selesaiBicara !== beres) return; clearTimeout(jam); jam = setTimeout(beres, 900 + NASKAH[id].length * 65); };
    selesaiBicara = beres;
    pemutar.onended = beres; pemutar.onerror = gagal;
    pemutar.src = window.SUARA ? "data:audio/mpeg;base64," + SUARA[id] : `suara/${id}.mp3`; // SUARA hanya ada di versi satu berkas
    pemutar.play().catch(e => { if (e.name !== "AbortError") gagal(); });
    jam = setTimeout(beres, 20000);
  });
}
function bunyi(...nada) {
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume();
    nada.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .11;
      o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + .22);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24);
    });
  } catch {}
}
const plok = () => bunyi(420), ting = () => bunyi(660, 880), hore = () => bunyi(523, 659, 784, 1047), dug = () => bunyi(220);
document.addEventListener("visibilitychange", () => {
  if (!selesaiBicara) return;
  if (document.hidden) pemutar.pause(); else pemutar.play().catch(() => {});
});

/* Anak diam lama? Instruksinya diulang sekali. */
let jamDiam;
const siapUlang = f => { ulang = f; const b = $("#ulang"); if (b) b.disabled = !f; tandaiAktif(); };
const tandaiAktif = () => { clearTimeout(jamDiam); if (ulang) jamDiam = setTimeout(() => { if (ulang && !selesaiBicara) ulang(); }, 18000); };
document.addEventListener("pointerdown", tandaiAktif);

function layarBaru(html, latarnya, bar = true) {
  adegan++; bungkam(); clearTimeout(jamDiam); ulang = null;
  layar.innerHTML = latar(latarnya) + (bar ? `<div class="bar"><button class="bulat" id="pulang" aria-label="Kembali ke halaman sekolah">${ikon("pulang")}</button><div id="teks" aria-live="polite"></div><button class="bulat" id="ulang" aria-label="Dengar lagi" disabled>${ikon("dengar")}</button></div>` : "") + html;
  if (bar) { $("#pulang").onclick = peta; $("#ulang").onclick = () => { if (ulang) ulang(); }; }
}

/* ---------- layar judul ---------- */
function judul() {
  layarBaru(`<div class="isi"><h1>Besok Aku SD</h1><div class="pilih">${[0, 1, 2].map(k => `<button data-k="${k}" aria-label="Kapten ${k + 1}">${anak(k)}</button>`).join("")}</div>
  <button class="besar" id="mulai">Mulai</button></div><button class="ortu">Untuk orang tua</button>`, "langit", false);
  const pilih = k => { if (k !== D.kap) { D.kap = k; simpan(); } layar.querySelectorAll(".pilih button").forEach((b, i) => { b.setAttribute("aria-pressed", i === k); }); };
  pilih(D.kap);
  layar.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { plok(); pilih(+b.dataset.k); b.firstElementChild.classList.remove("lompat"); void b.offsetWidth; b.firstElementChild.classList.add("lompat"); ucap("halo"); });
  $("#mulai").onclick = () => { ting(); peta(); };
  $(".ortu").onclick = orangTua;
}

/* ---------- peta ---------- */
const MISI = [
  { id: "tas", nama: "Siapkan tas", gbr: "tas", w: "#db2b34", main: mainTas, latih: "mendengar sampai selesai, mengingat urutan" },
  { id: "baris", nama: "Tunggu tanda", gbr: "jalan", w: "#ffc42e", main: mainBaris, latih: "menahan diri, berganti aturan" },
  { id: "bicara", nama: "Berani bicara", gbr: "omong", w: "#2f7de1", main: mainBicara, latih: "meminta bantuan dan izin, menenangkan diri" },
  { id: "urut", nama: "Bisa sendiri", gbr: "bekal", w: "#1f9e89", main: mainUrut, latih: "urutan makan, ke toilet, dan memakai sepatu" },
  { id: "nama", nama: "Namaku", gbr: "nama", w: "#ff8a3c", main: mainNama, latih: "mengenal huruf, mulai dari namanya sendiri", kelas: true },
  { id: "angka", nama: "Angka", gbr: "angka", w: "#8a4fd0", main: mainAngka, latih: "mengenal angka dan membilang benda sampai 10", kelas: true },
  { id: "tulis", nama: "Menulis", gbr: "tulis", w: "#f49ab4", main: mainTulis, latih: "arah goresan huruf dan angka", kelas: true },
  { id: "baca", nama: "Baca kata", gbr: "baca", w: "#0fb5c9", main: mainBaca, latih: "menggabungkan dua suku kata", kelas: true }
];
function peta() {
  const kelas = D.area === "kelas", kotak = MISI.filter(m => !!m.kelas === kelas);
  layarBaru(`<div class="umbul">${MISI.map(m => `<i style="--w:${m.w}" class="${D.rumah[m.id] ? "ada" : ""}"></i>`).join("")}</div>
  <div class="peta ${kelas ? "dikelas" : ""}">${anak(D.kap)}<div class="engklek">${kotak.map(m => `<div class="kotak"><button class="main" data-m="${m.id}">${ikon(m.gbr)}${m.nama}</button>${D.main[m.id] ? `<button class="rumah ${D.rumah[m.id] ? "sudah" : ""}" data-r="${m.id}">${D.rumah[m.id] ? "Misi rumah selesai" : "Misi rumah"}</button>` : ""}</div>`).join("")}</div></div>
  <button class="ortu pindah" id="pindah">${ikon(kelas ? "pulang" : "pintu")}${kelas ? "Ke halaman" : "Ke kelas"}</button><button class="ortu" id="ortu">Untuk orang tua</button>`, kelas ? "kelas" : "halaman");
  $("#pulang").onclick = judul;
  $("#ortu").onclick = orangTua;
  $("#pindah").onclick = () => { ting(); D.area = kelas ? "halaman" : "kelas"; simpan(); peta(); };
  const cari = id => MISI.find(m => m.id === id);
  layar.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { ting(); mulaiMisi(cari(b.dataset.m)); });
  layar.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { plok(); misiRumah(cari(b.dataset.r)); });
  const kata = kelas ? "kelas" : "peta";
  siapUlang(() => ucap(kata));
  ucap(MISI.every(m => D.rumah[m.id]) ? "semua" : kata);
}
const JEDA_SESI = 2 * 3600e3, BATAS = 2;
function mulaiMisi(m, paksa) {
  if (Date.now() - D.sesi.t > JEDA_SESI) D.sesi.n = 0;
  if (D.sesi.n >= BATAS && !paksa) return istirahat(m);
  m.main();
}
async function tutup(id, salah, kalimat) {
  siapUlang(null);
  const m = MISI.find(x => x.id === id);
  D.main[id] = (D.main[id] || 0) + 1;
  if (salah <= 1) D.lvl[id] = Math.min(3, D.lvl[id] + 1);
  else if (salah >= 5) D.lvl[id] = Math.max(1, D.lvl[id] - 1);
  D.sesi = { n: (Date.now() - D.sesi.t > JEDA_SESI ? 0 : D.sesi.n) + 1, t: Date.now() };
  simpan(); hore();
  await ucap(kalimat); await jeda(400);
  misiRumah(m);
}
async function misiRumah(m) {
  layarBaru(`<div class="isi"><div class="surat"><div>${ikon(m.gbr)}</div><section><h2>Misi rumah</h2><p>${NASKAH["misi_" + m.id].replace("Sekarang misi sungguhan! ", "")}</p></section></div>
  <div class="baris"><button class="besar" id="sudah">Sudah dilakukan</button><button class="besar lain" id="nanti">Nanti</button></div></div>`, "kamar");
  $("#teks").textContent = "Lakukan tanpa layar, bersama orang dewasa.";
  const lanjut = () => D.sesi.n >= BATAS && Date.now() - D.sesi.t < 60000 ? istirahat() : peta();
  $("#nanti").onclick = () => { plok(); lanjut(); };
  $("#sudah").onclick = async () => {
    $("#sudah").disabled = $("#nanti").disabled = true; siapUlang(null);
    D.rumah[m.id] = (D.rumah[m.id] || 0) + 1; simpan(); hore();
    $(".surat>div").innerHTML = ikon("bendera");
    await ucap("misi_ok"); lanjut();
  };
  siapUlang(() => ucap("misi_" + m.id));
  ucap("misi_" + m.id);
}
function istirahat(m) {
  layarBaru(`<div class="isi"><div class="adegan">${anak(D.kap)}<div style="width:16vh;align-self:flex-end">${ikon("bola")}</div></div>
  <button class="besar" id="cukup">Selesai</button><button class="ortu" id="lagi">Main lagi (tanya orang dewasa)</button></div>`, "langit");
  $("#cukup").onclick = () => { plok(); judul(); };
  $("#lagi").onclick = () => { D.sesi.n = 1; simpan(); m ? mulaiMisi(m, true) : peta(); };
  siapUlang(() => ucap("istirahat")); ucap("istirahat");
}

/* ---------- 1. Siapkan tas ---------- */
const PESAN = {
  1: { t1a: ["buku"], t1b: ["botol"], t1c: ["topi"], t1d: ["pensil"] },
  2: { t2a: ["pensil", "botol"], t2b: ["buku", "bekal"], t2c: ["topi", "buku"], t2d: ["buku", "buku"] },
  3: { t3a: ["buku", "buku", "topi"], t3b: ["bekal", "botol", "topi"], t3c: ["buku", "pensil", "botol"], t3d: ["topi", "pensil", "pensil"] }
};
async function mainTas() {
  layarBaru(`<div class="isi"><div class="baris"><div class="tas">${ikon("tas")}</div><div class="baris" id="slot"></div></div><div class="baris barang dengar" id="barang"></div></div>`, "kamar");
  let besar = D.lvl.tas, salah = 0, pakai = [];
  await ucap("tas_intro");
  for (let ronde = 0; ronde < 4; ronde++) {
    // Panjang instruksi mengikuti anak: naik setelah berhasil, turun setelah keliru.
    let calon = Object.keys(PESAN[besar]).filter(k => !pakai.includes(k));
    if (!calon.length) calon = Object.keys(PESAN[besar]);
    const id = acak(calon)[0], minta = PESAN[besar][id]; pakai.push(id);
    const lainnya = acak(["buku", "botol", "topi", "pensil", "bekal"].filter(x => !minta.includes(x)));
    const jenis = [...new Set(minta)], jumlah = besar + 2;
    const rak = acak([...jenis, acak(["robot", "bola", "bantal"])[0], ...lainnya].slice(0, jumlah));
    let n = 0, keliru = 0, buka;
    const slot = contoh => $("#slot").innerHTML = minta.map((x, i) => i < n ? `<div class="slot isi2">${ikon(x)}</div>` : `<div class="slot contoh">${contoh ? ikon(x) : ""}</div>`).join("");
    const kunci = v => { $("#barang").classList.toggle("dengar", v); layar.querySelectorAll("#barang button").forEach(b => b.disabled = v); };
    const dengarkan = async () => { siapUlang(null); kunci(true); slot(true); await ucap(id); await jeda(300); if (besar > 1 && !keliru) slot(false); kunci(false); siapUlang(dengarkan); };
    $("#barang").innerHTML = rak.map(x => `<button class="kartu" data-x="${x}" aria-label="${x}">${ikon(x)}</button>`).join("");
    const lengkap = new Promise(r => buka = r);
    layar.querySelectorAll("#barang button").forEach(b => b.onclick = async () => {
      const x = b.dataset.x;
      if (x === minta[n]) {
        n++; ting(); slot(besar === 1 || keliru);
        $(".tas").classList.remove("telan"); void $(".tas").offsetWidth; $(".tas").classList.add("telan");
        if (n === minta.length) { kunci(true); siapUlang(null); buka(); }
        else if (!minta.slice(n).includes(x)) b.classList.add("hilang");
      } else {
        dug(); keliru++; salah++; kunci(true); siapUlang(null);
        b.classList.add("goyang"); setTimeout(() => b.classList.remove("goyang"), 450);
        await ucap(["robot", "bola", "bantal"].includes(x) ? "tas_rumah" : "tas_salah");
        await dengarkan();
        if (keliru > 1) layar.querySelector(`[data-x="${minta[n]}"]`)?.classList.add("bantu");
      }
    });
    await dengarkan(); await lengkap;
    await ucap(keliru ? "tas_ok3" : besar > 1 ? "tas_ok2" : "tas_ok1"); await jeda(350);
    besar = keliru > 1 ? Math.max(1, besar - 1) : keliru ? besar : Math.min(3, besar + (ronde % 2));
  }
  tutup("tas", salah, "tas_selesai");
}

/* ---------- 2. Tunggu tanda ---------- */
async function mainBaris() {
  const L = D.lvl.baris, tunggu = [0, 2400, 2000, 1700][L];
  layarBaru(`<div class="isi"><div class="baris"><div class="tanda">${guru("senang", true)}<div class="papan" id="papan"></div></div><div id="aturan" class="baris"></div></div>
  <div class="jalur"><div class="pintu"></div><div class="orang">${anak(D.kap)}</div></div><button class="injak" aria-label="Jalan">${ikon("jalan")}</button></div>`, "kelas");
  let balik = false, salah = 0, langkah = 0, ketuk = null;
  const P = 6, gambar = { b: svg(bintang), m: svg(bulan) };
  const aturan = () => $("#aturan").innerHTML = `<div class="aturan">${balik ? gambar.m : gambar.b}=${ikon("jalan")}</div><div class="aturan">${balik ? gambar.b : gambar.m}=${ikon("stop")}</div>`;
  const posisi = () => $(".orang").style.left = `${langkah / P * 74}%`;
  $(".injak").onclick = () => { if (ketuk) ketuk(); };
  aturan();
  await ucap("baris_intro");
  const urutan = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1]; // 1 = jalan (7 kali), 0 = patung
  urutan.splice(2 + Math.random() * 3 | 0, 1); // sedikit diacak supaya tidak bisa dihafal
  for (let i = 0; langkah < P; i++) {
    if (L > 1 && i === 5) { balik = true; $("#papan").innerHTML = ""; aturan(); await ucap("baris_balik"); }
    let jalan = i < urutan.length ? urutan[i] : 1;
    for (;;) {
      $("#papan").innerHTML = ""; await jeda(600 + Math.random() * 700);
      $("#papan").innerHTML = !!jalan !== balik ? gambar.b : gambar.m; plok();
      const ditekan = await new Promise(r => {
        const a = adegan, t = setTimeout(() => a === adegan && r(false), tunggu);
        ketuk = () => { clearTimeout(t); r(true); };
      });
      ketuk = null;
      if (jalan) {
        if (!ditekan) { ucap("baris_ayo"); await new Promise(r => ketuk = r); ketuk = null; }
        langkah++; ting(); posisi(); await jeda(550); break;
      }
      if (!ditekan) { bunyi(784); break; }
      salah++; dug(); await ucap("baris_ups");
    }
  }
  $("#papan").innerHTML = gambar.b; $(".orang svg").classList.add("lompat");
  tutup("baris", salah, "baris_selesai");
}

/* ---------- 3. Berani bicara ---------- */
const SITUASI = [
  { id: "s_bekal", gbr: "bekal", opsi: { a: ["bicara", "bekal"], b: ["diam", "titik"], c: ["sedih", "tumpah"] } },
  { id: "s_toilet", gbr: "pipis", opsi: { a: ["bicara", "pipis"], b: ["diam", "rumah"], c: ["diam", "pintu"] } },
  { id: "s_paham", gbr: "tanya", opsi: { a: ["bicara", "tanya"], b: ["senang", "jempol"], c: ["diam", "main"] } },
  { id: "s_pensil", gbr: "patah", teman: true, opsi: { a: ["bicara", "pinjam"], b: ["diam", "kosong"], c: ["senang", "ambil"] } },
  { id: "s_lutut", gbr: "lutut", opsi: { a: ["bicara", "lutut"], b: ["diam", "semak"], c: ["senang", "lari"] } }
];
async function mainBicara() {
  layarBaru(`<div class="isi" id="isi"><div class="balon">${wajah(D.kap, "diam")}</div></div>`, "kelas");
  await ucap("bicara_intro");
  for (let i = 0; i < 2; i++) {
    $(".balon").classList.add("penuh"); await ucap("tarik"); await jeda(2000);
    $(".balon").classList.remove("penuh"); await ucap("hembus"); await jeda(1700);
  }
  let salah = 0;
  const banyak = D.lvl.bicara > 1 ? 3 : 2;
  for (let i = 0; i < 3; i++) {
    const s = SITUASI[D.situasi++ % SITUASI.length]; simpan();
    const lawan = m => s.teman ? anak((D.kap + 1) % 3, m, false) : guru(m);
    const opsi = acak(banyak === 3 ? ["a", "b", "c"] : ["a", acak(["b", "c"])[0]]);
    $("#isi").innerHTML = `<div class="adegan">${anak(D.kap, "cemas")}<div class="pikir">${ikon(s.gbr)}</div></div><div class="pilihan">${opsi.map(o => `<button class="kartu" data-o="${o}" disabled><span class="gbr">${wajah(D.kap, s.opsi[o][0])}${ikon(s.opsi[o][1])}</span>${NASKAH[s.id + "_" + o]}</button>`).join("")}</div>`;
    const tombol = [...layar.querySelectorAll("[data-o]")], gugur = new Set();
    const kunci = v => tombol.forEach(b => b.disabled = v || gugur.has(b));
    const bacakan = async () => {
      siapUlang(null); kunci(true); await ucap(s.id);
      for (const b of tombol) if (!gugur.has(b)) { b.classList.add("sorot"); await ucap(s.id + "_" + b.dataset.o); await jeda(250); b.classList.remove("sorot"); }
      $("#teks").textContent = NASKAH[s.id]; kunci(false); siapUlang(bacakan);
    };
    const benar = new Promise(r => tombol.forEach(b => b.onclick = async () => {
      siapUlang(null); kunci(true);
      if (b.dataset.o === "a") return r();
      plok(); salah++; gugur.add(b); b.classList.add("redup");
      await ucap(`${s.id}_${b.dataset.o}x`); kunci(false); siapUlang(bacakan);
    }));
    await bacakan(); await benar; ting();
    // Anak mengucapkan sendiri kalimatnya. Tidak ada mikrofon; anak yang memutuskan kapan selesai.
    $("#isi").innerHTML = `<div class="adegan">${anak(D.kap, "bicara")}${lawan("senang")}</div><div class="kata">${NASKAH[s.id + "_a"]}</div><button class="besar" id="sudah" disabled>Sudah kuucapkan</button>`;
    const contoh = async () => { siapUlang(null); await ucap(s.id + "_a"); await jeda(200); await ucap("ucap"); $("#sudah").disabled = false; siapUlang(contoh); };
    await contoh();
    await new Promise(r => $("#sudah").onclick = r);
    siapUlang(null); $("#sudah").disabled = true; ting(); $(".adegan").innerHTML = anak(D.kap, "senang") + lawan("bicara");
    await ucap(s.id + "_ok"); await jeda(500);
  }
  $(".adegan svg").classList.add("lompat");
  tutup("bicara", salah, "bicara_selesai");
}

/* ---------- 4. Bisa sendiri ---------- */
async function mainUrut() {
  const L = D.lvl.urut;
  const babak = [
    ["urut_makan", L > 1 ? ["cuci", "buka", "makan", "sampah"] : ["cuci", "buka", "makan"]],
    ["urut_toilet", L > 1 ? ["ketuk", "pipis", "siram", "cuci"] : ["pipis", "siram", "cuci"]],
    ...(L > 2 ? [["urut_sepatu", ["kaus", "sepatu", "rekat"]]] : [])
  ];
  layarBaru(`<div class="isi"><div class="baris" id="slot"></div><div class="baris barang" id="barang"></div></div>`, "kelas");
  let salah = 0;
  for (const [tanya, langkah] of babak) {
    let n = 0, keliru = 0;
    const slot = () => $("#slot").innerHTML = langkah.map((x, i) => `<div class="slot ${i < n ? "isi2" : ""}">${i < n ? ikon(x) : i + 1}</div>`).join("");
    slot();
    let kocok; do kocok = acak(langkah); while (kocok.join() === langkah.join());
    $("#barang").innerHTML = kocok.map(x => `<button class="kartu" data-x="${x}" aria-label="${NASKAH["k_" + x]}">${ikon(x)}</button>`).join("");
    const semua = [...layar.querySelectorAll("#barang button")], kunci = v => semua.forEach(b => b.disabled = v);
    siapUlang(() => ucap(tanya)); ucap(tanya);
    await new Promise(r => semua.forEach(b => b.onclick = async () => {
      const x = b.dataset.x; kunci(true); siapUlang(null);
      if (x === langkah[n]) {
        n++; keliru = 0; ting(); slot(); b.classList.add("hilang"); semua.forEach(q => q.classList.remove("bantu"));
        await ucap("k_" + x);
        if (n === langkah.length) return r();
      } else {
        salah++; keliru++; dug(); b.classList.add("goyang"); setTimeout(() => b.classList.remove("goyang"), 450);
        await ucap("urut_salah");
        if (keliru > 1) semua.find(q => q.dataset.x === langkah[n]).classList.add("bantu");
      }
      kunci(false); siapUlang(() => ucap(tanya));
    }));
    await jeda(500);
  }
  tutup("urut", salah, "urut_selesai");
}

/* ---------- catatan huruf & angka: hanya jawaban pertama yang dihitung ---------- */
function catat(jenis, x, benar) { D[jenis][x] = ((D[jenis][x] || "") + (benar ? 1 : 0)).slice(-4); simpan(); }
// 0 belum dicoba, 1 sedang berlatih, 2 sering tepat (paling sedikit 3 kali tepat dari 4 percobaan terakhir)
function status(jenis, x) { const s = D[jenis][x] || ""; return !s ? 0 : s.replace(/0/g, "").length >= 3 ? 2 : 1; }
const besar = h => h.toUpperCase(), Hh = h => besar(h) + h;
const hurufNama = () => [...new Set(D.nama.toLowerCase())];
const ALFABET = [..."abcdefghijklmnopqrstuvwxyz"];
const kedipSalah = b => { b.classList.add("goyang"); setTimeout(() => b.classList.remove("goyang"), 450); };

/* Satu soal pilihan. isi(x) = isi kartu. Mengembalikan jumlah keliru. */
async function soal({ wadah, pilihan, benar, isi, tanya, salah, label = x => x }) {
  let keliru = 0;
  wadah.innerHTML = pilihan.map(x => `<button class="kartu" data-x="${x}" aria-label="${label(x)}" disabled>${isi(x)}</button>`).join("");
  const semua = [...wadah.children], kunci = v => semua.forEach(b => b.disabled = v || b.classList.contains("redup"));
  const bertanya = async () => { siapUlang(null); kunci(true); await tanya(keliru); kunci(false); siapUlang(bertanya); };
  const selesai = new Promise(r => semua.forEach(b => b.onclick = async () => {
    siapUlang(null); kunci(true);
    if (b.dataset.x === String(benar)) { ting(); b.classList.add("sorot"); return r(); }
    keliru++; dug(); kedipSalah(b); b.classList.add("redup");
    await ucap(salah); await bertanya();
    if (keliru > 1) semua.find(q => q.dataset.x === String(benar)).classList.add("bantu");
  }));
  await bertanya(); await selesai;
  return keliru;
}

/* Nama panggilan diketik orang dewasa, disimpan di perangkat ini saja. */
const rapikan = t => { t = t.normalize("NFD").replace(/[^a-zA-Z]/g, "").slice(0, 8).toLowerCase(); return t && besar(t[0]) + t.slice(1); };
function mintaNama(lanjut) {
  layarBaru(`<form class="isi"><label class="kata" for="isiNama">Siapa nama panggilannya?</label><input id="isiNama" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false" value="${D.nama}">
  <p class="ket">Diketik orang dewasa. Paling banyak 8 huruf, dan hanya disimpan di perangkat ini.</p><button class="besar">Pakai nama ini</button></form>`, "kelas");
  $("#teks").textContent = "Untuk Ayah, Bunda, atau pendamping";
  $("form").onsubmit = e => {
    e.preventDefault(); const n = rapikan($("#isiNama").value);
    if (n.length < 2) { $(".ket").textContent = "Isi paling sedikit 2 huruf."; return; }
    D.nama = n; D.tulisKe = 0; simpan(); ting(); lanjut();
  };
}

/* ---------- 5. Namaku ---------- */
async function mainNama() {
  if (!D.nama) return mintaNama(mainNama);
  const L = D.lvl.nama; let salah = 0;
  layarBaru(`<div class="isi"><div class="baris" id="atas"></div><div class="baris barang" id="barang"></div></div>`, "kelas");
  // a. label nama
  const teman = acak(["Budi", "Sari", "Dewi", "Rafi", "Nina", "Tono", "Lala", "Gilang"].filter(n => n !== D.nama && (L > 2 || n[0] !== D.nama[0]))).slice(0, L > 1 ? 2 : 1);
  $("#barang").classList.add("label");
  salah += await soal({ wadah: $("#barang"), pilihan: acak([D.nama, ...teman]), benar: D.nama, isi: n => `<b>${n}</b>`, tanya: () => ucap("nama_label"), salah: "nama_label_x" });
  await jeda(500);
  // b. susun nama
  $("#barang").classList.remove("label"); $("#barang").classList.add("kecil");
  let n = 0, keliru = 0;
  const slot = () => $("#atas").innerHTML = [...D.nama].map((h, i) => `<div class="slot huruf ${i < n ? "isi2" : ""}">${i < n || L === 1 || keliru ? `<span${i < n ? "" : ` class="samar"`}>${h}</span>` : ""}</div>`).join("");
  slot();
  let kocok; do kocok = acak(D.nama); while (kocok.join("") === D.nama && new Set(D.nama).size > 1);
  $("#barang").innerHTML = kocok.map(h => `<button class="kartu" data-x="${h}" aria-label="${h}" disabled><b>${h}</b></button>`).join("");
  const ubin = [...$("#barang").children], kunci = v => ubin.forEach(b => b.disabled = v);
  const tanya = async () => { siapUlang(null); kunci(true); await ucap("nama_susun"); kunci(false); siapUlang(tanya); };
  const jadi = new Promise(r => ubin.forEach(b => b.onclick = async () => {
    if (b.dataset.x === D.nama[n]) {
      n++; ting(); b.classList.add("hilang"); slot();
      if (n === D.nama.length) { kunci(true); siapUlang(null); }
      await ucap("h_" + b.dataset.x.toLowerCase());
      if (n === D.nama.length) r();
    } else { salah++; keliru++; dug(); kedipSalah(b); slot(); ucap("nama_susun_x"); }
  }));
  await tanya(); await jadi; await jeda(600);
  // c. cari huruf: huruf namanya dulu, lalu huruf lain
  $("#barang").classList.remove("kecil");
  const urut = a => acak(a).sort((p, q) => status("huruf", p) - status("huruf", q));
  const sendiri = urut(hurufNama()), lain = urut(ALFABET.filter(h => !D.nama.toLowerCase().includes(h) && !"qxz".includes(h)));
  const dicari = L === 1 ? [...sendiri, ...lain].slice(0, 3) : [...sendiri.slice(0, 5 - L), ...lain].slice(0, 4);
  const mirip = "bdpq";
  for (const h of dicari) {
    $("#atas").innerHTML = "";
    const pengecoh = acak(ALFABET.filter(x => x !== h && !"qx".includes(x) && (L > 2 || !(mirip.includes(h) && mirip.includes(x))))).slice(0, L);
    const k = await soal({ wadah: $("#barang"), pilihan: acak([h, ...pengecoh]), benar: h, isi: x => `<b>${Hh(x)}</b>`, tanya: () => ucap("c_" + h), salah: "huruf_x" });
    catat("huruf", h, !k); salah += k;
    if (HURUF[h]) $("#atas").innerHTML = `<div class="slot besar2">${ikon(HURUF[h])}</div>`;
    await ucap("w_" + h); await jeda(400);
  }
  tutup("nama", salah, "nama_selesai");
}

/* ---------- 6. Angka ---------- */
async function mainAngka() {
  const L = D.lvl.angka, batas = L === 1 ? 5 : 10; let salah = 0;
  layarBaru(`<div class="isi"><div class="baris" id="atas"></div><div class="baris barang" id="barang"></div></div>`, "kelas");
  const semua = Array.from({ length: batas }, (_, i) => i + 1);
  // a. cari angka
  for (const a of acak(semua).sort((p, q) => status("angka", p) - status("angka", q)).slice(0, 2)) {
    $("#atas").innerHTML = "";
    const k = await soal({ wadah: $("#barang"), pilihan: acak([a, ...acak(semua.filter(x => x !== a)).slice(0, L)]), benar: a, isi: x => `<b>${x}</b>`, tanya: () => ucap("a_" + a), salah: "angka_x" });
    catat("angka", a, !k); salah += k;
    $("#atas").innerHTML = `<div class="titik">${"<i></i>".repeat(a)}</div>`; // angka = banyaknya benda
    await ucap("n_" + a); await jeda(500);
  }
  // b. ambil sejumlah pensil
  for (let ronde = 0; ronde < 2; ronde++) {
    const minta = [0, 2, 3, 5][L] + (Math.random() * [0, 3, 4, 6][L] | 0), ada = Math.min(12, minta + 2);
    $("#atas").innerHTML = `<div class="nampan" id="nampan"></div><button class="besar" id="cukup">Cukup</button>`;
    $("#barang").innerHTML = `<div class="nampan polos" id="tumpuk">${`<button class="satuan" aria-label="pensil">${ikon("satu")}</button>`.repeat(ada)}</div>`;
    const hitung = () => $("#nampan").children.length;
    const minta1 = async () => { siapUlang(null); await ucap("p_" + minta); siapUlang(minta1); };
    layar.querySelectorAll(".satuan").forEach(b => b.onclick = () => {
      const ke = b.parentNode.id === "tumpuk" ? $("#nampan") : $("#tumpuk"); ke.append(b); plok();
      if (ke.id === "nampan" && hitung() <= 10) ucap("n_" + hitung());
    });
    await minta1();
    await new Promise(r => $("#cukup").onclick = async () => {
      if (hitung() === minta) return r();
      salah++; dug(); siapUlang(null); $("#cukup").disabled = true;
      await ucap(hitung() < minta ? "ambil_kurang" : "ambil_lebih"); await ucap("p_" + minta);
      $("#cukup").disabled = false; siapUlang(minta1);
    });
    siapUlang(null); ting(); layar.querySelectorAll(".satuan,#cukup").forEach(b => b.disabled = true); await ucap("ambil_ok"); await jeda(300);
  }
  // c. engklek: maju dari kotak sekarang, bukan mengulang dari satu
  await ucap("engklek");
  let di = 1;
  $("#atas").innerHTML = "";
  $("#barang").innerHTML = `<div class="lintasan">${semua.map(i => `<button data-x="${i}">${i}</button>`).join("")}</div>`;
  const petak = [...layar.querySelectorAll(".lintasan button")];
  const berdiri = () => petak.forEach((b, i) => { b.innerHTML = i + 1 + (i + 1 === di ? `<span>${wajah(D.kap, "senang")}</span>` : ""); });
  berdiri();
  while (di < batas) {
    const maju = Math.min(batas - di, 1 + (Math.random() * Math.min(3, L + 1) | 0)), tujuan = di + maju; let keliru = 0;
    const suruh = async () => { siapUlang(null); petak.forEach(b => b.disabled = true); await ucap("m_" + (tujuan - di)); petak.forEach(b => b.disabled = false); siapUlang(suruh); };
    const sampai = new Promise(r => petak.forEach(b => b.onclick = async () => {
      const x = +b.dataset.x;
      if (x === di) return;
      if (x === di + 1) {
        di++; keliru = 0; ting(); petak.forEach(q => q.classList.remove("bantu")); berdiri();
        if (di === tujuan) { petak.forEach(q => q.disabled = true); siapUlang(null); await ucap("n_" + di); r(); } else ucap("n_" + di);
      } else { salah++; keliru++; dug(); ucap("engklek_x"); if (keliru > 1) petak[di].classList.add("bantu"); }
    }));
    await suruh(); await sampai; await jeda(250);
  }
  tutup("angka", salah, "angka_selesai");
}

/* ---------- 7. Menulis ---------- */
async function mainTulis() {
  if (!D.nama) return mintaNama(mainTulis);
  const L = D.lvl.tulis, h = [...D.nama], antre = [];
  for (let i = 0; i < 3; i++) antre.push(h[(D.tulisKe + i) % h.length]);
  if (L > 1) antre[2] = String(1 + Math.random() * 9 | 0);
  layarBaru(`<div class="isi"><div class="papantulis"><svg id="tulis" viewBox="0 0 100 140" role="img" aria-label="Tempat menulis"></svg></div><div class="baris" id="atas"></div></div>`, "kelas");
  const s = $("#tulis"), R = [0, 17, 14, 12][L];
  for (const [i, x] of antre.entries()) {
    $("#atas").innerHTML = antre.map((q, j) => `<div class="slot huruf ${j < i ? "isi2" : ""}"><span${j <= i ? "" : ` class="samar"`}>${q}</span></div>`).join("");
    s.innerHTML = `<path d="M0 20 H100 M0 100 H100" class="garis"/><path d="M0 55 H100" class="garis putus"/><g style="opacity:${[0, .5, .4, .28][L]}">${GORES[x].map(d => `<path d="${d}" class="jalan"/>`).join("")}</g><g id="tinta"></g><circle id="awal" r="6.5"/>`;
    const perintah = async () => { siapUlang(null); await ucap(i ? "tulis_lagi" : "tulis"); siapUlang(() => ucap("tulis")); };
    perintah();
    for (const d of GORES[x]) {
      $("#tinta").insertAdjacentHTML("beforeend", `<path d="${d}" class="tinta"/>`);
      const p = $("#tinta").lastElementChild, panjang = p.getTotalLength(), N = Math.max(1, Math.round(panjang / 4));
      const titik = Array.from({ length: N + 1 }, (_, k) => p.getPointAtLength(panjang * k / N));
      let ke = 0;
      p.style.strokeDasharray = `0 ${panjang + 50}`;
      const awal = $("#awal"), taruh = () => { awal.setAttribute("cx", titik[ke].x); awal.setAttribute("cy", titik[ke].y); };
      taruh();
      await new Promise(r => {
        let tekan = false;
        const gerak = e => {
          if (!tekan) return;
          for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
            const m = s.getScreenCTM(), X = (q.clientX - m.e) / m.a, Y = (q.clientY - m.f) / m.d;
            // hanya boleh maju di sepanjang jalur, paling jauh beberapa titik sekali gerak
            for (let k = Math.min(N, ke + 4); k >= ke; k--) if (Math.hypot(titik[k].x - X, titik[k].y - Y) < (k === ke ? R : R * .75)) { ke = Math.max(ke, k); break; }
          }
          p.style.strokeDasharray = `${Math.max(.1, panjang * ke / N)} ${panjang + 50}`; taruh();
          if (ke >= N) { s.onpointerdown = s.onpointermove = s.onpointerup = s.onpointercancel = null; p.style.strokeDasharray = "none"; ting(); r(); }
        };
        s.onpointerdown = e => { tekan = true; try { s.setPointerCapture(e.pointerId); } catch {} gerak(e); };
        s.onpointermove = gerak; s.onpointerup = s.onpointercancel = () => tekan = false;
      });
    }
    $("#awal").remove(); siapUlang(null);
    await ucap(/\d/.test(x) ? "n_" + x : "h_" + x.toLowerCase()); await jeda(500);
  }
  D.tulisKe = (D.tulisKe + 3) % h.length;
  tutup("tulis", 0, "tulis_selesai");
}

/* ---------- 8. Baca kata ---------- */
async function mainBaca() {
  const L = D.lvl.baca; let salah = 0;
  layarBaru(`<div class="isi"><div class="baris" id="atas"></div><div class="baris barang" id="barang"></div></div>`, "kelas");
  for (let i = 0; i < 4; i++) {
    const k = KATA[D.katas++ % KATA.length], kata = k.join(""), semua = KATA.map(x => x.join("")); simpan();
    $("#atas").className = "baris"; $("#atas").innerHTML = k.map((s, j) => `<button class="kartu suku" data-s="${j}"><b>${s}</b></button>`).join("");
    const suku = [...layar.querySelectorAll(".suku")];
    suku.forEach((b, j) => b.onclick = () => ucap("sk_" + k[j]));
    const eja = async () => { for (const [j, b] of suku.entries()) { b.classList.add("sorot"); await ucap("sk_" + k[j]); await jeda(150); b.classList.remove("sorot"); } };
    salah += await soal({
      wadah: $("#barang"), pilihan: acak([kata, ...acak(semua.filter(x => x !== kata)).slice(0, L > 1 ? 2 : 1)]), benar: kata, isi: ikon, salah: "baca_x",
      // tingkat 3: anak membunyikan sendiri; dibantu lagi kalau keliru
      tanya: async keliru => { if (L > 2 && !keliru) return ucap("baca_sendiri"); if (!keliru) await ucap("baca"); await eja(); }
    });
    suku.forEach(b => b.disabled = true); $("#atas").classList.add("gabung");
    await ucap("kt_" + kata); await jeda(500);
  }
  tutup("baca", salah, "baca_selesai");
}

/* ---------- untuk orang tua ---------- */
function saranMalamIni() {
  const a = [], h = [...hurufNama(), ..."aiuebmkt"].find(x => status("huruf", x) < 2), n = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].find(x => status("angka", x) < 2);
  if (!D.nama) a.push("Isi nama panggilannya di latihan Namaku, supaya huruf pertama yang dipelajari adalah huruf miliknya sendiri.");
  if (h) a.push(`Cari huruf <b>${Hh(h)}</b> bersama di bungkus makanan atau sampul buku. Cukup tiga kali ketemu.`);
  if (n) a.push(`Minta ia mengambilkan <b>${n}</b> sendok, lalu tunjukkan tulisan angka ${n}.`);
  a.push(D.nama ? `Sediakan kertas dan pensil, dan biarkan ia menulis <b>${D.nama}</b> semampunya.` : "Bacakan satu buku, dan telusuri judulnya dengan jari.");
  return a;
}
const KHAWATIR = [
  ["Belum bisa membaca", "Sekolah tidak boleh menyeleksi murid baru SD dengan tes membaca, menulis, atau berhitung (Permendikdasmen 3/2025). Langkah awalnya adalah mengenal bunyi huruf, lalu menggabungkan suku kata.", "Namaku, lalu Baca kata. Bacakan buku setiap hari walau hanya lima menit."],
  ["Belum mengenal huruf", "Mulai dari huruf di namanya. Huruf itu paling sering ia lihat dan paling berarti baginya.", "Namaku. Tempel label namanya di tas dan botol minum."],
  ["Belum lancar menulis", "Di layar anak hanya belajar arah goresannya. Kekuatan jari datang dari pensil, krayon, menggunting, dan meremas adonan.", "Menulis, lalu langsung lanjut di kertas."],
  ["Belum mengenal angka", "Hafal urutan satu sampai sepuluh belum tentu paham jumlahnya. Latih dengan benda yang bisa dipegang.", "Angka. Minta ia menghitung sendok atau anak tangga."],
  ["Menangis atau tidak mau ditinggal", "Ini wajar di hari-hari awal. Pamit dengan singkat dan pasti, lalu sebutkan kapan ia dijemput.", "Berani bicara, untuk latihan tarik napas."],
  ["Malu minta tolong atau izin ke toilet", "Anak lebih mudah mengucapkannya di sekolah kalau kalimatnya sudah sering diucapkan di rumah.", "Berani bicara dan Bisa sendiri."],
  ["Sulit duduk dan mendengarkan", "Mulai dari instruksi pendek, satu langkah dulu. Tambah langkahnya kalau sudah mudah.", "Siapkan tas dan Tunggu tanda."]
];
function orangTua() {
  const petak = (jenis, x, t) => `<i class="s${status(jenis, x)}" title="${["belum dicoba", "sedang berlatih", "sering tepat"][status(jenis, x)]}">${t}</i>`;
  const milik = hurufNama();
  layarBaru(`<div class="lembar"><button class="besar lain" id="balik">Kembali ke game</button>
  <h1 style="margin-top:26px">Untuk orang tua</h1>
  <section class="malam"><h2>Malam ini, cukup 5 menit</h2><ul>${saranMalamIni().map(x => `<li>${x}</li>`).join("")}</ul></section>
  <h2>Sudah sampai mana</h2>
  <p class="kunci"><i class="s2">A</i> sering tepat <i class="s1">A</i> sedang berlatih <i class="s0">A</i> belum dicoba</p>
  <h3>Huruf${D.nama ? ` di nama ${D.nama}` : ""}</h3>
  ${D.nama ? `<div class="petak">${milik.map(h => petak("huruf", h, Hh(h))).join("")}</div><h3>Huruf lainnya</h3>` : ""}
  <div class="petak">${ALFABET.filter(h => !milik.includes(h)).map(h => petak("huruf", h, Hh(h))).join("")}</div>
  <h3>Angka</h3><div class="petak">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => petak("angka", n, n)).join("")}</div>
  <p>“Sering tepat” berarti tiga dari empat jawaban pertamanya yang terakhir benar. Anak bisa kebetulan menebak, jadi pastikan lagi dengan benda di rumah. Warna ini bukan nilai, dan sebaiknya tidak dibahas di depan anak.</p>
  <p><button class="besar lain" id="gantiNama">${D.nama ? "Ganti nama panggilan" : "Isi nama panggilan"}</button></p>
  <h2>Yang sering dikhawatirkan</h2>
  ${KHAWATIR.map(k => `<details><summary>${k[0]}</summary><p>${k[1]}</p><p><b>Yang bisa dicoba:</b> ${k[2]}</p></details>`).join("")}
  <p>Kalau kekhawatirannya menetap, atau ada hal lain seperti sulit melihat, mendengar, atau berbicara, tanyakan ke gurunya atau dokter anak.</p>
  <h2>Cara menemani</h2>
  <ul><li>Duduk di sampingnya. Satu atau dua latihan sekali main sudah cukup, sekitar 10 menit.</li><li>Pujilah usahanya, misalnya “Kamu mendengarkan sampai selesai”, bukan “Kamu pintar”.</li><li>Tekan “Sudah dilakukan” hanya setelah misi rumah benar-benar dikerjakan. Benderanya baru terpasang saat itu.</li></ul>
  <h2>Semua latihan</h2>
  <ul>${MISI.map(m => `<li><b>${m.nama}</b>: ${m.latih}. Tingkat ${D.lvl[m.id]} dari 3, dimainkan ${D.main[m.id] || 0} kali, misi rumah ${D.rumah[m.id] || 0} kali.</li>`).join("")}</ul>
  <h2>Yang perlu diketahui</h2>
  <p>Game ini membantu berlatih rutinitas sekolah serta mengenal huruf dan angka. Manfaatnya belum pernah diuji dalam penelitian, dan hasilnya bukan ukuran siap atau tidaknya anak masuk SD. Tidak ada iklan, akun, mikrofon, atau pembelian. Nama dan kemajuan hanya disimpan di perangkat ini.</p>
  <p><button class="besar lain" id="hapus">Hapus nama dan kemajuan</button></p></div>`, "langit", false);
  $("#balik").onclick = judul;
  $("#gantiNama").onclick = () => mintaNama(orangTua);
  let yakin = false;
  $("#hapus").onclick = e => { if (!yakin) { yakin = true; e.target.textContent = "Ketuk lagi untuk menghapus"; return; } D = awal(); simpan(); orangTua(); };
}

judul();
}
