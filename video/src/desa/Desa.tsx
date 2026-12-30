import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useLayoutEffect, useState } from "react";
import type { Fog, Group, PerspectiveCamera } from "three";
import { Lensa } from "./Lensa";
import { useCurrentFrame, useVideoConfig } from "remotion";

type Bangun = () => {
  scene: Group;
  /** kabut jauh; tanpa ini udara benar-benar jernih */
  kabut?: Fog;
  /** jarak tokoh dari kamera; latar yang jauh di belakangnya diburamkan */
  lensa?: { jarak: number };
  tata: (detik: number, kamera: PerspectiveCamera) => void;
};

const Isi: React.FC<{ bangun: Bangun }> = ({ bangun }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kamera = useThree((s) => s.camera) as PerspectiveCamera;
  const [panggung] = useState(bangun);
  useLayoutEffect(() => {
    panggung.tata(frame / fps, kamera);
  }, [frame, fps, kamera, panggung]);
  return (
    <>
      {panggung.kabut ? (
        <primitive attach="fog" object={panggung.kabut} />
      ) : null}
      <primitive object={panggung.scene} />
      {panggung.lensa ? <Lensa lensa={panggung.lensa} /> : null}
    </>
  );
};

export const Desa: React.FC<{ bangun: Bangun }> = ({ bangun }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas
      width={width}
      height={height}
      legacy
      linear
      flat
      shadows
      camera={{ fov: 42, near: 0.1, far: 200, position: [0, 1.4, 8] }}
    >
      <Isi bangun={bangun} />
    </ThreeCanvas>
  );
};
