import { buatBonekaSawah, WAKTU_BONEKA as W } from "./desa/boneka-sawah";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { EP9 } from "./waktu";

const { T, Selesai } = EP9;

const EFEK: Efek[] = [
  ["wus", 0.05, 0.5],
  ["pop", W.asepTanya, 0.4],
  ["jangkrik", Selesai("e9a2") + 0.05, 0.6],
  ["dung", Selesai("e9u1") + 0.05, 0.9],
  ["wus", W.kabur, 0.9],
  ["ting", T("e9p1"), 0.4],
  ["srek", W.bukaGoni, 0.8],
  ["pop", W.bukaGoni + 0.25, 0.8],
  ["plok", W.galak, 0.5],
  ["wus", W.semua, 0.6],
  ["gulung", W.gemetar, 0.6],
  ["badumtss", W.gemetar + 0.75, 0.9],
];

export const BonekaSawah: React.FC = () => (
  <Episode
    bangun={buatBonekaSawah}
    waktu={EP9}
    judul={
      <>
        <span style={{ color: WARNA.sorot }}>WAJIB DISAPA</span>
        <br />
        <span style={{ color: WARNA.teks }}>TIAP PAGI!</span>
      </>
    }
    ukuranJudul={UKURAN.judul}
    efek={EFEK}
    musik="musik-ep9"
    hening={[W.jawab, W.teriak]}
  />
);
