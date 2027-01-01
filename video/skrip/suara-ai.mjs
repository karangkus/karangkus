// Membuat suara dialog dengan Gemini TTS -> rekaman/<id>.wav, lalu jalankan `npm run suara`.
// Kunci dibaca dari variabel GEMINI_API_KEY; jangan pernah menulisnya di berkas.
// Bisa juga lewat Network secret environment (header x-goog-api-key); variabelnya lalu tidak perlu.
// ULANG=1 dengan GABUNG=1: memotong ulang rekaman gabungan yang sudah ada tanpa meminta suara baru.
// Pakai: node skrip/suara-ai.mjs [episode] [id ...]   (tanpa id = semua baris yang belum ada)
// GABUNG=1: baris satu tokoh direkam dalam satu permintaan lalu dipotong di jedanya (hemat kuota harian).
import fs from "node:fs";
import path from "node:path";
const akar = path.resolve(import.meta.dirname, "..");
const pilih = process.argv.slice(2);
const ep = fs.existsSync(path.join(akar, `src/naskah-${pilih[0]}.json`))
  ? "-" + pilih.shift()
  : "";
const N = JSON.parse(
  fs.readFileSync(path.join(akar, `src/naskah${ep}.json`), "utf8"),
);
const MODEL = process.env.GEMINI_TTS_MODEL ?? "gemini-3.1-flash-tts-preview";
const jeda = (ms) => new Promise((r) => setTimeout(r, ms));

const minta = async (b) => {
  const s = N.suara[b.tokoh];
  // Arahan harus satu kalimat pendek berakhiran titik dua. Model 3.8 ikut membacakan arahan itu,
  // jadi untuknya emosi hanya ditulis sebagai tanda kurung siku berbahasa Inggris (`tanda` di naskah).
  const teks = MODEL.includes("3.8")
    ? `${b.tanda ? `[${b.tanda}] ` : ""}${b.teks}`
    : `Ucapkan sebagai ${s.watak}, ${b.gaya.replaceAll('"', "'")}: ${b.teks}`;
  for (let coba = 1; ; coba++) {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(process.env.GEMINI_API_KEY
            ? { "x-goog-api-key": process.env.GEMINI_API_KEY }
            : {}),
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: teks }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: s.gemini } },
            },
          },
        }),
      },
    );
    const j = await r.json();
    const d = j.candidates?.[0]?.content?.parts?.find(
      (p) => p.inlineData,
    )?.inlineData;
    if (d) return d;
    const pesan = (j.error?.message ?? "tidak ada audio dalam jawaban").replace(
      /\s+/g,
      " ",
    );
    // Kuota harian habis: mengulang percuma.
    const habis = r.status === 429 && /per day/.test(pesan);
    if (coba >= 3 || habis || (r.status >= 400 && r.status < 429))
      throw new Error(`${b.id}: ${r.status} ${pesan}`);
    await jeda(coba * 12000);
  }
};

