import naskahKopi from "./naskah.json";
import naskahEp1 from "./naskah-ep1.json";
import naskahEp20 from "./naskah-ep20.json";
import naskahEp8 from "./naskah-ep8.json";
import naskahEp9 from "./naskah-ep9.json";
import naskahEp6 from "./naskah-ep6.json";
import naskahEp7 from "./naskah-ep7.json";
import naskahEp12 from "./naskah-ep12.json";
import naskahEp13 from "./naskah-ep13.json";
import naskahEp25 from "./naskah-ep25.json";
import naskahEp26 from "./naskah-ep26.json";
import naskahTani1 from "./naskah-tani1.json";
import suaraKopi from "./suara.json";
import suaraEp1 from "./suara-ep1.json";
import suaraEp20 from "./suara-ep20.json";
import suaraEp8 from "./suara-ep8.json";
import suaraEp9 from "./suara-ep9.json";
import suaraEp6 from "./suara-ep6.json";
import suaraEp7 from "./suara-ep7.json";
import suaraEp12 from "./suara-ep12.json";
import suaraEp13 from "./suara-ep13.json";
import suaraEp25 from "./suara-ep25.json";
import suaraEp26 from "./suara-ep26.json";
import suaraTani1 from "./suara-tani1.json";

export const FPS = 30;

type Mentah = {
  id: string;
  jeda: number;
  tokoh?: string;
  /** pengganti nama di label subtitel, misalnya saat pembicaranya masih rahasia */
  nama?: string;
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

type Suara = Record<
  string,
  { durasi: number; frasa: number[]; mulut: number[] }
>;
type Naskah = {
  adegan: Mentah[];
  akhir: number;
  suara: Record<string, { nama: string }>;
};

/** Menyusun garis waktu satu episode dari naskah dan data suaranya. */
const buatWaktu = (naskah: Naskah, s: Suara) => {
  const nama = naskah.suara;

  let t = 0;
  const POTONGAN: Potongan[] = naskah.adegan.map((a) => {
    const mulai = t + a.jeda;
    const durasi = a.durasi ?? s[a.id].durasi;
    t = mulai + durasi;
    return {
      id: a.id,
      tokoh: a.tokoh,
      nama: a.nama ?? (a.tokoh ? nama[a.tokoh].nama : undefined),
      teks: a.teks,
      kartu: a.kartu,
      mulai,
      durasi,
      frasa: s[a.id]?.frasa ?? [],
      mulut: s[a.id]?.mulut ?? [],
    };
  });
  const TOTAL_DETIK = t + naskah.akhir;

  /** Waktu mulai (detik) sebuah potongan naskah. */
  const T = (id: string) => {
    const p = POTONGAN.find((x) => x.id === id);
    if (!p) throw new Error(`Potongan ${id} tidak ada di naskah.json`);
    return p.mulai;
  };
  const Selesai = (id: string) =>
    T(id) + (POTONGAN.find((x) => x.id === id)?.durasi ?? 0);

  /** Waktu mulai (detik) frasa ke-`i` dalam sebuah dialog. */
  const Frasa = (id: string, i: number) => T(id) + (s[id]?.frasa[i] ?? 0);

  /** Bukaan mulut 0..1 seorang tokoh pada detik `d`. */
  const mulutPada = (tokoh: string, d: number) => {
    const p = POTONGAN.find(
      (x) => x.tokoh === tokoh && d >= x.mulai && d < x.mulai + x.durasi,
    );
    if (!p) return 0;
    const f = (d - p.mulai) * FPS;
    const a = p.mulut[Math.floor(f)] ?? 0;
    const b = p.mulut[Math.floor(f) + 1] ?? 0;
    return (a + b) / 2;
  };
  return { POTONGAN, TOTAL_DETIK, T, Selesai, Frasa, mulutPada };
};

export const { POTONGAN, TOTAL_DETIK, T, Selesai, Frasa, mulutPada } =
  buatWaktu(naskahKopi, suaraKopi);
export const EP1 = buatWaktu(naskahEp1, suaraEp1);
export const TANI1 = buatWaktu(naskahTani1, suaraTani1);
export const EP8 = buatWaktu(naskahEp8, suaraEp8);
export const EP9 = buatWaktu(naskahEp9, suaraEp9);
export const EP20 = buatWaktu(naskahEp20, suaraEp20);
export const EP6 = buatWaktu(naskahEp6, suaraEp6);
export const EP7 = buatWaktu(naskahEp7, suaraEp7);
export const EP12 = buatWaktu(naskahEp12, suaraEp12);
export const EP13 = buatWaktu(naskahEp13, suaraEp13);
export const EP25 = buatWaktu(naskahEp25, suaraEp25);
export const EP26 = buatWaktu(naskahEp26, suaraEp26);
export type Waktu = typeof EP1;
