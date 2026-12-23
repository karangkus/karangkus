"use strict";
{
const $ = s => layar.querySelector(s), layar = document.getElementById("layar");
const acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- simpanan (hanya di perangkat ini) ---------- */
const KUNCI = "besok-sd-v1";
const awal = () => ({ kap: 0, lvl: { tas: 1, baris: 1, bicara: 1, urut: 1 }, main: {}, rumah: {}, situasi: 0, sesi: { n: 0, t: 0 } });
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
    pemutar.src = window.SUARA?.[id] || `suara/${id}.mp3`; // SUARA hanya ada di versi satu berkas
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
  const pilih = k => { D.kap = k; simpan(); layar.querySelectorAll(".pilih button").forEach((b, i) => { b.setAttribute("aria-pressed", i === k); }); };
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
  { id: "urut", nama: "Bisa sendiri", gbr: "bekal", w: "#1f9e89", main: mainUrut, latih: "urutan makan, ke toilet, dan memakai sepatu" }
];
function peta() {
  layarBaru(`<div class="umbul">${MISI.map(m => `<i style="--w:${m.w}" class="${D.rumah[m.id] ? "ada" : ""}"></i>`).join("")}</div>
  <div class="peta">${anak(D.kap)}<div class="engklek">${MISI.map((m, i) => `<div class="kotak"><button class="main" data-m="${i}">${ikon(m.gbr)}${m.nama}</button>${D.main[m.id] ? `<button class="rumah ${D.rumah[m.id] ? "sudah" : ""}" data-r="${i}">${D.rumah[m.id] ? "Misi rumah selesai" : "Misi rumah"}</button>` : ""}</div>`).join("")}</div></div>
  <button class="ortu">Untuk orang tua</button>`, "halaman");
  $("#pulang").onclick = judul;
  $(".ortu").onclick = orangTua;
  layar.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { ting(); mulaiMisi(MISI[b.dataset.m]); });
  layar.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { plok(); misiRumah(MISI[b.dataset.r]); });
  siapUlang(() => ucap("peta"));
  ucap(MISI.every(m => D.rumah[m.id]) ? "semua" : "peta");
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

/* ---------- untuk orang tua ---------- */
function orangTua() {
  layarBaru(`<div class="lembar"><button class="besar lain" id="balik">Kembali ke game</button>
  <h1 style="margin-top:26px">Untuk orang tua</h1>
  <p>Game ini melatih hal kecil yang dipakai anak setiap hari di SD: mendengar instruksi sampai selesai, menunggu tanda, meminta bantuan, dan mengurus diri. Bagian terpentingnya terjadi setelah layar dimatikan, yaitu misi rumah.</p>
  <h2>Cara menemani</h2>
  <ul><li>Duduk di sampingnya. Satu atau dua latihan sekali main sudah cukup, sekitar 10 menit.</li><li>Biarkan ia keliru. Game akan mengulang dan memberi petunjuk tanpa hukuman.</li><li>Pujilah usahanya, misalnya “Kamu mendengarkan sampai selesai”, bukan “Kamu pintar”.</li><li>Tekan “Sudah dilakukan” hanya setelah misi rumah benar-benar dikerjakan. Benderanya baru terpasang saat itu.</li></ul>
  <h2>Latihan dan misi rumah</h2>
  <ul>${MISI.map(m => `<li><b>${m.nama}</b> (${m.latih}). ${NASKAH["misi_" + m.id].replace("Sekarang misi sungguhan! ", "Misi rumah: ")} <br>Tingkat ${D.lvl[m.id]} dari 3, dimainkan ${D.main[m.id] || 0} kali, misi rumah ${D.rumah[m.id] || 0} kali.</li>`).join("")}</ul>
  <h2>Yang perlu diketahui</h2>
  <p>Game ini membantu berlatih rutinitas sekolah. Manfaatnya belum pernah diuji dalam penelitian, dan hasilnya bukan ukuran siap atau tidaknya anak masuk SD. Tidak ada iklan, akun, mikrofon, atau pembelian. Kemajuan hanya disimpan di perangkat ini.</p>
  <p><button class="besar lain" id="hapus">Hapus kemajuan</button></p></div>`, "langit", false);
  $("#balik").onclick = judul;
  let yakin = false;
  $("#hapus").onclick = e => { if (!yakin) { yakin = true; e.target.textContent = "Ketuk lagi untuk menghapus"; return; } D = awal(); simpan(); orangTua(); };
}

judul();
}
