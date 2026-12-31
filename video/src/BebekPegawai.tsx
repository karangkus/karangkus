import { Sequence, useVideoConfig } from "remotion";
import { buatBebekPegawai, WAKTU_BEBEK as W } from "./desa/bebek-pegawai";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { Label } from "./Teks";
import { EP14 } from "./waktu";

const { T } = EP14;
const EFEK: Efek[] = [
  ["wus", 0.05, 0.4],
  ["pop", W.hadir, 0.4],
  ["wekramai", W.wek + 0.02, 1],
  ["pop", W.makan, 0.4],
  ["wek", W.makan + 1, 0.3],
  ["ting", W.pupuk, 0.4],
  ["wek", W.kerja + 0.4, 0.45],
  ["wek", W.kerja + 1.3, 0.35],
  ["dengkur", W.kerja + 0.7, 0.8],
  ["ting", T("e14p1"), 0.4],
  ["dung", T("e14k4") - 0.3, 0.6],
  ["wus", W.medali + 0.55, 0.6],
  ["ting", W.medali + 1, 0.7],
  ["wekramai", W.medali + 1.05, 0.6],
  ["wek", W.wek2 + 0.05, 1],
  ["badumtss", W.akhir + 0.25, 0.9],
];

export const BebekPegawai: React.FC = () => {
  const { fps } = useVideoConfig();
  const antara = (a: number, z: number) => ({
    from: Math.round(a * fps),
    durationInFrames: Math.round((z - a) * fps),
  });
  return (
    <Episode
      bangun={buatBebekPegawai}
      waktu={EP14}
      judul={
        <>
          <span style={{ color: WARNA.teks }}>GAJINYA?</span>
          <br />
          <span style={{ color: WARNA.sorot }}>KEONG!</span>
        </>
      }
      ukuranJudul={UKURAN.judul}
      efek={EFEK}
      musik="musik-ep14"
      hening={[W.wek, W.protes]}
    >
      <Sequence name="Label makan" {...antara(W.makan, W.pupuk)}>
        <Label atas="BEBEK MAKAN" besar="KEONG + GULMA" />
      </Sequence>
      <Sequence name="Label pupuk" {...antara(W.pupuk, W.mana)}>
        <Label atas="KOTORANNYA" besar="JADI PUPUK" />
      </Sequence>
      <Sequence name="Label lepas" {...antara(W.kerja + 0.3, T("e14p1"))}>
        <Label atas="DILEPAS SAAT" besar="PADI KUAT" />
      </Sequence>
    </Episode>
  );
};
