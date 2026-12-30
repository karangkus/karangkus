import { Composition } from "remotion";
import { FRAME_CUPLIKAN, NgutangKopi, NgutangKopiB } from "./NgutangKopi";
import { FPS, TOTAL_DETIK } from "./waktu";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NgutangKopi"
        component={NgutangKopi}
        durationInFrames={Math.round(TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="NgutangKopiB"
        component={NgutangKopiB}
        durationInFrames={Math.round(TOTAL_DETIK * FPS) + FRAME_CUPLIKAN}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
