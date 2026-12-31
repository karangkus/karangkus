import { AbsoluteFill } from "remotion";
import { Desa } from "./desa/Desa";
import { buatSketsaSeriSungai } from "./desa/sketsa-seri-sungai";
import { useAsetDesa } from "./desa/useAsetDesa";

/** Papan cerita seri sungai: satu bingkai untuk satu panel. */
export const SketsaSeriSungai: React.FC = () => (
  <AbsoluteFill style={{ background: "#a5d8f7" }}>
    {useAsetDesa() ? <Desa bangun={buatSketsaSeriSungai} /> : null}
  </AbsoluteFill>
);
