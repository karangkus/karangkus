import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { Desa } from "./desa/Desa";
import { buatKolam, WAKTU_KOLAM as W } from "./desa/kolam";
import { useAsetDesa } from "./desa/useAsetDesa";
import { Judul, Keterangan, Subtitel } from "./Teks";
import { EP1 } from "./waktu";

const { POTONGAN, T, Selesai } = EP1;

const EFEK: [nama: string, detik: number, volume: number][] = [
  ["byur", W.strike - 0.1, 0.45],
  ["gulung", W.strike + 0.15, 0.6],
  ["wus", T("e1s1") - 0.35, 0.6],
  ["byur", W.lompat, 1],
  ["wus", W.lompat + 0.1, 0.8],
  ["srek", W.beku - 0.05, 0.9],
  ["jangkrik", W.beku + 0.45, 0.7],
  ["wus", T("e1k1") - 0.6, 0.5],
  ["byur", W.jatuh + 0.4, 1],
  ["dung", W.zum, 0.9],
  ["dung", W.zum + 0.42, 0.9],
  ["dung", W.zum + 0.84, 0.9],
  ["dung", W.zum + 1.26, 0.9],
  ["byur", W.akhir + 0.1, 0.5],
  ["pop", W.akhir + 0.15, 0.8],
  ["ting", Selesai("e1k2") + 0.3, 0.5],
  ["badumtss", Selesai("e1k2") + 0.95, 0.9],
];

export const DilarangLele: React.FC = () => {
  const { fps } = useVideoConfig();
  const siap = useAsetDesa();
  const hening = T("e1k1") - 0.6 - W.beku - 0.05;
  return (
    <AbsoluteFill style={{ background: "#a5d8f7", fontWeight: 800 }}>
      {siap ? <Desa bangun={buatKolam} /> : null}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(30,10,30,.34) 100%)",
        }}
      />
      <Sequence name="Judul" durationInFrames={Math.round(2.6 * fps)}>
        <Judul durasi={2.6} teks="ATURAN ANEH #1" />
      </Sequence>
      <Sequence
        name="Satu desa hening"
        from={Math.round(W.beku * fps)}
        durationInFrames={Math.round(hening * fps)}
      >
        <Keterangan teks="SATU DESA HENING…" durasi={hening} />
      </Sequence>
      {POTONGAN.map((p) =>
        p.teks ? (
          <Sequence
            key={p.id}
            name={`${p.nama}: ${p.teks}`}
            from={Math.round(p.mulai * fps)}
            durationInFrames={Math.ceil(p.durasi * fps) + 4}
          >
            <Subtitel potongan={p} />
            <Audio src={staticFile(`suara/${p.id}.wav`)} />
          </Sequence>
        ) : null,
      )}
      {EFEK.map(([nama, detik, volume]) => (
        <Sequence
          key={nama + detik}
          name={`Efek: ${nama}`}
          from={Math.round(detik * fps)}
          layout="none"
        >
          <Audio src={staticFile(`suara/${nama}.wav`)} volume={volume} />
        </Sequence>
      ))}
      <Audio
        name="Musik"
        src={staticFile("suara/musik-ep1.wav")}
        volume={(f) =>
          interpolate(
            f / fps,
            [W.beku - 0.05, W.beku, T("e1a5") - 0.1, T("e1a5") + 0.2],
            [0.16, 0, 0, 0.16],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
    </AbsoluteFill>
  );
};
