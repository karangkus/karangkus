import { AbsoluteFill } from "remotion";
import { Desa } from "./desa/Desa";
import { buatSketsaKompilasi } from "./desa/sketsa-kompilasi";
import { useAsetDesa } from "./desa/useAsetDesa";

/** Papan cerita kompilasi: satu bingkai untuk satu panel. */
export const SketsaKompilasi: React.FC = () => (
  <AbsoluteFill style={{ background: "#a5d8f7" }}>
    {useAsetDesa() ? <Desa bangun={buatSketsaKompilasi} /> : null}
  </AbsoluteFill>
);
