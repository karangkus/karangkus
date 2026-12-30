import { Sequence, useVideoConfig } from "remotion";
import { buatKunangKunang, WAKTU_KUNANG as W } from "./desa/kunang-kunang";
import { Episode, type Efek } from "./Episode";
import { UKURAN, WARNA } from "./gaya";
import { Label } from "./Teks";
import { EP12 } from "./waktu";

const { T, Selesai } = EP12;

const EFEK: Efek[] = [
  ["peluit", 0.05, 0.7],
  ["pop", W.sindir, 0.4],
  ["klik", W.klik, 1],
  ["jangkrik", W.klik + 0.25, 0.5],
  ["ting", W.satu, 0.5],
  ["ting", W.puluhan, 0.4],
  ["wus", W.semua, 0.4],
  ["ting", W.semua + 0.3, 0.5],
  ["pop", W.jomblo, 0.4],
  ["pop", W.hinggap + 0.6, 0.6],
  ["ting", W.suka, 0.5],
  ["badumtss", Selesai("e12u2") + 0.3, 0.9],
];

export const KunangKunang: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Episode
      bangun={buatKunangKunang}
      waktu={EP12}
      judul={
        <>
          <span style={{ color: WARNA.teks }}>NYALAIN LAMPU</span>
          <br />
          <span style={{ color: WARNA.salah }}>= DIDENDA!</span>
        </>
      }
      ukuranJudul={UKURAN.fakta}
      efek={EFEK}
      musik="musik-ep12"
      hening={[W.klik, W.puluhan]}
    >
      <Sequence
        name="Label kedipan"
        from={Math.round(T("e12u1") * fps)}
        durationInFrames={Math.round((Selesai("e12u1") - T("e12u1")) * fps)}
      >
        <Label atas="KEDIPAN =" besar="CARI JODOH" />
      </Sequence>
    </Episode>
  );
};
