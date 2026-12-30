import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useLayoutEffect, useState } from "react";
import type { Group, PerspectiveCamera } from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";

type Bangun = () => {
  scene: Group;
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
  return <primitive object={panggung.scene} />;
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
