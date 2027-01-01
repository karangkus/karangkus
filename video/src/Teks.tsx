import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { JARAK, UKURAN, WARNA, WARNA_TOKOH, ZONA } from "./gaya";
import type { Potongan } from "./waktu";

export const HURUF = "Baloo 2";
const jepit = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Kata dibagi per kelompok pendek. Awal tiap frasa mengikuti jeda di suara;
// di dalam frasa, waktu tiap kata sebanding dengan panjangnya.
const kelompokkan = ({ teks = "", durasi, frasa }: Potongan) => {
  const semua = teks.split(/(?<=[,.!?]) /).flatMap((f, i) => {
    const kata = f.split(" ");
    const total = kata.reduce((a, k) => a + k.length + 1, 0);
    const lama = (frasa[i + 1] ?? durasi) - frasa[i];
    let t = frasa[i];
    return kata.map((k) => {
      const mulai = t;
      t += ((k.length + 1) / total) * lama;
      return { k, mulai, selesai: t };
    });
  });
  const hasil: (typeof semua)[] = [[]];
  for (const w of semua) {
    const kini = hasil[hasil.length - 1];
    const huruf = kini.reduce((a, b) => a + b.k.length + 1, 0);
    const putus = kini.length > 0 && /[,.!?]$/.test(kini[kini.length - 1].k);
    if (kini.length && (putus || huruf + w.k.length > 17)) hasil.push([w]);
    else kini.push(w);
  }
  return hasil;
};

export const Subtitel: React.FC<{ potongan: Potongan }> = ({ potongan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = frame / fps;
  const grup = kelompokkan(potongan);
  const g = grup.findLast((x) => d >= x[0].mulai) ?? grup[0];
  return (
    <AbsoluteFill
      style={{
        top: ZONA.subtitel,
        height: 260,
        alignItems: "center",
        fontFamily: `"${HURUF}"`,
      }}
    >
      <div
        style={{
          background: WARNA_TOKOH[potongan.nama ?? ""] ?? WARNA.sorot,
          color: WARNA.tinta,
          border: `5px solid ${WARNA.tinta}`,
          borderRadius: JARAK.s,
          fontSize: UKURAN.keterangan,
          lineHeight: 1,
          padding: `${JARAK.xs + 4}px ${JARAK.m}px ${JARAK.xs - 2}px`,
        }}
      >
        {potongan.nama}
      </div>
      <div
        style={{
          display: "flex",
          gap: JARAK.m,
          marginTop: JARAK.xs,
          fontSize: UKURAN.subtitel,
          lineHeight: 1.15,
          whiteSpace: "nowrap",
          WebkitTextStroke: `18px ${WARNA.tinta}`,
          paintOrder: "stroke fill",
          scale: interpolate(d - g[0].mulai, [0, 0.14], [0.82, 1], {
            ...jepit,
            easing: Easing.out(Easing.back(2)),
          }),
        }}
      >
        {g.map((w) => (
          <span
            key={w.mulai}
            style={{
              color: d >= w.mulai && d < w.selesai ? WARNA.sorot : WARNA.teks,
            }}
          >
            {w.k.replace(/[.,]$/, "").toUpperCase()}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Kartu penanda waktu: sinar berputar yang menyapu layar. */
export const Kartu: React.FC<{ teks: string; durasi: number }> = ({
  teks,
  durasi,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = frame / fps;
  return (
    <AbsoluteFill
      style={{
        background: "#ffc21f",
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        translate: interpolate(
          d,
          [0, 0.25, durasi - 0.25, durasi],
          ["-100% 0%", "0% 0%", "0% 0%", "100% 0%"],
          { ...jepit, easing: Easing.inOut(Easing.cubic) },
        ),
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 2600,
          height: 2600,
          background:
            "repeating-conic-gradient(#ffd84d 0deg 12deg, #ffb00f 12deg 24deg)",
          rotate: `${d * 24}deg`,
        }}
      />
      <div style={{ ...judul, width: 960, fontSize: 158, rotate: "-4deg" }}>
        {teks}
      </div>
    </AbsoluteFill>
  );
};

const judul = {
  fontFamily: `"${HURUF}"`,
  color: "#fff",
  lineHeight: 0.95,
  textAlign: "center",
  WebkitTextStroke: "30px #2a1408",
  paintOrder: "stroke fill",
  filter: "drop-shadow(0 14px 0 #2a1408)",
} as const;

/** Judul episode yang memantul masuk di atas langit pada pembukaan. */
export const Judul: React.FC<{
  durasi: number;
  teks: React.ReactNode;
  ukuran?: number;
}> = ({ durasi, teks, ukuran = 126 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{ top: ZONA.atas - JARAK.l, height: 300, alignItems: "center" }}
    >
      <div
        style={{
          ...judul,
          fontSize: ukuran,
          color: WARNA.sorot,
          whiteSpace: "nowrap",
          rotate: "-3deg",
          scale: interpolate(
            frame / fps,
            [0, 0.35, durasi - 0.2, durasi],
            [0.72, 1, 1, 0],
            { ...jepit, easing: Easing.out(Easing.back(1.7)) },
          ),
        }}
      >
        {teks}
      </div>
    </AbsoluteFill>
  );
};

/** Teks pancingan varian B, sekaligus menutupi jawaban di papan aturan. */
export const Pancingan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <div
        style={{
          ...judul,
          position: "absolute",
          top: 170,
          left: 60,
          width: 960,
          fontSize: 112,
          scale: interpolate(frame / fps, [0, 0.2], [0.85, 1], {
            ...jepit,
            easing: Easing.out(Easing.back(2)),
          }),
        }}
      >
        ATURAN WARUNG
        <br />
        <span style={{ color: "#ffd52e" }}>PALING ANEH!</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 172,
          top: 1108,
          width: 400,
          height: 98,
          background: "#1c120c",
          color: "#ffd52e",
          fontFamily: `"${HURUF}"`,
          fontSize: 92,
          lineHeight: "108px",
          textAlign: "center",
          rotate: "-2deg",
        }}
      >
        ???
      </div>
    </AbsoluteFill>
  );
};

/** Pita hitam di atas-bawah dan satu keterangan, untuk momen hening. */
export const Keterangan: React.FC<{ teks: string; durasi: number }> = ({
  teks,
  durasi,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = frame / fps;
  const tinggi = interpolate(
    d,
    [0, 0.2, durasi - 0.15, durasi],
    [0, 170, 170, 0],
    jepit,
  );
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: tinggi,
          background: "#120c08",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: tinggi,
          background: "#120c08",
        }}
      />
      <div
        style={{
          ...judul,
          position: "absolute",
          top: 235,
          width: "100%",
          fontSize: 104,
          opacity: interpolate(d, [0.35, 0.5], [0, 1], jepit),
        }}
      >
        {teks}
      </div>
    </AbsoluteFill>
  );
};

