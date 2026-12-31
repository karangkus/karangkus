import { buatKolamCurhat, WAKTU_CURHAT as W } from "./desa/kolam-curhat";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { EP4 } from "./waktu";

const EFEK: Efek[] = [
  ["wus", 0.05, 0.4],
  ["dung", W.stop, 0.7],
  ["plok", W.satu + 0.1, 0.5],
  ["ting", W.satu + 0.6, 0.35],
  ["tangis", W.nangis + 0.1, 0.8],
  ["tangis", W.naik + 0.1, 0.35],
  ["tangis", W.gerak + 0.2, 0.45],
  ["byur", W.byur, 1],
  ["wus", W.byur + 0.3, 0.9],
  ["byur", W.byur + 0.55, 0.7],
  ["dung", W.dalam + 0.2, 0.5],
  ["tangis", W.akhir + 0.25, 0.8],
  ["badumtss", W.akhir + 0.7, 0.8],
];

export const KolamCurhat: React.FC = () => (
  <Episode
    bangun={buatKolamCurhat}
    waktu={EP4}
    judul={
      <>
        <span style={{ color: WARNA.salah }}>JANGAN CURHAT</span>
        <br />
        <span style={{ color: WARNA.teks }}>DI SINI!</span>
      </>
    }
    ukuranJudul={UKURAN.fakta}
    efek={EFEK}
    musik="musik-ep4"
    hening={[W.byur, W.atap + 0.3]}
  />
);
