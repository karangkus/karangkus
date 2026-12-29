import { Composition } from "remotion";
import { NgutangKopi } from "./NgutangKopi";
import { FPS, TOTAL_DETIK } from "./waktu";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NgutangKopi"
      component={NgutangKopi}
      durationInFrames={Math.round(TOTAL_DETIK * FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
