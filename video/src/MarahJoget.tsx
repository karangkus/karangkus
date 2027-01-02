import { Audio } from "@remotion/media";
import { Sequence, staticFile, useVideoConfig } from "remotion";
import { buatMarahJoget, WAKTU_JOGET as W } from "./desa/marah-joget";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { EP26 } from "./waktu";

const { T, Selesai, TOTAL_DETIK } = EP26;

const EFEK: Efek[] = [
  ["dung", 0.5, 0.5],
  ["peluit", W.stop, 0.7],
  ["srek", T("e26p1") - 0.35, 0.7],
  ["ting", T("e26p1") + 0.1, 0.4],
  ["jangkrik", W.malam + 0.15, 0.6],
  ["jangkrik", W.malam + 1.9, 0.5],
  ["jangkrik", W.bukan + 0.4, 0.5],
  ["dung", W.listrik, 0.7],
  ["badumtss", Selesai("e26k3") + 0.3, 0.9],
];

const bangunBiasa = () => buatMarahJoget();
const bangunDekat = () => buatMarahJoget(true);

/** `dekat` adalah varian uji 4 Januari: wajah dekat, judul satu baris, ajakan di akhir. */
export const MarahJoget: React.FC<{ dekat?: boolean }> = ({ dekat }) => {
  const { fps } = useVideoConfig();
  return (
    <Episode
      bangun={dekat ? bangunDekat : bangunBiasa}
      ajakan={dekat ? "Tiap hari satu aturan aneh" : undefined}
      waktu={EP26}
      judul={
        <>
          <span style={{ color: WARNA.salah }}>MARAH?</span>
          {dekat ? " " : <br />}
          <span style={{ color: WARNA.teks }}>
            {dekat ? "JOGET!" : "JOGET DULU!"}
          </span>
        </>
      }
      ukuranJudul={UKURAN.judul}
      efek={EFEK}
      musik="musik-ep26"
      hening={[W.stop, TOTAL_DETIK]}
    >
      <Sequence
        name="Dangdut"
        from={Math.round(W.musik * fps)}
        durationInFrames={Math.round((T("e26p1") - 0.3 - W.musik) * fps)}
        layout="none"
      >
        <Audio src={staticFile("suara/dangdut.wav")} volume={0.32} />
      </Sequence>
    </Episode>
  );
};

export const MarahJogetB: React.FC = () => <MarahJoget dekat />;
