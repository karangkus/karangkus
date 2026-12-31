/**
 * Aturan tampilan teks untuk semua episode. Komponen tidak menulis angka jarak
 * atau kode warna sendiri; ambil dari sini supaya seluruh kanal seragam.
 */

/** Tangga jarak (px pada 1080×1920): semua kelipatan 8. */
export const JARAK = { xs: 8, s: 16, m: 24, l: 40, xl: 64, xxl: 96 } as const;

/** Area aman Shorts: di luar ini teks bisa tertutup tombol dan judul YouTube. */
export const ZONA = { atas: 192, samping: 72, subtitel: 1288 } as const;

/** Tangga ukuran huruf: makin penting makin besar. */
export const UKURAN = {
  keterangan: 40,
  subtitel: 88,
  fakta: 120,
  judul: 128,
} as const;

/** Warna berdasarkan arti, bukan berdasarkan rupa. */
export const WARNA = {
  tinta: "#1c120c",
  kertas: "#fff6df",
  teks: "#ffffff",
  /** kata yang sedang diucapkan atau perlu ditekankan */
  sorot: "#ffd52e",
  /** cara yang benar, fakta */
  benar: "#2f8f2f",
  /** larangan, kesalahan */
  salah: "#ff6348",
} as const;

/** Tiap tokoh punya warna tetap yang sama dengan bajunya. */
export const WARNA_TOKOH: Record<string, string> = {
  ASEP: "#ffa53d",
  "MANG UJANG": "#8fd05a",
  "BU SITI": "#ff9dbd",
  "PAK KADES": "#e0ad74",
  AKI: "#cfd6de",
  MALING: "#b9a6e8",
};
