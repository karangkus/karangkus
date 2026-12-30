// Membuat suara dialog dengan Gemini TTS -> rekaman/<id>.wav, lalu jalankan `npm run suara`.
// Kunci dibaca dari variabel GEMINI_API_KEY; jangan pernah menulisnya di berkas.
// Bisa juga lewat Network secret environment (header x-goog-api-key); variabelnya lalu tidak perlu.
// Pakai: node skrip/suara-ai.mjs [episode] [id ...]   (tanpa id = semua baris yang belum ada)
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
    if (coba >= 3 || (r.status >= 400 && r.status < 429))
      throw new Error(`${b.id}: ${r.status} ${pesan}`);
    await jeda(coba * 12000);
  }
};

for (const b of N.adegan) {
  const file = path.join(akar, "rekaman", b.id + ".wav");
  if (!b.teks || (pilih.length ? !pilih.includes(b.id) : fs.existsSync(file)))
    continue;
  const { mimeType, data } = await minta(b);
  let isi = Buffer.from(data, "base64");
  if (isi.toString("latin1", 0, 4) !== "RIFF") {
    // PCM 16-bit mono mentah -> bungkus WAV
    const sr = Number(/rate=(\d+)/.exec(mimeType)?.[1] ?? 24000);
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
    isi = Buffer.concat([h, isi]);
  }
  fs.writeFileSync(file, isi);
  console.log(b.id, b.tokoh, mimeType, (isi.length / 1024).toFixed(0) + " KB");
}
