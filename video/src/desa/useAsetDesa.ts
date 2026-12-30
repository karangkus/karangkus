import { loadFont } from "@remotion/fonts";
import { useEffect, useState } from "react";
import { staticFile, useDelayRender } from "remotion";
import { HURUF } from "../Teks";
import { muatTekstur } from "./kit";

/** Papan digambar ke tekstur, jadi huruf dan gambar harus siap sebelum desa dibangun. */
export const useAsetDesa = () => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [siap, setSiap] = useState(false);
  const [tunggu] = useState(() => delayRender("Memuat huruf dan tekstur"));
  useEffect(() => {
    Promise.all([
      loadFont({
        family: HURUF,
        url: staticFile("font/baloo-2-latin-800-normal.woff2"),
        weight: "800",
      }),
      muatTekstur(),
    ])
      .then(() => {
        setSiap(true);
        continueRender(tunggu);
      })
      .catch(cancelRender);
  }, [tunggu, continueRender, cancelRender]);
  return siap;
};
