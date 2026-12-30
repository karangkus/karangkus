import { Sequence, useVideoConfig } from "remotion";
import { buatKolam, WAKTU_KOLAM as W } from "./desa/kolam";
import { Episode, type Efek } from "./Episode";
import { Keterangan } from "./Teks";
import { EP1 } from "./waktu";

const { T, Selesai } = EP1;

const EFEK: Efek[] = [
  ["byur", W.strike - 0.1, 0.45],
  ["gulung", W.strike + 0.15, 0.6],
  ["wus", T("e1s1") - 0.35, 0.6],
  ["byur", W.lompat, 1],
  ["wus", W.lompat + 0.1, 0.8],
  ["srek", W.beku - 0.05, 0.9],
  ["jangkrik", W.beku + 0.45, 0.7],
  ["wus", T("e1k1") - 0.6, 0.5],
  ["byur", W.jatuh + 0.4, 1],
  ["dung", W.zum, 0.9],
  ["dung", W.zum + 0.42, 0.9],
  ["dung", W.zum + 0.84, 0.9],
  ["dung", W.zum + 1.26, 0.9],
  ["byur", W.akhir + 0.1, 0.5],
  ["pop", W.akhir + 0.15, 0.8],
  ["ting", Selesai("e1k2") + 0.3, 0.5],
  ["badumtss", Selesai("e1k2") + 0.95, 0.9],
];

export const DilarangLele: React.FC = () => {
  const { fps } = useVideoConfig();
  const hening = T("e1k1") - 0.6 - W.beku - 0.05;
  return (
    <Episode
      bangun={buatKolam}
      waktu={EP1}
      judul="ATURAN ANEH #1"
      efek={EFEK}
      musik="musik-ep1"
      hening={[W.beku - 0.05, T("e1a5") - 0.1]}
    >
      <Sequence
        name="Satu desa hening"
        from={Math.round(W.beku * fps)}
        durationInFrames={Math.round(hening * fps)}
      >
        <Keterangan teks="SATU DESA HENING…" durasi={hening} />
      </Sequence>
    </Episode>
  );
};
