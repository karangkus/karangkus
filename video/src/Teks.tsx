import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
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
        top: 1290,
        height: 260,
        alignItems: "center",
        fontFamily: `"${HURUF}"`,
      }}
    >
      <div
        style={{
          background: "#ffd52e",
          color: "#1c120c",
          border: "5px solid #1c120c",
          borderRadius: 14,
          fontSize: 38,
          lineHeight: 1,
          padding: "10px 20px 4px",
        }}
      >
        {potongan.nama}
      </div>
      <div
        style={{
          display: "flex",
          gap: 22,
          marginTop: 8,
          fontSize: 88,
          lineHeight: 1.15,
          whiteSpace: "nowrap",
          WebkitTextStroke: "18px #1c120c",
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
              color: d >= w.mulai && d < w.selesai ? "#ffd52e" : "#fff",
            }}
          >
            {w.k.replace(/[.,]$/, "").toUpperCase()}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Kartu penanda waktu yang menyapu layar dari kiri ke kanan. */
export const Kartu: React.FC<{ teks: string; durasi: number }> = ({
  teks,
  durasi,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        background: "#ffd52e",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: `"${HURUF}"`,
        color: "#1c120c",
        fontSize: 124,
        lineHeight: 1,
        textAlign: "center",
        translate: interpolate(
          frame / fps,
          [0, 0.25, durasi - 0.25, durasi],
          ["-100% 0%", "0% 0%", "0% 0%", "100% 0%"],
          { ...jepit, easing: Easing.inOut(Easing.cubic) },
        ),
      }}
    >
      <div style={{ width: 860 }}>{teks}</div>
    </AbsoluteFill>
  );
};