/** Jawaban API -> PCM 16-bit mono beserta laju cupliknya. */
const pcm = ({ mimeType, data }) => {
  const isi = Buffer.from(data, "base64");
  if (isi.toString("latin1", 0, 4) !== "RIFF")
    return { sr: Number(/rate=(\d+)/.exec(mimeType)?.[1] ?? 24000), isi };
  const sr = isi.readUInt32LE(24);
  let p = 12;
  while (isi.toString("latin1", p, p + 4) !== "data")
    p += 8 + isi.readUInt32LE(p + 4);
  return { sr, isi: isi.subarray(p + 8, p + 8 + isi.readUInt32LE(p + 4)) };
};
const simpan = (id, sr, isi) => {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0);
  h.writeUInt32LE(36 + isi.length, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(sr, 24);
  h.writeUInt32LE(sr * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(isi.length, 40);
  fs.writeFileSync(
    path.join(akar, "rekaman", id + ".wav"),
    Buffer.concat([h, isi]),
  );
};
/** Memotong rekaman menjadi satu bagian per teks: jeda panjang yang paling cocok dengan panjang kalimatnya. */
const potong = (isi, sr, teks) => {
  const w = Math.round(sr * 0.02),
    n = teks.length;
  const keras = Array.from(
    { length: Math.floor(isi.length / 2 / w) },
    (_, k) => {
      let a = 0;
      for (let i = k * w; i < (k + 1) * w; i++)
        a += isi.readInt16LE(i * 2) ** 2;
      return Math.sqrt(a / w);
    },
  );
  const batas = Math.max(...keras) * 0.03;
  const bunyi = keras.flatMap((v, k) => (v > batas ? [k] : []));
  // Jeda = celah minimal 0,16 detik di antara dua bunyi: [awal, akhir].
  const jeda = bunyi
    .slice(1)
    .flatMap((k, i) => (k - bunyi[i] > 8 ? [[bunyi[i], k]] : []));
  if (jeda.length < n - 1) throw new Error("jeda antarbaris tidak ditemukan");
  const huruf = teks.map((t) => t.replace(/\W/g, "").length + 3);
  const tepi = [[0, bunyi[0]], ...jeda, [bunyi.at(-1), keras.length]];
  const bicara =
    bunyi.at(-1) - bunyi[0] - jeda.reduce((a, [x, y]) => a + y - x, 0);
  const laju = bicara / huruf.reduce((a, b) => a + b, 0);
  const diam = (a, b) =>
    tepi.slice(a + 1, b).reduce((t, [x, y]) => t + y - x, 0);
  // biaya[i][j] = biaya terkecil bila i baris pertama berakhir di tepi ke-j
  const biaya = [{ 0: [0, []] }];
  for (let i = 1; i <= n; i++) {
    biaya[i] = {};
    for (let j = i; j < tepi.length; j++) {
      if ((i === n) !== (j === tepi.length - 1)) continue;
      for (const [k, [b, jalur]] of Object.entries(biaya[i - 1])) {
        if (+k >= j) continue;
        const lama = tepi[j][0] - tepi[k][1] - diam(+k, j);
        const beda = Math.log(Math.max(lama, 1) / (laju * huruf[i - 1]));
        const hemat = i < n ? Math.min(tepi[j][1] - tepi[j][0], 60) / 50 : 0;
        const c = b + beda * beda - hemat;
        if (!biaya[i][j] || c < biaya[i][j][0])
          biaya[i][j] = [c, [...jalur, j]];
      }
    }
  }
  const titik = biaya[n][tepi.length - 1][1]
    .slice(0, -1)
    .map((j) => Math.round((tepi[j][0] + tepi[j][1]) / 2) * w * 2);
  return [0, ...titik].map((a, i) => isi.subarray(a, titik[i] ?? isi.length));
};

const antrean = N.adegan.filter(
  (b) =>
    b.teks &&
    (pilih.length
      ? pilih.includes(b.id)
      : !fs.existsSync(path.join(akar, "rekaman", b.id + ".wav"))),
);
const kelompok = process.env.GABUNG
  ? Object.values(Object.groupBy(antrean, (b) => b.tokoh))
  : antrean.map((b) => [b]);
for (const k of kelompok) {
  // Baris dipisah paragraf supaya jeda antarbaris lebih panjang daripada jeda di dalam baris.
  const lama = (b) =>
    pcm({
      data: fs.readFileSync(path.join(akar, "rekaman", b.id + ".wav")),
    });
  const d = process.env.ULANG
    ? { sr: lama(k[0]).sr, isi: Buffer.concat(k.map((b) => lama(b).isi)) }
    : pcm(
        await minta({
          ...k[0],
          // Baris pertama sudah diberi tanda oleh minta(); baris berikutnya diberi tandanya sendiri.
          teks: k
            .map((b, i) =>
              i && b.tanda && MODEL.includes("3.8")
                ? `[${b.tanda}] ${b.teks}`
                : b.teks,
            )
            .join("\n\n\n"),
        }),
      );
  potong(
    d.isi,
    d.sr,
    k.map((b) => b.teks),
  ).forEach((isi, i) => {
    simpan(k[i].id, d.sr, isi);
    console.log(k[i].id, k[i].tokoh, (isi.length / 1024).toFixed(0) + " KB");
  });
}
