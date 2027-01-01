import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { Desa } from "./desa/Desa";
import { useAsetDesa } from "./desa/useAsetDesa";
import { Ajakan, Judul, Kartu, Subtitel, Tanda } from "./Teks";
import type { Waktu } from "./waktu";

export type Efek = [nama: string, detik: number, volume: number];

/** Kerangka satu episode: panggung 3D, judul, subtitel, dialog, efek, dan musik. */
export const Episode: React.FC<{
  bangun: React.ComponentProps<typeof Desa>["bangun"];
  waktu: Waktu;
  judul: React.ReactNode;
  ukuranJudul?: number;
  efek: Efek[];
  musik: string;
  /** Musik berhenti di antara dua detik ini. */
  hening?: [mulai: number, selesai: number];
  /** Kalimat di atas tombol SUBSCRIBE pada 1,5 detik terakhir. */
  ajakan?: string;
  children?: React.ReactNode;
}> = ({
  bangun,
  waktu,
  judul,
  ukuranJudul,
  efek,
  musik,
  hening = [-2, -1],
  ajakan,
  children,
}) => {
  const { fps } = useVideoConfig();
  const siap = useAsetDesa();
  return (
    <AbsoluteFill style={{ background: "#a5d8f7", fontWeight: 800 }}>
      {siap ? <Desa bangun={bangun} /> : null}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(30,10,30,.34) 100%)",
        }}
      />
      <Sequence name="Judul" durationInFrames={Math.round(2.6 * fps)}>
        <Judul durasi={2.6} teks={judul} ukuran={ukuranJudul} />
      </Sequence>
      {children}
      {waktu.POTONGAN.map((p) => {
        const from = Math.round(p.mulai * fps);
        const lama = Math.ceil(p.durasi * fps);
        if (p.teks)
          return (
            <Sequence
              key={p.id}
              name={`${p.nama}: ${p.teks}`}
              from={from}
              durationInFrames={lama + 4}
            >
              <Subtitel potongan={p} />
              <Audio src={staticFile(`suara/${p.id}.wav`)} />
            </Sequence>
          );
        return p.kartu ? (
          <Sequence
            key={p.id}
            name={p.kartu}
            from={from}
            durationInFrames={lama}
          >
            <Kartu teks={p.kartu} durasi={p.durasi} />
          </Sequence>
        ) : null;
      })}
      <Tanda />
      {ajakan ? (
        <Sequence
          name="Ajakan"
          from={Math.round((waktu.TOTAL_DETIK - 1.5) * fps)}
        >
          <Ajakan teks={ajakan} />
        </Sequence>
      ) : null}
      {efek.map(([nama, detik, volume]) => (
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
        src={staticFile(`suara/${musik}.wav`)}
        volume={(f) =>
          interpolate(
            f / fps,
            [hening[0], hening[0] + 0.05, hening[1], hening[1] + 0.3],
            [0.16, 0, 0, 0.16],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
    </AbsoluteFill>
  );
};
