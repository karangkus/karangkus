import { Sequence, useVideoConfig } from "remotion";
import { buatIkanBerkumis, WAKTU_IKAN as W } from "./desa/ikan-berkumis";
import { Episode, type Efek } from "./Episode";
import { JARAK, UKURAN, WARNA } from "./gaya";
import { Label } from "./Teks";
import { EP8 } from "./waktu";

const { T, Selesai, Frasa } = EP8;

const EFEK: Efek[] = [
  ["wus", 0.05, 0.5],
  ["ting", 1.35, 0.4],
  ["pop", W.datang, 0.4],
  ["dung", W.kaget + 0.05, 0.6],
  ["byur", W.ikan + 0.05, 0.6],
  ["ting", W.ikan + 0.55, 0.5],
  ["ting", Frasa("e8u3", 1), 0.5],
  ["pop", Frasa("e8u3", 3), 0.8],
  ["wus", T("e8k1"), 0.8],
  ["jangkrik", W.malam + 0.2, 0.6],
  ["byur", W.naik, 0.7],
  ["pop", W.sentuh, 0.8],
  ["pop", W.sentuh + 0.62, 0.6],
  ["srek", W.jijik, 0.6],
  ["plok", W.ludah, 0.9],
  ["byur", W.turun + 0.2, 0.9],
  ["badumtss", Selesai("e8u4") + 0.15, 0.9],
];

export const IkanBerkumis: React.FC = () => {
  const { fps } = useVideoConfig();
  const antara = (a: number, b: number) => ({
    from: Math.round(a * fps),
    durationInFrames: Math.round((b - a) * fps),
  });
  return (
    <Episode
      bangun={buatIkanBerkumis}
      waktu={EP8}
      judul={
        <>
          <span style={{ color: WARNA.teks, fontSize: UKURAN.fakta - JARAK.m }}>
            MANCING SIANG
          </span>
          <br />
          <span style={{ color: WARNA.salah }}>DILARANG!</span>
        </>
      }
      ukuranJudul={UKURAN.judul}
      efek={EFEK}
      musik="musik-ep8"
      hening={[W.sentuh, W.turun + 0.6]}
    >
      <Sequence name="Label kumis" {...antara(W.ikan + 0.5, Frasa("e8u3", 1))}>
        <Label atas="KUMISNYA" besar="BISA MERASA" />
      </Sequence>
      <Sequence
        name="Label kulit"
        {...antara(Frasa("e8u3", 1), Frasa("e8u3", 3))}
      >
        <Label atas="KULITNYA" besar="JUGA BISA" />
      </Sequence>
    </Episode>
  );
};
