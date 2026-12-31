// Pakai: node skrip/efek.mjs   -> efek tambahan yang tidak bergantung pada naskah, di public/suara/
// Semuanya disintesis di sini, jadi bebas lisensi.
import fs from "node:fs";
import path from "node:path";
const out = path.resolve(import.meta.dirname, "../public/suara");
const SR = 24000;
let s = 11;
const acak = () => ((s = (s * 16807) % 2147483647) / 2147483647) * 2 - 1;
const tulis = (nama, dtk, f) => {
  const n = Math.round(dtk * SR);
  const b = Buffer.alloc(44 + n * 2);
  b.write("RIFF", 0);
  b.writeUInt32LE(36 + n * 2, 4);
  b.write("WAVEfmt ", 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24);
  b.writeUInt32LE(SR * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write("data", 36);
  b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const tepi = Math.min(1, t * 200, (dtk - t) * 60);
    b.writeInt16LE(
      Math.round(Math.max(-1, Math.min(1, f(t, i) * tepi)) * 32767),
      44 + i * 2,
    );
  }
  fs.writeFileSync(path.join(out, nama + ".wav"), b);
};
const sin = (f, t) => Math.sin(2 * Math.PI * f * t);

// Peluit: dua nada bergetar dengan desis tipis
tulis("peluit", 0.75, (t) => {
  if (t > 0.16 && t < 0.24) return 0;
  const g = 1 + 0.35 * sin(38, t);
  return (sin(2850, t) * 0.4 + sin(2990, t) * 0.25 + acak() * 0.06) * g * 0.7;
});

// Mesin motor: ledakan bernada rendah yang putarannya naik turun
const mesin = (rpm) => {
  let fase = 0;
  let lp = 0;
  return (t) => {
    const f = rpm(t);
    fase += f / SR;
    const k = fase % 1;
    lp += (acak() - lp) * 0.35;
    const x = Math.exp(-k * 7) * Math.sin(2 * Math.PI * k * 3);
    return (x * 0.85 + lp * Math.exp(-k * 5) * 0.5) * 0.8;
  };
};
tulis(
  "brum",
  1.3,
  mesin((t) => 38 + 95 * Math.sin(Math.PI * Math.min(1, t / 1.1)) ** 2),
);
tulis(
  "langsam",
  2.4,
  (() => {
    const m = mesin((t) => 34 + 26 * Math.max(0, sin(1.3, t)));
    return (t) => m(t) * 0.8;
  })(),
);
tulis(
  "ngebut",
  1.7,
  (() => {
    const m = mesin((t) => (t < 0.7 ? 60 + 260 * t : 242 - 90 * (t - 0.7)));
    return (t) => m(t) * (t < 0.6 ? 1 : Math.exp(-(t - 0.6) * 2.6));
  })(),
);
// Pintu garasi: gemeretak logam
let lg = 0;
tulis("garasi", 1.6, (t) => {
  lg += (acak() - lg) * 0.25;
  const k = t % 0.09;
  return (lg * 0.5 + sin(310, t) * 0.2) * Math.exp(-k * 32) * 1.1;
});
// Klik sakelar
tulis(
  "klik",
  0.09,
  (t) => (acak() * 0.5 + sin(1900, t) * 0.5) * Math.exp(-t * 90),
);

// Dangdut: kendang (tak-dung), bas, dan suling sederhana, 138 ketuk per menit
const KET = 60 / 138;
const dtk = KET * 32;
const pukul = (t, daftar, f) =>
  daftar.reduce((a, k) => {
    const u = (t % (KET * 4)) - k * KET;
    return u < 0 ? a : a + f(u);
  }, 0);
