import { Sequence, useVideoConfig } from "remotion";
import { buatSensusSungai, WAKTU_SENSUS as W } from "./desa/sensus-sungai";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { Label } from "./Teks";
import { S9 } from "./waktu";

const { T, Frasa } = S9;
const EFEK: Efek[] = [
  ["ting", 0.1, 0.5],
  ["plok", W.angkat + 0.25, 0.5],
  ["pop", W.intip + 0.2, 0.6],
  ["pop", W.intip + 0.45, 0.5],
  ["dung", W.ramai, 0.5],
  ["srek", W.udang + 0.1, 0.5],
  ["ting", W.udang + 0.3, 0.4],
  ["dung", W.nimfa + 0.1, 0.5],
  ["wus", W.sergap + 0.12, 0.6],
  ["wus", W.hap, 0.7],
  ["plok", W.hap + 0.38, 0.9],
  ["wus", W.byur, 0.7],
  ["byur", W.byur + 0.45, 0.8],
  ["pop", W.kacau + 0.1, 0.4],
  ["srek", W.rapi + 0.1, 0.6],
  ["srek", W.rapi + 0.65, 0.6],
  ["siram", W.gosok, 0.4],
  ["ting", W.gosok + 0.75, 0.7],
  ["pop", W.rantai, 0.4],
  ["pop", Frasa("r9u6", 0) + 0.55, 0.5],
  ["pop", Frasa("r9u6", 1) + 0.55, 0.5],
  ["pop", Frasa("r9u6", 2) + 0.55, 0.5],
  ["wus", Frasa("r9u8", 0) + 0.05, 0.4],
  ["wus", Frasa("r9u8", 1) + 0.05, 0.4],
  ["wus", Frasa("r9u8", 2) + 0.05, 0.4],
  ["wus", Frasa("r9u8", 3) + 0.05, 0.4],
  ["pop", W.daun + 0.1, 0.5],
  ["pop", W.daun + 0.4, 0.5],
  ["pop", W.daun + 0.7, 0.5],
  ["ting", W.daun + 1, 0.6],
  ["plok", W.pulang + 0.5, 0.5],
  ["ting", W.kembali + 0.1, 0.5],
  ["siram", W.hap2, 0.4],
  ["plok", W.hap2 + 0.5, 0.8],
  ["wus", W.kurang + 0.1, 0.4],
  ["pop", W.sarang, 0.5],
  ["badumtss", W.akhir + 0.25, 0.9],
];

export const SensusSungai: React.FC = () => {
  const { fps } = useVideoConfig();
  const antara = (a: number, z: number) => ({
    from: Math.round(a * fps),
    durationInFrames: Math.round((z - a) * fps),
  });
  return (
    <Episode
      bangun={buatSensusSungai}
      waktu={S9}
      judul={
        <>
          <span style={{ color: WARNA.teks }}>SUNGAI INI</span>
          <br />
          <span style={{ color: WARNA.sorot }}>ADA WARGANYA!</span>
        </>
      }
      ukuranJudul={UKURAN.fakta}
      efek={EFEK}
      musik="musik-s9"
      hening={[W.sepi - 0.6, W.bingung + 0.6]}
    >
      <Sequence name="Label udang" {...antara(W.udang + 0.1, W.nimfa)}>
        <Label atas="UDANG" besar="BERSIH-BERSIH" />
      </Sequence>
      <Sequence name="Label anak capung" {...antara(T("r9u4"), W.dengar)}>
        <Label atas="ANAK CAPUNG" besar="PEMBURU" />
      </Sequence>
    </Episode>
  );
};
