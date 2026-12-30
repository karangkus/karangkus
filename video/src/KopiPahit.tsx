import { Sequence, useVideoConfig } from "remotion";
import { buatKopiPahit, WAKTU_PAHIT as W } from "./desa/kopi-pahit";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { Judul } from "./Teks";
import { EP20 } from "./waktu";

const { T, Frasa } = EP20;

const EFEK: Efek[] = [
  ["wus", 0.05, 0.5],
  ["ting", 0.5, 0.4],
  ["dung", W.pahit, 0.8],
  ["plok", W.pahit + 0.05, 0.6],
  ["pop", W.tanya, 0.4],
  ["byur", W.sembur, 0.8],
  ["dung", W.sembur + 0.05, 0.8],
  ["pop", W.sandal, 0.8],
  ["wus", T("e20p1"), 0.8],
  ["srek", W.habis, 0.7],
  ["pop", Frasa("e20u1", 1), 0.4],
  ["jangkrik", W.hening, 0.7],
  ["dung", W.nah, 0.7],
  ["badumtss", W.nah + 0.65, 0.9],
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
      hening={[W.hening, W.nah]}
    >
      {[
        { mulai: W.pahit, selesai: W.tanya, teks: "PAHIT!" },
        { mulai: W.sembur, selesai: W.ngaku, teks: "PAHIIIT!" },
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
