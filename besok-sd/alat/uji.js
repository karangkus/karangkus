// Bot yang memainkan game sampai tamat. Pakai: node alat/uji.js [folder tangkapan layar]
// Suara dan jeda dipercepat, kecuali pada uji "suara asli".
const { chromium } = require("playwright"), path = require("path"), assert = require("assert");
const NASKAH = require("../naskah.js"), foto = process.argv[2];
// Lewat http, bukan file://. Di file://, simpanan bisa terbaca basi bila skrip penguji membacanya tepat setelah muat ulang.
const akar = path.resolve(__dirname, process.env.VERSI === "satu" ? "../dist" : ".."), JENIS = { ".html": "text/html", ".js": "text/javascript", ".mp3": "audio/mpeg" };
const peladen = require("http").createServer((q, r) => require("fs").readFile(path.join(akar, path.normalize(q.url === "/" ? "/index.html" : q.url)), (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": JENIS[path.extname(q.url)] || "text/html" }); r.end(d); }));
let url;
const LAYAR = { hp: [390, 844], hpkecil: [360, 640], datar: [844, 390], tablet: [1024, 768], laptop: [1440, 900] };
const NAMA = { buku: "buku", "botol minum": "botol", topi: "topi", "kotak pensil": "pensil", "kotak bekal": "bekal" };
const URUT = { urut_makan: ["cuci", "buka", "makan", "sampah"], urut_toilet: ["ketuk", "pipis", "siram", "cuci"], urut_sepatu: ["kaus", "sepatu", "rekat"] };

async function buka(b, ukuran, lvl, ekstra = {}) {
  const [width, height] = LAYAR[ukuran];
  const p = await (await b.newContext({ viewport: { width, height }, hasTouch: true })).newPage();
  p.galat = [];
  p.on("pageerror", e => p.galat.push(e.message));
  await p.addInitScript(([lvl, ekstra]) => {
    if (!localStorage.getItem("besok-sd-v1")) localStorage.setItem("besok-sd-v1", JSON.stringify({ kap: lvl - 1, lvl: Object.fromEntries(["tas", "baris", "bicara", "urut", "nama", "angka", "tulis", "baca"].map(k => [k, lvl])), nama: lvl === 1 ? "" : lvl === 2 ? "Annisa" : "Muhammad", ...ekstra }));
    if (ekstra.asli) return;
    const st = window.setTimeout; window.setTimeout = (f, ms, ...a) => st(f, ms / 8, ...a);
    HTMLMediaElement.prototype.play = function () { st(() => this.onended && this.onended(), 60); return Promise.resolve(); };
  }, [lvl, ekstra]);
  await p.goto(url);
  return p;
}
const teks = p => p.textContent("#teks");
async function luber(p, ket) {
  const x = await p.evaluate(() => {
    const L = innerWidth, T = innerHeight, r = [];
    for (const e of document.querySelectorAll("button,#teks,.slot,.kata,.surat,.balon,h1")) {
      if (e.closest(".lembar")) continue;
      const q = e.getBoundingClientRect();
      if (q.width && (q.left < -2 || q.right > L + 2 || q.top < -2 || q.bottom > T + 2)) r.push(`${e.className || e.id || e.tagName} ${[q.left, q.top, q.right, q.bottom].map(Math.round)}`);
    }
    // tombol tidak boleh saling menimpa
    const t = [...document.querySelectorAll("button:not(.hilang)")].map(e => [e, e.getBoundingClientRect()]);
    for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
      const [a, A] = t[i], [c, C] = t[j];
      if (Math.min(A.right, C.right) - Math.max(A.left, C.left) > 5 && Math.min(A.bottom, C.bottom) - Math.max(A.top, C.top) > 5) r.push(`tindih ${a.className || a.id}/${c.className || c.id}`);
    }
    return r;
  });
  if (x.length) masalah.add(ket + ": " + x.join(" | "));
}
const masalah = new Set();
async function jepret(p, n) { await luber(p, n); if (foto) await p.screenshot({ path: `${foto}/${n}.png` }); }

const siap = p => p.waitForFunction(() => !document.querySelector("#ulang") || !document.querySelector("#ulang").disabled || document.querySelector(".surat"), null, { timeout: 20000, polling: 20 });
const main = {
  async tas(p, tag, salah) {
    for (let r = 0; r < 4; r++) {
      await siap(p);
      const minta = (await teks(p)).replace("Masukkan ", "").replace(".", "").split(", lalu ").flatMap(x => x.startsWith("dua ") ? [NAMA[x.slice(4)], NAMA[x.slice(4)]] : [NAMA[x]]);
      if (!r) await jepret(p, tag + "-tas");
      if (salah && r < 2) { await p.click('[data-x="robot"],[data-x="bola"],[data-x="bantal"]'); await p.waitForTimeout(80); await siap(p); }
      for (const x of minta) await p.click(`[data-x="${x}"]`);
      await p.waitForTimeout(60);
    }
  },
  async baris(p, tag, salah) {
    let balik = false, sekali = salah, f = 0;
    for (;;) {
      const s = await p.evaluate(() => ({ surat: !!document.querySelector(".surat"), t: document.querySelector("#teks").textContent, papan: (document.querySelector("#papan")?.innerHTML || "").includes("a9c4ff") ? "m" : document.querySelector("#papan svg") ? "b" : "" }));
      if (s.surat) return;
      if (s.t.includes("dibalik")) balik = true;
      if (s.papan) {
        if (!f++) await jepret(p, tag + "-baris");
        const jalan = (s.papan === "b") !== balik;
        if (jalan || sekali) { if (!jalan) sekali = false; await p.locator(".injak").click({ timeout: 2000 }).catch(() => {}); }
        await p.waitForFunction(() => !document.querySelector("#papan svg") || document.querySelector(".surat"), null, { timeout: 8000, polling: 10 }).catch(() => {});
      }
      await p.waitForTimeout(10);
    }
  },
  async bicara(p, tag, salah) {
    await jepret(p, tag + "-napas");
    for (let r = 0; r < 3; r++) {
      await p.waitForFunction(() => document.querySelector('[data-o="a"]:not(:disabled)'), null, { timeout: 30000 });
      await jepret(p, tag + "-bicara" + r);
      if (salah) { await p.locator('[data-o]:not([data-o="a"])').first().click(); await p.waitForFunction(() => document.querySelector('[data-o="a"]:not(:disabled)')); }
      await p.click('[data-o="a"]');
      await p.waitForSelector("#sudah:not(:disabled)"); if (!r) await jepret(p, tag + "-ucap"); await p.click("#sudah");
    }
  },
  async urut(p, tag, salah) {
    for (let i = 0; ; i++) {
      await p.waitForFunction(() => document.querySelector("#barang button:not(:disabled):not(.hilang)") || document.querySelector(".surat"));
      if (await p.$(".surat")) return;
      if (!i) await jepret(p, tag + "-urut");
      const ada = await p.$$eval("#barang button", b => b.map(x => [x.dataset.x, x.classList.contains("hilang")]));
      const u = Object.values(URUT).find(u => ada.every(a => u.includes(a[0]))), sisa = u.filter(x => ada.some(a => a[0] === x && !a[1]));
      if (salah && sisa.length > 1 && i < 2) { await p.click(`[data-x="${sisa[1]}"]`); await p.waitForTimeout(150); continue; }
      await p.click(`[data-x="${sisa[0]}"]`); await p.waitForTimeout(100);
    }
  },
  async nama(p, tag, salah) {
    if (await p.$("#isiNama")) { await jepret(p, tag + "-isinama"); await p.fill("#isiNama", " R4fi! "); await p.click("form button"); }
    const nama = await p.evaluate(() => JSON.parse(localStorage.getItem("besok-sd-v1")).nama);
    await siap(p); await jepret(p, tag + "-nama-label");
    if (salah) { await p.click(`[data-x]:not([data-x="${nama}"])`); await p.waitForTimeout(100); await siap(p); }
    await p.click(`[data-x="${nama}"]`);
    await p.waitForFunction(() => document.querySelector(".kecil button:not(:disabled)")); await jepret(p, tag + "-nama-susun");
    for (const h of nama) await p.locator(`[data-x="${h}"]:not(.hilang)`).first().click();
    await pilihSampaiSurat(p, tag + "-nama-huruf", salah, t => (t.match(/Cari huruf (.)\./) || [])[1]?.toLowerCase());
    const D = await p.evaluate(() => JSON.parse(localStorage.getItem("besok-sd-v1"))); assert(Object.keys(D.huruf).length >= 3, "catatan huruf");
  },
  async angka(p, tag, salah) {
    const N = NASKAH, nilai = t => Object.keys(N).find(k => /^[ap]_\d+$/.test(k) && N[k] === t)?.slice(2);
    for (let r = 0; r < 2; r++) {
      await p.waitForFunction(() => /^Cari angka/.test(document.querySelector("#teks").textContent) && !document.querySelector("#ulang").disabled);
      if (!r) await jepret(p, tag + "-angka-cari");
      await p.click(`[data-x="${nilai(await teks(p))}"]`); await p.waitForFunction(() => !/^Cari angka/.test(document.querySelector("#teks").textContent));
    }
    for (let r = 0; r < 2; r++) {
      await p.waitForFunction(() => /^Ambil .* pensil/.test(document.querySelector("#teks").textContent) && !document.querySelector("#ulang").disabled);
      const n = +nilai(await teks(p));
      if (salah && !r) { await p.click("#tumpuk .satuan"); await p.click("#cukup"); await p.waitForFunction(() => /^Ambil/.test(document.querySelector("#teks").textContent) && !document.querySelector("#cukup").disabled); await p.click("#nampan .satuan"); }
      for (let i = 0; i < n; i++) await p.locator("#tumpuk .satuan").first().click();
      if (!r) await jepret(p, tag + "-angka-ambil");
      await p.click("#cukup"); await p.waitForFunction(() => !document.querySelector("#cukup") || document.querySelector("#cukup").disabled); await p.waitForTimeout(150);
    }
    await p.waitForSelector(".lintasan"); let f = 0;
    while (!(await p.$(".surat"))) {
      const di = await p.evaluate(() => { const s = document.querySelector(".lintasan span"); return s && !s.parentNode.nextElementSibling?.disabled ? +s.parentNode.dataset.x : 0; });
      if (di) { if (!f++) { await jepret(p, tag + "-angka-engklek"); if (salah && await p.$(`.lintasan [data-x="${di + 2}"]`)) await p.click(`.lintasan [data-x="${di + 2}"]`); } await p.locator(`.lintasan [data-x="${di + 1}"]`).click({ timeout: 1500 }).catch(() => {}); }
      await p.waitForTimeout(20);
    }
  },
  async tulis(p, tag) {
    if (await p.$("#isiNama")) { await p.fill("#isiNama", "Rafi"); await p.click("form button"); }
    let goresan = 0;
    while (!(await p.$(".surat"))) {
      if (!(await p.$("#awal"))) { await p.waitForTimeout(20); continue; }
      const t = await p.evaluate(() => { const a = [...document.querySelectorAll(".tinta")].pop(); if (!a || a.style.strokeDasharray === "none") return null; const m = a.getScreenCTM(), L = a.getTotalLength(); return Array.from({ length: 26 }, (_, i) => { const q = a.getPointAtLength(L * i / 25); return [q.x * m.a + m.e, q.y * m.d + m.f]; }); });
      if (!t) { await p.waitForTimeout(20); continue; }
      if (!goresan++) await jepret(p, tag + "-tulis");
      await p.mouse.move(...t[0]); await p.mouse.down();
      for (const q of t) await p.mouse.move(q[0] + 3, q[1] - 3, { steps: 2 }); // jari anak tidak persis di garis
      await p.mouse.up(); await p.waitForTimeout(10);
      if (goresan === 2) await jepret(p, tag + "-tulis2");
      assert(goresan < 40, "goresan tidak pernah selesai");
    }
  },
  async baca(p, tag, salah) {
    for (let r = 0; r < 4; r++) {
      await p.waitForFunction(() => document.querySelector(".suku:not(:disabled)") && !document.querySelector("#ulang").disabled);
      if (!r) await jepret(p, tag + "-baca");
      const kata = (await p.$$eval(".suku", b => b.map(x => x.textContent))).join("");
      if (salah && !r) { await p.locator(`[data-x]:not([data-x="${kata}"])`).first().click(); await p.waitForTimeout(100); await siap(p); }
      await p.click(`[data-x="${kata}"]`); await p.waitForFunction(() => !document.querySelector(".suku:not(:disabled)")); if (!r) await jepret(p, tag + "-baca-gabung");
    }
  }
};
async function pilihSampaiSurat(p, nama, salah, cari) {
  for (let f = 0; ;) {
    await p.waitForFunction(() => document.querySelector(".surat") || (/^Cari huruf/.test(document.querySelector("#teks").textContent) && !document.querySelector("#ulang").disabled));
    if (await p.$(".surat")) return;
    if (!f++) await jepret(p, nama);
    const x = cari(await teks(p));
    if (salah && f === 1) { await p.locator(`[data-x]:not([data-x="${x}"])`).first().click(); await p.waitForTimeout(100); continue; }
    await p.click(`[data-x="${x}"]`); await p.waitForTimeout(80);
  }
}
async function satu(b, ukuran, lvl, ids, salah) {
  const p = await buka(b, ukuran, lvl), tag = `${ukuran}-${lvl}`;
  try {
    await jepret(p, tag + "-judul"); await p.click("#mulai"); await jepret(p, tag + "-peta");
    for (const [i, id] of ids.entries()) {
      if (!(await p.$(`[data-m="${id}"]`))) { await p.click("#pindah"); if (!i) await jepret(p, tag + "-kelas"); }
      await p.click(`[data-m="${id}"]`);
      await main[id](p, tag, salah);
      await p.waitForSelector("#sudah", { timeout: 20000 }); await p.waitForSelector(".surat"); await jepret(p, tag + "-misi-" + id);
      await p.click("#sudah");
      if (i === 1) { await p.waitForSelector("#cukup"); await jepret(p, tag + "-istirahat"); await p.click("#cukup"); await p.click("#mulai"); }
      await p.waitForSelector(".engklek");
      const D = await p.evaluate(() => JSON.parse(localStorage.getItem("besok-sd-v1")));
      assert.equal(D.main[id], 1); assert.equal(D.rumah[id], 1);
      if (!salah) assert.equal(D.lvl[id], Math.min(3, lvl + 1), "tingkat naik " + id);
    }
    assert.equal(await p.locator(".umbul .ada").count(), ids.length);
    await jepret(p, tag + "-peta2");
    // sesudah dua latihan, latihan ketiga ditahan layar istirahat
    await p.click('.main'); await p.waitForSelector("#cukup");
    assert.deepEqual(p.galat, []);
    return `lulus ${tag} ${ids} ${salah ? "(sengaja salah)" : ""}`;
  } catch (e) { await p.screenshot({ path: `${foto || "/tmp"}/GAGAL-${tag}-${ids}.png` }); throw new Error(`${tag} ${ids}: ${e.message}`); }
  finally { await p.context().close(); }
}
async function suaraAsli(b) {
  const p = await buka(b, "hp", 1, { asli: true });
  const t0 = Date.now(); await p.click("#mulai"); await p.click('.main');
  await p.waitForSelector("#barang button:not(:disabled)", { timeout: 25000 }); const dt = Date.now() - t0;
  assert(dt > 4500 && dt < 15000, "lama suara asli " + dt); assert.deepEqual(p.galat, []);
  // kembali di tengah suara, alur lama tidak boleh hidup lagi
  await p.click("#pulang"); await p.waitForTimeout(3000); assert(await p.$(".engklek"));
  await p.context().close(); return `lulus suara asli (${dt} ms)`;
}
async function catatanOrtu(b) {
  // simpanan versi lama (tanpa huruf, angka, nama) harus tetap terbuka
  const p = await buka(b, "hp", 1); await p.evaluate(() => localStorage.setItem("besok-sd-v1", JSON.stringify({ kap: 2, lvl: { tas: 3 }, main: { tas: 2 }, rumah: { tas: 1 }, sesi: { n: 0, t: 0 } })));
  await p.reload(); await p.click(".ortu"); await jepret(p, "hp-ortu-kosong");
  await p.evaluate(() => { const D = JSON.parse(localStorage.getItem("besok-sd-v1")); Object.assign(D, { nama: "Rafi", huruf: { r: "111", a: "0111", f: "10", b: "1" }, angka: { 1: "111", 2: "1111", 3: "01" } }); localStorage.setItem("besok-sd-v1", JSON.stringify(D)); });
  await p.reload(); await p.click(".ortu");
  const t = await p.textContent(".malam"); assert(t.includes("Ff") && t.includes("3 sendok") && t.includes("Rafi"), t);
  assert.equal(await p.locator(".petak .s2").count(), 4);
  assert(await p.evaluate(() => document.querySelector(".lembar").scrollWidth <= innerWidth), "halaman orang tua melebar");
  await p.locator("summary").first().click(); await jepret(p, "hp-ortu");
  await p.locator(".petak").first().scrollIntoViewIfNeeded(); if (foto) await p.screenshot({ path: `${foto}/hp-ortu2.png` });
  assert.deepEqual(p.galat, []); await p.context().close(); return "lulus catatan orang tua";
}
(async () => {
  await new Promise(r => peladen.listen(0, "127.0.0.1", r)); url = `http://127.0.0.1:${peladen.address().port}/`;
  const b = await chromium.launch({ args: ["--autoplay-policy=user-gesture-required"] });
  const kerja = [];
  for (const [i, u] of Object.keys(LAYAR).entries()) for (const pas of [["tas", "baris"], ["bicara", "urut"], ["nama", "angka"], ["tulis", "baca"]]) kerja.push(() => satu(b, u, i % 3 + 1, pas, i % 2 === 1));
  kerja.unshift(() => suaraAsli(b));
  kerja.push(() => catatanOrtu(b));
  let gagal = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { while (kerja.length) { try { console.log(await kerja.shift()()); } catch (e) { gagal++; console.log("GAGAL", e.message.slice(0, 500)); } } }));
  for (const m of masalah) console.log("TATA LETAK", m);
  await b.close(); process.exit(gagal || masalah.size ? 1 : 0);
})();
