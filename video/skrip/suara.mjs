// Menyiapkan semua suara. Untuk tiap baris dialog di src/naskah.json:
//   ada rekaman/<id>.(wav|mp3|m4a|ogg) -> dipakai; kalau tidak, dibuatkan suara sementara (espeak-ng).
// Efek dan musik disintesis di sini, jadi bebas lisensi. Hasil: public/suara/*.wav + src/suara.json
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
const akar = path.resolve(import.meta.dirname, "..");
const N = JSON.parse(
  fs.readFileSync(path.join(akar, "src/naskah.json"), "utf8"),
);
const out = path.join(akar, "public/suara");
fs.mkdirSync(out, { recursive: true });
const SR = 24000,
  FPS = 30;

const tulis = (nama, x) => {
  const b = Buffer.alloc(44 + x.length * 2);
  b.write("RIFF", 0);
  b.writeUInt32LE(36 + x.length * 2, 4);
  b.write("WAVEfmt ", 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24);
  b.writeUInt32LE(SR * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write("data", 36);
  b.writeUInt32LE(x.length * 2, 40);
  x.forEach((v, i) =>
    b.writeInt16LE(
      Math.round(Math.max(-1, Math.min(1, v)) * 32767),
      44 + i * 2,
    ),
  );
  fs.writeFileSync(path.join(out, nama + ".wav"), b);
};
// ffmpeg bawaan Remotion: tidak perlu memasang apa pun
const baca = (file) => {
  const tmp = path.join(out, "_tmp.wav");
  execFileSync(
    "npx",
    [
      "remotion",
      "ffmpeg",
      "-y",
      "-loglevel",
      "error",
      "-i",
      file,
      "-ac",
      "1",
      "-ar",
      String(SR),
      "-c:a",
      "pcm_s16le",
      tmp,
    ],
    { cwd: akar },
  );
  const b = fs.readFileSync(tmp);
  fs.rmSync(tmp);
  const d = b.indexOf("data") + 8;
  return Float32Array.from(
    { length: (b.length - d) >> 1 },
    (_, i) => b.readInt16LE(d + i * 2) / 32768,
  );
};
// buang hening di awal/akhir lalu samakan kerasnya
const rapikan = (x) => {
  const p = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1,
    th = p * 0.03;
  let a = 0,
    z = x.length - 1;
  while (a < z && Math.abs(x[a]) < th) a++;
  while (z > a && Math.abs(x[z]) < th) z--;
  return x.slice(Math.max(0, a - 400), z + 1200).map((v) => (v / p) * 0.85);
};

const hasil = {};
for (const b of N.adegan) {
  if (!b.teks) continue;
  const rek = ["wav", "mp3", "m4a", "ogg"]
    .map((e) => path.join(akar, "rekaman", b.id + "." + e))
    .find((f) => fs.existsSync(f));
  let sumber = rek;
  if (!rek) {
    sumber = path.join(out, "_tts.wav");
    execFileSync("espeak-ng", [
      ...N.suara[b.tokoh].espeak,
      "-w",
      sumber,
      b.teks,
    ]);
  }
  const x = rapikan(baca(sumber));
  if (!rek) fs.rmSync(sumber);
  tulis(b.id, x);
  const per = SR / FPS,
    n = Math.ceil(x.length / per);
  const env = Array.from({ length: n }, (_, f) => {
    let s = 0;
    for (
      let i = Math.floor(f * per);
      i < Math.min(x.length, (f + 1) * per);
      i++
    )
      s += x[i] * x[i];
    return Math.sqrt(s / per);
  });
  const mx = Math.max(...env);
  hasil[b.id] = {
    durasi: +(x.length / SR).toFixed(3),
    mulut: env.map((v) => +Math.min(1, (v / mx) * 1.25).toFixed(2)),
  };
  console.log(
    b.id,
    rek ? "rekaman" : "suara sementara",
    hasil[b.id].durasi + " dtk",
  );
}
fs.writeFileSync(path.join(akar, "src/suara.json"), JSON.stringify(hasil));

// ---- efek ----
let s = 7;
const acak = () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1;
const buat = (dtk, f) =>
  Float32Array.from({ length: Math.round(dtk * SR) }, (_, i) => f(i / SR, i));
const S = (f, t) => Math.sin(2 * Math.PI * f * t);
let lp = 0;
tulis(
  "wus",
  buat(0.45, (t) => {
    const k = Math.sin((Math.PI * t) / 0.45);
    lp += (acak() - lp) * (0.08 + 0.4 * k);
    return lp * k * k * 0.9;
  }),
);
tulis(
  "pop",
  buat(
    0.16,
    (t) =>
      Math.sin(2 * Math.PI * (380 * t + 1800 * t * t)) *
      Math.exp(-t * 22) *
      0.8,
  ),
);
tulis(
  "ting",
  buat(
    1.1,
    (t) =>
      (S(1568, t) + 0.5 * S(3136, t) + 0.25 * S(4704, t)) *
      Math.exp(-t * 5) *
      0.4,
  ),
);
tulis(
  "jangkrik",
  buat(1.5, (t) => {
    const c = t % 0.62;
    return c < 0.34
      ? S(4300, t) *
          Math.max(0, S(28, t)) *
          0.35 *
          Math.sin((Math.PI * c) / 0.34)
      : 0;
  }),
);
const drum = (t, t0, f) =>
  t < t0
    ? 0
    : Math.sin(2 * Math.PI * (f * (t - t0) + 9 * Math.exp(-(t - t0) * 9))) *
      Math.exp(-(t - t0) * 13);
tulis(
  "badumtss",
  buat(
    1.5,
    (t) =>
      (drum(t, 0, 130) + drum(t, 0.17, 95)) * 0.6 +
      (t > 0.42 ? acak() * Math.exp(-(t - 0.42) * 5) * 0.32 : 0),
  ),
);

// ---- musik: petikan ala kacapi, tangga nada degung (da mi na ti la) ----
const total =
  N.adegan.reduce(
    (a, b) => a + b.jeda + (b.durasi ?? hasil[b.id].durasi),
    N.akhir,
  ) + 0.5;
const m = new Float32Array(Math.ceil(total * SR));
const nada = [261.6, 329.6, 349.2, 392, 493.9, 523.3, 659.3, 698.5];
const petik = (f, t0, v) => {
  const n = Math.round(SR / f),
    buf = Float32Array.from({ length: n }, () => acak());
  for (
    let i = 0, a = Math.round(t0 * SR);
    i < SR * 1.2 && a + i < m.length;
    i++
  ) {
    const j = i % n,
      y = buf[j];
    buf[j] = (y + buf[(j + 1) % n]) * 0.498;
    m[a + i] += y * v;
  }
};
const mel = [
    5, 4, 3, -1, 3, 4, 5, -1, 7, 6, 5, 4, 3, -1, 2, 3, 1, 2, 3, -1, 4, 3, 2, 1,
    0, -1, 3, 4, 5, 4, 3, -1,
  ],
  bas = [0, 3, 2, 0, 0, 1, 0, 3];
const ket = 0.27;
for (let i = 0; i * ket < total; i++) {
  if (mel[i % 32] >= 0) petik(nada[mel[i % 32]], i * ket, 0.3);
  if (i % 4 === 0) petik(nada[bas[(i / 4) % 8]] / 2, i * ket, 0.38);
  if (i % 4 === 2) petik(nada[(bas[((i - 2) / 4) % 8] + 2) % 8], i * ket, 0.14);
}
const pk = m.reduce((a, v) => Math.max(a, Math.abs(v)), 0);
tulis(
  "musik",
  m.map((v, i) => (v / pk) * 0.8 * Math.min(1, (m.length - i) / SR)),
);
console.log("total", total.toFixed(1), "dtk");
