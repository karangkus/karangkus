import { AbsoluteFill } from "remotion";
import { Desa } from "./desa/Desa";
import { buatSketsaSungai } from "./desa/sketsa-sungai";
import { useAsetDesa } from "./desa/useAsetDesa";

/** Papan cerita: satu bingkai untuk satu panel. */
export const SketsaSungai: React.FC = () => (
  <AbsoluteFill style={{ background: "#a5d8f7" }}>
    {useAsetDesa() ? <Desa bangun={buatSketsaSungai} /> : null}
  </AbsoluteFill>
);
