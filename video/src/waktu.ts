import naskah from "./naskah.json";
import suara from "./suara.json";

export const FPS = 30;

type Mentah = {
  id: string;
  jeda: number;
  tokoh?: string;
  teks?: string;
  kartu?: string;
  durasi?: number;
};
export type Potongan = {
  id: string;
  tokoh?: string;
  nama?: string;
  teks?: string;
  kartu?: string;
  /** detik */
  mulai: number;
  durasi: number;
  /** detik mulai tiap frasa, dihitung dari awal potongan */
  frasa: number[];
  mulut: number[];
};

const s = suara as Record<
  string,
  { durasi: number; frasa: number[]; mulut: number[] }
>;
const nama = naskah.suara as Record<string, { nama: string }>;

let t = 0;
export const POTONGAN: Potongan[] = (naskah.adegan as Mentah[]).map((a) => {
  const mulai = t + a.jeda;
  const durasi = a.durasi ?? s[a.id].durasi;
  t = mulai + durasi;
  return {
    id: a.id,
    tokoh: a.tokoh,
    nama: a.tokoh ? nama[a.tokoh].nama : undefined,
    teks: a.teks,
    kartu: a.kartu,
    mulai,
    durasi,
    frasa: s[a.id]?.frasa ?? [],
    mulut: s[a.id]?.mulut ?? [],
  };
});
export const TOTAL_DETIK = t + naskah.akhir;

/** Waktu mulai (detik) sebuah potongan naskah. */
export const T = (id: string) => {
  const p = POTONGAN.find((x) => x.id === id);
  if (!p) throw new Error(`Potongan ${id} tidak ada di naskah.json`);
  return p.mulai;
};
export const Selesai = (id: string) =>
  T(id) + (POTONGAN.find((x) => x.id === id)?.durasi ?? 0);

/** Waktu mulai (detik) frasa ke-`i` dalam sebuah dialog. */
export const Frasa = (id: string, i: number) => T(id) + (s[id]?.frasa[i] ?? 0);

/** Bukaan mulut 0..1 seorang tokoh pada detik `d`. */
export const mulutPada = (tokoh: string, d: number) => {
  const p = POTONGAN.find(
    (x) => x.tokoh === tokoh && d >= x.mulai && d < x.mulai + x.durasi,
  );
  if (!p) return 0;
  const f = (d - p.mulai) * FPS;
  const a = p.mulut[Math.floor(f)] ?? 0;
  const b = p.mulut[Math.floor(f) + 1] ?? 0;
  return (a + b) / 2;
};
