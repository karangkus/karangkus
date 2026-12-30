// Membuat suara dialog dengan Gemini TTS -> rekaman/<id>.wav, lalu jalankan `npm run suara`.
// Kunci dibaca dari variabel GEMINI_API_KEY; jangan pernah menulisnya di berkas.
// Bisa juga lewat Network secret environment (header x-goog-api-key); variabelnya lalu tidak perlu.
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
/** Memotong rekaman menjadi `n` bagian di tengah jeda-jeda terpanjangnya. */
const potong = (isi, sr, n) => {
  const w = Math.round(sr * 0.02);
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
  const jedaan = [];
  let mulai = -1;
  keras.forEach((v, k) => {
    if (v > batas) {
      if (mulai >= 0 && jedaan.awal) jedaan.push([mulai, k]);
      jedaan.awal = true;
      mulai = -1;
    } else if (mulai < 0) mulai = k;
  });
  const titik = jedaan
    .sort((a, b) => b[1] - b[0] - (a[1] - a[0]))
    .slice(0, n - 1)
    .map(([a, z]) => Math.round((a + z) / 2) * w * 2)
    .sort((a, b) => a - b);
  if (titik.length < n - 1) throw new Error("jeda antarbaris tidak ditemukan");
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
  const d = pcm(
    await minta({ ...k[0], teks: k.map((b) => b.teks).join("\n\n\n") }),
  );
  potong(d.isi, d.sr, k.length).forEach((isi, i) => {
    simpan(k[i].id, d.sr, isi);
    console.log(k[i].id, k[i].tokoh, (isi.length / 1024).toFixed(0) + " KB");
  });
}