const mel = [
  9, 9, 12, 9, 7, 5, 7, -1, 5, 7, 9, 7, 5, 4, 2, -1, 9, 9, 12, 14, 12, 9, 7, -1,
  5, 7, 9, 7, 5, 4, 2, -1,
];
const bas = [2, 2, 9, 9, 5, 5, 9, 9, 2, 2, 9, 9, 7, 9, 2, 2];
const hz = (n) => 293.7 * 2 ** ((n - 2) / 12);
tulis("dangdut", dtk, (t) => {
  const dung = pukul(
    t,
    [0, 1.5, 2, 3.5],
    (u) =>
      Math.sin(2 * Math.PI * (72 * u + 5 * (1 - Math.exp(-u * 26)))) *
      Math.exp(-u * 9),
  );
  const tak = pukul(
    t,
    [0.5, 1, 2.5, 3, 3.25],
    (u) => (sin(420, u) * 0.6 + sin(655, u) * 0.4) * Math.exp(-u * 34),
  );
  const kecrek = pukul(t, [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5], (u) =>
    Math.exp(-u * 60),
  );
  const i = Math.floor(t / KET);
  const u = t - i * KET;
  const fb = hz(bas[(i >> 1) % 16]) / 4;
  const b = (sin(fb, t) + 0.35 * sin(fb * 2, t)) * Math.exp(-u * 3);
  const n = mel[i % 32];
  const suling =
    n < 0
      ? 0
      : Math.sin(2 * Math.PI * hz(n) * 2 * t + 0.25 * sin(6, t)) *
        Math.min(1, u * 30, (KET - u) * 25);
  return (
    dung * 0.42 + tak * 0.3 + acak() * kecrek * 0.07 + b * 0.24 + suling * 0.13
  );
});
// Bebek: suara sengau bernada turun
const wek = (t, nada = 1) => {
  if (t < 0 || t > 0.26) return 0;
  const f = nada * (560 - 620 * t);
  let x = 0;
  for (let h = 1; h < 9; h++)
    x += (sin(f * h, t) * (h === 2 || h === 3 ? 1.5 : 1)) / h;
  return x * 0.32 * Math.sin((Math.PI * t) / 0.26) ** 0.6;
};
tulis("wek", 0.32, (t) => wek(t));
tulis("wekramai", 0.8, (t) =>
  [0, 0.02, 0.05, 0.08, 0.04, 0.36, 0.4].reduce(
    (a, m, i) => a + wek(t - m, 0.82 + ((i * 0.37) % 1) * 0.5) * 0.42,
    0,
  ),
);
// Ayam berkokok: ku-ku-ru-yuuuk
tulis(
  "kokok",
  1.5,
  (() => {
    let fase = 0;
    return (t) => {
      const [a, z, f0, f1] =
        t < 0.16
          ? [0, 0.16, 620, 760]
          : t < 0.34
            ? [0.18, 0.34, 700, 820]
            : t < 0.56
              ? [0.36, 0.56, 820, 1080]
              : [0.58, 1.45, 1120, 640];
      const k = (t - a) / (z - a);
      if (k < 0 || k > 1) return 0;
      fase += (f0 + (f1 - f0) * k * k + 14 * sin(31, t)) / SR;
      let x = 0;
      for (let h = 1; h < 7; h++) x += Math.sin(2 * Math.PI * fase * h) / h;
      return x * 0.36 * Math.sin(Math.PI * k) ** 0.45;
    };
  })(),
);
// Dengkur: getar rendah saat menarik napas, desis saat melepas
let ld = 0;
tulis("dengkur", 1.7, (t) => {
  ld += (acak() - ld) * 0.12;
  if (t < 0.8)
    return (
      (ld * 1.6 + sin(74, t) * 0.4) *
      (0.45 + 0.55 * Math.max(0, sin(27, t))) *
      Math.sin((Math.PI * t) / 0.8)
    );
  return ld * 0.5 * Math.sin((Math.PI * (t - 0.8)) / 0.9);
});
// Tangis ikan: cicit bergetar yang turun naik
tulis("tangis", 1.9, (t) =>
  [0, 0.13, 0.3].reduce((a, m, i) => {
    const u = (t - m) % 0.62;
    if (t < m || u > 0.5) return a;
    const f = (680 + i * 150) * (1 - 0.35 * u) + 26 * sin(9, t);
    return (
      a + Math.sin(2 * Math.PI * f * u) * 0.2 * Math.sin((Math.PI * u) / 0.5)
    );
  }, 0),
);
// Api: gemeretak
let la = 0;
tulis("api", 1.8, (t, i) => {
  la += (acak() - la) * 0.2;
  const letup = ((i * 16807) % 9973) / 9973 > 0.9988 ? 1 : 0;
  return la * 0.5 * (0.7 + 0.3 * sin(5, t)) + letup * acak() * 0.8;
});
// Siraman air
let ls = 0;
tulis("siram", 1.1, (t) => {
  ls += (acak() - ls) * 0.55;
  return ls * 0.42 * Math.sin((Math.PI * t) / 1.1) * (0.8 + 0.2 * sin(13, t));
});
// Tebasan golok lalu batang rebah
let lt = 0;
tulis("tebas", 1.3, (t) => {
  lt += (acak() - lt) * 0.18;
  const pukul = t < 0.2 ? (acak() * 0.5 + sin(150, t)) * Math.exp(-t * 28) : 0;
  const u = t - 0.55;
  return (
    pukul * 0.9 +
    lt * 0.8 * Math.max(0, Math.sin(Math.PI * Math.min(1, t / 0.9))) * 0.6 +
    (u > 0 ? (sin(62, u) * 0.8 + lt) * Math.exp(-u * 8) * 0.8 : 0)
  );
});
console.log("efek tambahan selesai");
