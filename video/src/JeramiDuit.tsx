import { Sequence, useVideoConfig } from "remotion";
import { buatJeramiDuit, WAKTU_JERAMI as W } from "./desa/jerami-duit";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { Label } from "./Teks";
import { EP17 } from "./waktu";

const { T } = EP17;
const EFEK: Efek[] = [
  ["dung", 0.05, 0.6],
  ["ting", W.duit + 0.4, 0.5],
  ["api", W.bayang, 0.9],
  ["pop", W.tumpuk, 0.5],
  ["pop", W.tumpuk + 0.3, 0.5],
  ["pop", W.tumpuk + 0.6, 0.5],
  ["siram", W.siram, 0.7],
  ["wus", W.tutup, 0.7],
  ["ting", W.tambah + 0.5, 0.5],
  ["ting", T("e17p1"), 0.4],
  ["dung", W.besok + 0.1, 0.8],
  ["dung", W.akhir + 0.1, 0.6],
  ["badumtss", W.habis + 0.25, 0.9],
];

export const JeramiDuit: React.FC = () => {
  const { fps } = useVideoConfig();
  const antara = (a: number, z: number) => ({
    from: Math.round(a * fps),
    durationInFrames: Math.round((z - a) * fps),
  });
  return (
    <Episode
      bangun={buatJeramiDuit}
      waktu={EP17}
      judul={
        <>
          <span style={{ color: WARNA.teks }}>BAKAR JERAMI</span>
          <br />
          <span style={{ color: WARNA.salah }}>= BAKAR DUIT</span>
        </>
      }
      ukuranJudul={UKURAN.fakta}
      efek={EFEK}
      musik="musik-ep17"
    >
      <Sequence name="Label tumpuk" {...antara(W.tumpuk, W.siram)}>
        <Label atas="LANGKAH 1" besar="TUMPUK JERAMI" />
      </Sequence>
      <Sequence name="Label siram" {...antara(W.siram, W.tutup)}>
        <Label atas="LANGKAH 2" besar="SIRAM AIR" />
      </Sequence>
      <Sequence name="Label tutup" {...antara(W.tutup, W.sudah)}>
        <Label atas="LANGKAH 3" besar="TUTUP, TUNGGU" />
      </Sequence>
    </Episode>
  );
};
