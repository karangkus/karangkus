import {
  buatPenutupSubscribe,
  WAKTU_SUBSCRIBE as W,
} from "./desa/penutup-subscribe";
import { Episode, type Efek } from "./Episode";
import { SUBSCRIBE } from "./waktu";

const EFEK: Efek[] = [
  ["byur", W.tarik, 0.7],
  ["wus", W.tarik + 0.1, 0.5],
  ["ting", W.tiba, 0.5],
];

/** Adegan penutup yang disambung ke akhir video lewat skrip/sambung-penutup.sh. */
export const PenutupSubscribe: React.FC = () => (
  <Episode
    bangun={buatPenutupSubscribe}
    waktu={SUBSCRIBE}
    judul={null}
    efek={EFEK}
    musik="musik-subscribe"
  />
);
