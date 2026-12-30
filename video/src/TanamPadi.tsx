import { Sequence, useVideoConfig } from "remotion";
import { buatSawah, WAKTU_SAWAH as W } from "./desa/sawah";
import { Episode, type Efek } from "./Episode";
import { JARAK, UKURAN, WARNA } from "./gaya";
import { Label } from "./Teks";
import { TANI1 } from "./waktu";

const { T, Selesai, Frasa } = TANI1;

const EFEK: Efek[] = [
  ["plok", 0.35, 0.35],
  ["plok", 0.8, 0.35],
  ["pop", T("t1u2") + 0.1, 0.5],
  ["pop", T("t1u2") + 0.4, 0.5],
  ["pop", T("t1u2") + 0.7, 0.5],
  ["wus", T("t1k1"), 0.8],
  ["lenguh", W.bajak + 0.1, 0.5],
  ["wus", W.plok, 0.7],
  ["plok", W.plok + 0.36, 1],
  ["ting", W.plok + 0.75, 0.4],
  ["pop", T("t1u4") + 0.3, 0.7],
  ["pop", Frasa("t1u4", 1), 0.7],
  ["plok", W.tancap, 0.9],
  ["ting", W.jarak + 0.05, 0.5],
  ["wus", W.mundur, 0.4],
  ["dung", W.bruk, 0.9],
  ["plok", W.bruk + 0.18, 1],
  ["ting", W.bruk + 0.85, 0.4],
  ["wus", T("t1k2"), 0.8],
  ["pop", W.tumbuh + 0.48, 0.7],
  ["pop", W.tumbuh + 1.07, 0.8],
  ["ting", W.tumbuh + 1.65, 0.7],
  ["dung", W.tabrak, 0.9],
  ["wus", W.tabrak + 0.1, 0.8],
  ["pop", W.tabrak + 1.05, 0.9],
  ["badumtss", W.tabrak + 1.15, 0.9],
];

export const TanamPadi: React.FC = () => {
  const { fps } = useVideoConfig();
  const antara = (a: number, b: number) => ({
    from: Math.round(a * fps),
    durationInFrames: Math.round((b - a) * fps),
  });
  return (
    <Episode
      bangun={buatSawah}
      waktu={TANI1}
      judul={
        <>
          <span style={{ color: WARNA.teks, fontSize: UKURAN.fakta - JARAK.m }}>
            TANAM PADI
          </span>
          <br />
          <span style={{ color: WARNA.salah }}>JANGAN MAJU!</span>
        </>
      }
      ukuranJudul={UKURAN.judul}
      efek={EFEK}
      musik="musik-tani1"
      hening={[W.bruk, W.bruk + 1.6]}
    >
      <Sequence
        name="Label umur"
        {...antara(T("t1u4") + 0.3, Frasa("t1u4", 1))}
      >
        <Label atas="UMUR BIBIT" besar="± 3 MINGGU" />
      </Sequence>
      <Sequence
        name="Label batang"
        {...antara(Frasa("t1u4", 1), Selesai("t1u4") + 0.1)}
      >
        <Label atas="TIAP LUBANG" besar="2–3 BATANG" />
      </Sequence>
      <Sequence name="Label jarak" {...antara(W.jarak + 0.05, W.mundur)}>
        <Label atas="JARAK TANAM" besar="± 25 CM" />
      </Sequence>
    </Episode>
  );
};
