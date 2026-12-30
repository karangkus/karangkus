import { buatKursiTerlarang, WAKTU_KURSI as W } from "./desa/kursi-terlarang";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { EP6 } from "./waktu";

const { T, Selesai } = EP6;

const EFEK: Efek[] = [
  ["wus", 0.3, 0.6],
  ["dung", T("e6u1"), 0.6],
  ["dung", W.seram, 0.5],
  ["jangkrik", W.lihat, 0.4],
  ["dung", W.kades, 1],
  ["ting", W.jadi, 0.5],
  ["pop", W.bujuk, 0.4],
  ["wus", W.kejar, 0.9],
  ["wus", W.kejar + 1.05, 0.7],
  ["gulung", W.sodor, 0.4],
  ["plok", W.duduk + 0.1, 0.8],
  ["dung", W.duduk + 0.5, 0.9],
  ["ting", W.selamat + 0.55, 0.6],
  ["badumtss", Selesai("e6k3") + 0.2, 0.9],
];

export const KursiTerlarang: React.FC = () => (
  <Episode
    bangun={buatKursiTerlarang}
    waktu={EP6}
    judul={
      <>
        <span style={{ color: WARNA.salah }}>JANGAN</span>
        <br />
        <span style={{ color: WARNA.teks }}>DUDUK DI SINI!</span>
      </>
    }
    ukuranJudul={UKURAN.judul}
    efek={EFEK}
    musik="musik-ep6"
    hening={[W.lihat, T("e6u3")]}
  />
);
