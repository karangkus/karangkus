import { Composition } from "remotion";
import { BonekaSawah } from "./BonekaSawah";
import { DilarangLele } from "./DilarangLele";
import { IkanBerkumis } from "./IkanBerkumis";
import { KopiPahit } from "./KopiPahit";
import { FRAME_CUPLIKAN, NgutangKopi, NgutangKopiB } from "./NgutangKopi";
import { MandiKerbau } from "./MandiKerbau";
import { KursiTerlarang } from "./KursiTerlarang";
import { KunangKunang } from "./KunangKunang";
import { MotorAki } from "./MotorAki";
import { IkanKenyang } from "./IkanKenyang";
import { MarahJoget } from "./MarahJoget";
import { TanamPadi } from "./TanamPadi";
import {
  EP1,
  EP12,
  EP13,
  EP20,
  EP25,
  EP26,
  EP6,
  EP7,
  EP8,
  EP9,
  FPS,
  TANI1,
  TOTAL_DETIK,
} from "./waktu";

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
      <Composition
        id="DilarangLele"
        component={DilarangLele}
        durationInFrames={Math.round(EP1.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="TanamPadi"
        component={TanamPadi}
        durationInFrames={Math.round(TANI1.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="IkanBerkumis"
        component={IkanBerkumis}
        durationInFrames={Math.round(EP8.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BonekaSawah"
        component={BonekaSawah}
        durationInFrames={Math.round(EP9.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="KopiPahit"
        component={KopiPahit}
        durationInFrames={Math.round(EP20.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="MandiKerbau"
        component={MandiKerbau}
        durationInFrames={Math.round(EP13.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="KursiTerlarang"
        component={KursiTerlarang}
        durationInFrames={Math.round(EP6.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="KunangKunang"
        component={KunangKunang}
        durationInFrames={Math.round(EP12.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="MotorAki"
        component={MotorAki}
        durationInFrames={Math.round(EP25.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="IkanKenyang"
        component={IkanKenyang}
        durationInFrames={Math.round(EP7.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="MarahJoget"
        component={MarahJoget}
        durationInFrames={Math.round(EP26.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
