import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { Desa } from "./desa/Desa";
import { buatPanggung } from "./desa/panggung";
import { useAsetDesa } from "./desa/useAsetDesa";
import { Judul, Kartu, Pancingan, Subtitel, Tanda } from "./Teks";
import { FPS, Frasa, POTONGAN, Selesai, T } from "./waktu";

const EFEK: [nama: string, detik: number, volume: number][] = [
  ["pop", Frasa("a2", 3), 0.8],
  ["jangkrik", T("hening"), 0.7],
  ["wus", T("k1"), 0.8],
  ["pop", T("k1") + 0.85, 0.8],
  ["ting", Frasa("a3", 1), 0.5],
  ["wus", T("k2"), 0.8],
  ["wus", Selesai("a4") + 0.2, 0.7],
  ["ting", Selesai("a4") + 0.5, 0.6],
  ["badumtss", Selesai("s3") + 0.1, 0.9],
];

export const NgutangKopi: React.FC = () => {
  const { fps } = useVideoConfig();
  const siap = useAsetDesa();

  return (
    <AbsoluteFill style={{ background: "#a5d8f7", fontWeight: 800 }}>
      {siap ? <Desa bangun={buatPanggung} /> : null}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 58%, rgba(30,10,30,.34) 100%)",
        }}
      />
      <Sequence name="Judul" durationInFrames={Math.round(2.6 * fps)}>
        <Judul durasi={2.6} teks="NGUTANG KOPI" />
      </Sequence>
      {POTONGAN.map((p) => {
        const waktu = {
          from: Math.round(p.mulai * fps),
          durationInFrames: Math.ceil(p.durasi * fps),
        };
        if (p.teks)
          return (
            <Sequence
              key={p.id}
              name={`${p.nama}: ${p.teks}`}
              {...waktu}
              durationInFrames={waktu.durationInFrames + 4}
            >
              <Subtitel potongan={p} />
              <Audio src={staticFile(`suara/${p.id}.wav`)} />
            </Sequence>
          );
        return p.kartu ? (
          <Sequence key={p.id} name={p.kartu} {...waktu}>
            <Kartu teks={p.kartu} durasi={p.durasi} />
          </Sequence>
        ) : null;
      })}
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
      <Audio name="Musik" src={staticFile("suara/musik.wav")} volume={0.16} />
      <Tanda />
    </AbsoluteFill>
  );
};

/** Varian B untuk uji A/B: cuplikan aturan warung yang dipotong sebelum jawabannya, lalu cerita utuh. */
const AWAL_CUPLIKAN = T("s2") - 0.15;
const LAMA_CUPLIKAN = Frasa("s2", 2) - 0.06 - AWAL_CUPLIKAN;
export const FRAME_CUPLIKAN = Math.round(LAMA_CUPLIKAN * FPS);

export const NgutangKopiB: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Sequence name="Cuplikan pembuka" durationInFrames={FRAME_CUPLIKAN}>
        <Sequence
          name="Potongan cerita"
          from={-Math.round(AWAL_CUPLIKAN * fps)}
        >
          <NgutangKopi />
        </Sequence>
        <Pancingan />
      </Sequence>
      <Sequence name="Cerita utuh" from={FRAME_CUPLIKAN}>
        <NgutangKopi />
      </Sequence>
    </AbsoluteFill>
  );
};
