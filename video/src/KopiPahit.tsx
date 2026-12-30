import { Sequence, useVideoConfig } from "remotion";
import { buatKopiPahit, WAKTU_PAHIT as W } from "./desa/kopi-pahit";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { Judul } from "./Teks";
import { EP20 } from "./waktu";

const { T, Selesai } = EP20;

const EFEK: Efek[] = [
  ["wus", 0.05, 0.5],
  ["ting", 0.5, 0.4],
  ["dung", W.pahit, 0.8],
  ["plok", W.pahit + 0.05, 0.6],
  ["plok", W.tuduh1, 0.5],
  ["pop", W.tanya, 0.4],
  ["byur", W.sembur, 0.8],
  ["dung", W.sembur + 0.05, 0.8],
  ["plok", W.tuduh2, 0.5],
  ["pop", W.sandal, 0.8],
  ["wus", T("e20p1"), 0.8],
  ["srek", W.habis, 0.7],
  ["wus", T("e20p2"), 0.8],
  ["jangkrik", W.teguk3, 0.6],
  ["byur", W.kena, 0.8],
  ["dung", W.kena + 0.05, 0.9],
  ["badumtss", Selesai("e20u3") + 0.1, 0.9],
];

export const KopiPahit: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Episode
      bangun={buatKopiPahit}
      waktu={EP20}
      judul={
        <>
          <span style={{ color: WARNA.teks }}>YANG BOHONG,</span>
          <br />
          <span style={{ color: WARNA.salah }}>KEPAHITAN!</span>
        </>
      }
      ukuranJudul={UKURAN.judul}
      efek={EFEK}
      musik="musik-ep20"
      hening={[W.teguk3, W.nah]}
    >
      {[
        { mulai: W.pahit, selesai: W.tuduh1, teks: "PAHIT!" },
        { mulai: W.sembur, selesai: W.tuduh2, teks: "PAHIIIT!" },
        { mulai: W.kena, selesai: W.nah, teks: "PAHIIIIIT!" },
      ].map(({ mulai, selesai, teks }) => (
        <Sequence
          key={teks}
          name={teks}
          from={Math.round(mulai * fps)}
          durationInFrames={Math.round((selesai - mulai) * fps)}
        >
          <Judul
            durasi={selesai - mulai}
            teks={teks}
            ukuran={UKURAN.judul * 1.5}
          />
        </Sequence>
      ))}
    </Episode>
  );
};
