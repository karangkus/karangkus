import { buatRondaBantal, WAKTU_RONDA as W } from "./desa/ronda-bantal";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { EP27 } from "./waktu";

const { T } = EP27;
const EFEK: Efek[] = [
  ["wus", 0.05, 0.4],
  ["jangkrik", 0.3, 0.4],
  ["pop", W.lebih, 0.5],
  ["dung", W.nanti + 0.1, 0.6],
  ["ting", T("e27p1"), 0.4],
  ["dengkur", W.malam + 0.1, 0.8],
  ["jangkrik", W.malam + 0.4, 0.5],
  ["dengkur", W.maling + 0.9, 0.45],
  ["ting", W.lihat, 0.7],
  ["pop", W.tidur + 0.05, 0.5],
  ["dengkur", W.tidur + 0.1, 0.8],
  ["ting", T("e27p2"), 0.4],
  ["kokok", T("e27kokok"), 0.8],
  ["dung", W.bangun, 0.8],
  ["badumtss", W.akhir + 0.25, 0.9],
];

export const RondaBantal: React.FC = () => (
  <Episode
    bangun={buatRondaBantal}
    waktu={EP27}
    judul={
      <>
        <span style={{ color: WARNA.teks }}>RONDA KOK</span>
        <br />
        <span style={{ color: WARNA.sorot }}>BAWA BANTAL?</span>
      </>
    }
    ukuranJudul={UKURAN.fakta}
    efek={EFEK}
    musik="musik-ep27"
    hening={[W.malam - 0.4, W.bangun]}
  />
);