/** Label fakta: kotak krem bertepi gelap yang memantul masuk. */
export const Label: React.FC<{
  atas: string;
  besar: string;
}> = ({ atas, besar }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ top: ZONA.atas, height: 300, alignItems: "center" }}>
      <div
        style={{
          background: WARNA.kertas,
          border: `8px solid ${WARNA.tinta}`,
          borderRadius: JARAK.l,
          padding: `${JARAK.m}px ${JARAK.xl}px ${JARAK.s}px`,
          textAlign: "center",
          fontFamily: `"${HURUF}"`,
          color: WARNA.tinta,
          fontSize: UKURAN.keterangan,
          lineHeight: 1,
          scale: interpolate(frame / fps, [0, 0.25], [0, 1], {
            ...jepit,
            easing: Easing.out(Easing.back(1.8)),
          }),
        }}
      >
        {atas}
        <div
          style={{
            fontSize: UKURAN.fakta,
            color: WARNA.benar,
            lineHeight: 1,
            marginTop: JARAK.xs,
          }}
        >
          {besar}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Ajakan subscribe di atas adegan penutup, di tempat judul. Menumpang pada
 * detik terakhir supaya durasi tidak bertambah dan video tetap mulus berulang.
 */
export const Ajakan: React.FC<{ teks: string }> = ({ teks }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        top: ZONA.atas,
        height: 300,
        alignItems: "center",
        gap: JARAK.s,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: JARAK.s,
          fontFamily: `"${HURUF}"`,
          fontWeight: 800,
          lineHeight: 1,
          whiteSpace: "nowrap",
          scale: interpolate(frame / fps, [0, 0.25], [0, 1], {
            ...jepit,
            easing: Easing.out(Easing.back(1.7)),
          }),
        }}
      >
        <div
          style={{
            fontSize: 72,
            color: WARNA.teks,
            WebkitTextStroke: `16px ${WARNA.tinta}`,
            paintOrder: "stroke fill",
          }}
        >
          {teks}
        </div>
        <div
          style={{
            fontSize: 72,
            color: WARNA.tinta,
            background: WARNA.sorot,
            border: `6px solid ${WARNA.tinta}`,
            borderRadius: JARAK.l,
            padding: `${JARAK.s}px ${JARAK.l}px ${JARAK.xs}px`,
          }}
        >
          SUBSCRIBE
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Tanda kanal di kiri atas: tampil sepanjang video, di atas garis judul. */
export const Tanda: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: ZONA.samping,
      top: JARAK.xxl,
      fontFamily: `"${HURUF}"`,
      fontWeight: 800,
      fontSize: UKURAN.keterangan,
      lineHeight: 1,
      color: WARNA.teks,
      opacity: 0.88,
      WebkitTextStroke: `${JARAK.xs}px ${WARNA.tinta}`,
      paintOrder: "stroke fill",
    }}
  >
    @WargaDesaSukamaju
  </div>
);
