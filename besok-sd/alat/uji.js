// Bot yang memainkan game sampai tamat. Pakai: node alat/uji.js [folder tangkapan layar]
// Suara dan jeda dipercepat, kecuali pada uji "suara asli".
const { chromium } = require("playwright"), path = require("path"), assert = require("assert");
const NASKAH = require("../naskah.js"), foto = process.argv[2];
const url = "file://" + path.resolve(__dirname, "../index.html");
const LAYAR = { hp: [390, 844], hpkecil: [360, 640], datar: [844, 390], tablet: [1024, 768], laptop: [1440, 900] };
const NAMA = { buku: "buku", "botol minum": "botol", topi: "topi", "kotak pensil": "pensil", "kotak bekal": "bekal" };
const URUT = { urut_makan: ["cuci", "buka", "makan", "sampah"], urut_toilet: ["ketuk", "pipis", "siram", "cuci"], urut_sepatu: ["kaus", "sepatu", "rekat"] };

async function buka(b, ukuran, lvl, ekstra = {}) {
  const [width, height] = LAYAR[ukuran];
  const p = await (await b.newContext({ viewport: { width, height }, hasTouch: true })).newPage();
  p.galat = [];
  p.on("pageerror", e => p.galat.push(e.message));
  await p.addInitScript(([lvl, ekstra]) => {
    if (!localStorage.getItem("besok-sd-v1")) localStorage.setItem("besok-sd-v1", JSON.stringify({ kap: lvl - 1, lvl: { tas: lvl, baris: lvl, bicara: lvl, urut: lvl }, ...ekstra }));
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
  }
};
async function satu(b, ukuran, lvl, ids, salah) {
  const p = await buka(b, ukuran, lvl), tag = `${ukuran}-${lvl}`;
  try {
    await jepret(p, tag + "-judul"); await p.click("#mulai"); await jepret(p, tag + "-peta");
    for (const [i, id] of ids.entries()) {
      await p.click(`[data-m="${["tas", "baris", "bicara", "urut"].indexOf(id)}"]`);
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
    await p.click('[data-m="0"]'); await p.waitForSelector("#cukup");
    assert.deepEqual(p.galat, []);
    return `lulus ${tag} ${ids} ${salah ? "(sengaja salah)" : ""}`;
  } catch (e) { await p.screenshot({ path: `${foto || "/tmp"}/GAGAL-${tag}-${ids}.png` }); throw new Error(`${tag} ${ids}: ${e.message}`); }
  finally { await p.context().close(); }
}
async function suaraAsli(b) {
  const p = await buka(b, "hp", 1, { asli: true });
  const t0 = Date.now(); await p.click("#mulai"); await p.click('[data-m="0"]');
  await p.waitForSelector("#barang button:not(:disabled)", { timeout: 25000 }); const dt = Date.now() - t0;
  assert(dt > 4500 && dt < 15000, "lama suara asli " + dt); assert.deepEqual(p.galat, []);
  // kembali di tengah suara, alur lama tidak boleh hidup lagi
  await p.click("#pulang"); await p.waitForTimeout(3000); assert(await p.$(".engklek"));
  await p.context().close(); return `lulus suara asli (${dt} ms)`;
}
(async () => {
  const b = await chromium.launch({ args: ["--autoplay-policy=user-gesture-required"] });
  const kerja = [];
  for (const [i, u] of Object.keys(LAYAR).entries()) for (const pas of [["tas", "baris"], ["bicara", "urut"]]) kerja.push(() => satu(b, u, i % 3 + 1, pas, i % 2 === 1));
  kerja.push(() => suaraAsli(b));
  let gagal = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { while (kerja.length) { try { console.log(await kerja.shift()()); } catch (e) { gagal++; console.log("GAGAL", e.message.slice(0, 500)); } } }));
  for (const m of masalah) console.log("TATA LETAK", m);
  await b.close(); process.exit(gagal || masalah.size ? 1 : 0);
})();
