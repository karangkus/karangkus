import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useLayoutEffect, useState } from "react";
import type { PerspectiveCamera } from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { buatPanggung } from "./panggung";

const Isi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kamera = useThree((s) => s.camera) as PerspectiveCamera;
  const [panggung] = useState(buatPanggung);
  useLayoutEffect(() => {
    panggung.tata(frame / fps, kamera);
  }, [frame, fps, kamera, panggung]);
  return <primitive object={panggung.scene} />;
};

export const Desa: React.FC = () => {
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
      style={{
        background:
          "linear-gradient(#5fb2ee 0%, #a5d8f7 32%, #e6f5fb 52%, #e6f5fb 100%)",
      }}
    >
      <Isi />
    </ThreeCanvas>
  );
};
