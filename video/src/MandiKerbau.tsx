import { Sequence, useVideoConfig } from "remotion";
import { buatMandiKerbau, WAKTU_KERBAU as W } from "./desa/mandi-kerbau";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { Label } from "./Teks";
import { EP13 } from "./waktu";

const { T, Selesai, Frasa } = EP13;

const EFEK: Efek[] = [
  ["wus", 0.05, 0.5],
  ["ting", 0.7, 0.4],
  ["dung", W.toleh, 0.9],
  ["lenguh", W.toleh + 0.35, 0.8],
  ["wus", W.lari, 0.9],
  ["pop", Frasa("e13u1", 1), 0.4],
  ["pop", W.lumpur, 0.4],
  ["ting", W.tameng, 0.4],
  ["wus", W.lompat, 0.7],
  ["byur", W.byur, 1],
  ["plok", W.byur + 0.22, 0.9],
  ["ting", T("e13p1"), 0.4],
  ["lenguh", W.spa + 0.2, 0.4],
  ["wus", W.bayar, 0.6],
  ["badumtss", Selesai("e13s2") + 0.2, 0.9],
];

export const MandiKerbau: React.FC = () => {
  const { fps } = useVideoConfig();
  const antara = (a: number, b: number) => ({
    from: Math.round(a * fps),
    durationInFrames: Math.round((b - a) * fps),
  });
  return (
    <Episode
      bangun={buatMandiKerbau}
      waktu={EP13}
      judul={
        <>
          <span style={{ color: WARNA.teks }}>JANGAN</span>
          <br />
          <span style={{ color: WARNA.salah }}>DIMANDIIN!</span>
        </>
      }
      ukuranJudul={UKURAN.judul}
      efek={EFEK}
      musik="musik-ep13"
      hening={[W.toleh, W.lari]}
    >
      <Sequence name="Label keringat" {...antara(Frasa("e13u1", 1), W.lumpur)}>
        <Label atas="KERINGAT KERBAU" besar="SEDIKIT" />
      </Sequence>
      <Sequence name="Label lumpur" {...antara(W.lumpur, W.tameng)}>
        <Label atas="LUMPUR" besar="BIKIN ADEM" />
      </Sequence>
      <Sequence name="Label serangga" {...antara(W.tameng, W.lompat)}>
        <Label atas="LUMPUR JUGA" besar="ANTI SERANGGA" />
      </Sequence>
    </Episode>
  );
};
