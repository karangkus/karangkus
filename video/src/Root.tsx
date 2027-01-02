import { AsetBalai } from "./AsetBalai";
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
import { PenutupSubscribe } from "./PenutupSubscribe";
import { MarahJoget, MarahJogetB } from "./MarahJoget";
import { KolamCurhat } from "./KolamCurhat";
import { BebekPegawai } from "./BebekPegawai";
import { JeramiDuit } from "./JeramiDuit";
import { HargaMuka } from "./HargaMuka";
import { RondaBantal } from "./RondaBantal";
import { PohonPisang } from "./PohonPisang";
import { SensusSungai } from "./SensusSungai";
import { SketsaSeriSungai } from "./SketsaSeriSungai";
import { SketsaKompilasi } from "./SketsaKompilasi";
import { TanamPadi } from "./TanamPadi";
import {
  EP1,
  EP29,
  EP27,
  EP22,
  EP17,
  EP14,
  EP4,
  EP12,
  EP13,
  SUBSCRIBE,
  EP20,
  EP25,
  EP26,
  EP6,
  EP7,
  EP8,
  EP9,
  FPS,
  S9,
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
        id="PenutupSubscribe"
        component={PenutupSubscribe}
        durationInFrames={Math.round(SUBSCRIBE.TOTAL_DETIK * FPS)}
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
      <Composition
        id="MarahJogetB"
        component={MarahJogetB}
        durationInFrames={Math.round(EP26.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="KolamCurhat"
        component={KolamCurhat}
        durationInFrames={Math.round(EP4.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BebekPegawai"
        component={BebekPegawai}
        durationInFrames={Math.round(EP14.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="JeramiDuit"
        component={JeramiDuit}
        durationInFrames={Math.round(EP17.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="HargaMuka"
        component={HargaMuka}
        durationInFrames={Math.round(EP22.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="RondaBantal"
        component={RondaBantal}
        durationInFrames={Math.round(EP27.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="PohonPisang"
        component={PohonPisang}
        durationInFrames={Math.round(EP29.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="SensusSungai"
        component={SensusSungai}
        durationInFrames={Math.round(S9.TOTAL_DETIK * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="SketsaKompilasi"
        component={SketsaKompilasi}
        durationInFrames={10}
        fps={1}
        width={1920}
        height={1080}
      />
      <Composition
        id="AsetBalai"
        component={AsetBalai}
        durationInFrames={7}
        fps={1}
        width={1920}
        height={1080}
      />
      <Composition
        id="SketsaSeriSungai"
        component={SketsaSeriSungai}
        durationInFrames={48}
        fps={1}
        width={1080}
        height={1920}
      />
    </>
  );
};
