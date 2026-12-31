import { AbsoluteFill } from "remotion";
import { buatAsetBalai } from "./desa/aset-balai";
import { Desa } from "./desa/Desa";
import { useAsetDesa } from "./desa/useAsetDesa";

/** Pameran aset balai desa: satu bingkai untuk satu sudut pandang. */
export const AsetBalai: React.FC = () => (
  <AbsoluteFill style={{ background: "#a5d8f7" }}>
    {useAsetDesa() ? <Desa bangun={buatAsetBalai} /> : null}
  </AbsoluteFill>
);
