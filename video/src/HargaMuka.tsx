import { buatHargaMuka, WAKTU_HARGA as W } from "./desa/harga-muka";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { EP22 } from "./waktu";

const EFEK: Efek[] = [
  ["wus", 0.05, 0.4],
  ["pop", W.lima, 0.6],
  ["dung", W.lima + 0.1, 0.6],
  ["ting", W.senyum + 0.3, 0.5],
  ["ting", W.dua, 0.6],
  ["dung", W.seram + 0.3, 0.8],
  ["pop", W.naik, 0.5],
  ["wus", W.kades, 0.5],
  ["dung", W.kades + 0.35, 0.8],
  ["pop", W.sepuluh, 0.6],
  ["wus", W.ramai, 0.5],
  ["srek", W.nota, 0.5],
  ["dung", W.nota + 0.25, 0.5],
  ["ting", W.gratis, 0.8],
  ["badumtss", W.akhir + 0.2, 0.9],
];

export const HargaMuka: React.FC = () => (
  <Episode
    bangun={buatHargaMuka}
    waktu={EP22}
    judul={
      <>
        <span style={{ color: WARNA.teks }}>CEMBERUT</span>
        <br />
        <span style={{ color: WARNA.salah }}>= LEBIH MAHAL</span>
      </>
    }
    ukuranJudul={UKURAN.fakta}
    efek={EFEK}
    musik="musik-ep22"
  />
);
