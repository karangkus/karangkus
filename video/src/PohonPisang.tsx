import { Sequence, useVideoConfig } from "remotion";
import { buatPohonPisangAdegan, WAKTU_PISANG as W } from "./desa/pohon-pisang";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { Label } from "./Teks";
import { EP29 } from "./waktu";

const { T } = EP29;
const EFEK: Efek[] = [
  ["wus", 0.05, 0.5],
  ["dung", W.tega, 0.5],
  ["pop", W.sekali + 0.2, 0.4],
  ["ting", W.tunas + 0.5, 0.7],
  ["tebas", W.tebang + 0.32, 0.8],
  ["ting", W.tebang + 1.4, 0.6],
  ["ting", T("e29p1"), 0.4],
  ["ting", W.bulan + 0.7, 0.5],
  ["wus", W.goreng, 0.5],
  ["pop", W.bimbang + 0.42, 0.4],
  ["badumtss", W.akhir + 0.25, 0.8],
];

export const PohonPisang: React.FC = () => {
  const { fps } = useVideoConfig();
  const antara = (a: number, z: number) => ({
    from: Math.round(a * fps),
    durationInFrames: Math.round((z - a) * fps),
  });
  return (
    <Episode
      bangun={buatPohonPisangAdegan}
      waktu={EP29}
      judul={
        <>
          <span style={{ color: WARNA.teks }}>SUDAH BERBUAH,</span>
          <br />
          <span style={{ color: WARNA.salah }}>DITEBANG?!</span>
        </>
      }
      ukuranJudul={UKURAN.fakta}
      efek={EFEK}
      musik="musik-ep29"
    >
      <Sequence name="Label sekali" {...antara(W.sekali + 0.2, W.kaki)}>
        <Label atas="1 BATANG PISANG" besar="BERBUAH 1 KALI" />
      </Sequence>
      <Sequence name="Label anak" {...antara(W.tempat + 0.2, W.pamit)}>
        <Label atas="INDUK DITEBANG" besar="ANAK TUMBUH" />
      </Sequence>
    </Episode>
  );
};
