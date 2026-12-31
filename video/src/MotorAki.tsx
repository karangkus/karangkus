import { buatMotorAki, WAKTU_AKI as W } from "./desa/motor-aki";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { EP25 } from "./waktu";

const { T, Selesai } = EP25;

const EFEK: Efek[] = [
  ["wus", 0.05, 0.5],
  ["pop", W.bisik, 0.4],
  ["klik", W.brum - 0.08, 0.9],
  ["brum", W.brum, 0.9],
  ["garasi", W.pintu + 0.25, 0.8],
  ["langsam", W.lampu - 0.2, 0.55],
  ["dung", W.lampu, 0.9],
  ["ting", W.juara + 0.2, 0.5],
  ["brum", W.tantang - 0.1, 0.6],
  ["brum", W.ikut + 0.2, 0.4],
  ["ngebut", W.wus + 0.2, 1],
  ["langsam", W.wus + 0.9, 0.7],
  ["wus", W.tiba + 0.2, 0.9],
  ["srek", W.tiba + 0.5, 0.8],
  ["gulung", W.peci, 0.3],
  ["pop", W.mendarat, 0.7],
  ["langsam", W.sampai, 0.45],
  ["ting", T("e25p1"), 0.4],
  ["badumtss", Selesai("e25g2") + 0.25, 0.9],
];

export const MotorAki: React.FC = () => (
  <Episode
    bangun={buatMotorAki}
    waktu={EP25}
    judul={
      <>
        <span style={{ color: WARNA.salah }}>MATIKAN MESIN!</span>
        <br />
        <span style={{ color: WARNA.teks }}>ADA AKI!</span>
      </>
    }
    ukuranJudul={UKURAN.fakta}
    efek={EFEK}
    musik="musik-ep25"
    hening={[W.brum, W.kerja]}
  />
);
