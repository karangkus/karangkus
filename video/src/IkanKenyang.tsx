import { Sequence, useVideoConfig } from "remotion";
import { buatIkanKenyang, WAKTU_KENYANG as W } from "./desa/ikan-kenyang";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { Label } from "./Teks";
import { EP7 } from "./waktu";

const { T, Selesai } = EP7;

const EFEK: Efek[] = [
  ["wus", 0.1, 0.6],
  ["dung", T("e7u1"), 0.6],
  ["pop", W.kasihan, 0.4],
  ["gulung", W.tuang + 0.3, 0.9],
  ["byur", W.tuang + 0.6, 0.6],
  ["ting", T("e7p1"), 0.4],
  ["dung", W.megap, 0.8],
  ["pop", W.busuk, 0.5],
  ["ting", W.cukup, 0.5],
  ["ting", T("e7p2"), 0.4],
  ["byur", W.geleng, 0.6],
  ["srek", W.geleng + 0.4, 0.5],
  ["badumtss", Selesai("e7u5") + 0.2, 0.9],
];

export const IkanKenyang: React.FC = () => {
  const { fps } = useVideoConfig();
  const antara = (a: number, b: number) => ({
    from: Math.round(a * fps),
    durationInFrames: Math.round((b - a) * fps),
  });
  return (
    <Episode
      bangun={buatIkanKenyang}
      waktu={EP7}
      judul={
        <>
          <span style={{ color: WARNA.teks }}>KASIH MAKAN</span>
          <br />
          <span style={{ color: WARNA.salah }}>= SALAH?</span>
        </>
      }
      ukuranJudul={UKURAN.judul}
      efek={EFEK}
      musik="musik-ep7"
      hening={[W.geleng, W.sindir]}
    >
      <Sequence name="Label busuk" {...antara(W.busuk, W.celaka)}>
        <Label atas="SISA PAKAN BUSUK" besar="OKSIGEN TURUN" />
      </Sequence>
      <Sequence name="Label cukup" {...antara(W.cukup, Selesai("e7u4") + 0.2)}>
        <Label atas="KASIH MAKAN" besar="SECUKUPNYA" />
      </Sequence>
    </Episode>
  );
};
