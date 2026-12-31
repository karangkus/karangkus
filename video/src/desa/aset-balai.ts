import * as THREE from "three";
import { CAHAYA_ALAMI } from "./alami";
import { buatCahaya, buatLangit } from "./alat";
import { taruh } from "./alat-adegan";
import { buatBulan, duduk, type Gerak, pemain } from "./babak";
import {
  buatBalaiDesa,
  buatBukuTutup,
  buatMeja,
  buatStempel,
} from "./balai-desa";
import { buatBalaiLuar } from "./balai-desa-luar";
import { buatKit } from "./kit";
import { buatKursiKades } from "./kursi";
import { CAHAYA_MALAM } from "./latar-kolam";

/** Pameran aset balai desa: detik ke-n menampilkan sudut ke-n. */
export const JUMLAH_SUDUT = 7;

export const buatAsetBalai = () => {
  const kit = buatKit();
  const { scene } = kit;
  const { pendar, tataLangit } = buatLangit(scene, true);
  const bulan = buatBulan(kit, pendar);
  const kelompok = (isi: () => void) => {
    const mulai = scene.children.length;
    isi();
    const g = new THREE.Group();
    g.add(...scene.children.slice(mulai));
    scene.add(g);
    return g;
  };
  let tataLuar: ReturnType<typeof buatBalaiLuar>["tata"] = () => undefined;
  let lampuDalam: (nyala: boolean) => void = () => undefined;
  const luar = kelompok(() => {
    tataLuar = buatBalaiLuar(kit).tata;
  });
  const dalam = kelompok(() => {
    lampuDalam = buatBalaiDesa(kit);
    taruh(buatMeja(kit), 0, 0, 3.5);
    const { kursi } = buatKursiKades(kit);
    taruh(kursi, 0, 0, 2.6);
    kursi.scale.setScalar(1.12);
    const buku = buatBukuTutup(kit);
    taruh(buku, -0.72, 1.12, 3.5);
    buku.rotation.set(-0.16, 0.3, 0);
    taruh(buatStempel(kit, 0xe5483b), 0.62, 0.82, 3.6);
    taruh(buatStempel(kit, 0x2f8f2f), 0.94, 0.82, 3.6);
  });
  const orang = (["asep", "kades", "siti", "ujang"] as const).map((n, i) =>
    pemain(kit, n, i + 0.6),
  );
  const gerak: Gerak[] = [
    [[-9, { kanan: [2.5, 0.3], hadap: 0.2, mata: 1.05 }]],
    [[-9, { kiri: [0.1, 0.9], kanan: [0.1, 0.9], hadap: 0 }]],
    [[-9, { hadap: -0.25, kiri: [0.6, 0.5] }]],
    [[-9, { hadap: -0.3 }]],
  ];
  // Letak kamera dan titik yang dilihat
  const KAMERA: [number[], number[]][] = [
    [
      [0, 1.9, 8.4],
      [0, 2.15, -4],
    ],
    [
      [7.2, 2.6, 5.2],
      [-0.4, 1.9, -5],
    ],
    [
      [0, 1.9, 8.4],
      [0, 2.15, -4],
    ],
    [
      [0, 1.7, 8.2],
      [0, 1.6, 2],
    ],
    [
      [2.9, 1.9, 6.6],
      [-0.7, 1.35, 1.6],
    ],
    [
      [0, 1.7, 8.2],
      [0, 1.6, 2],
    ],
    [
      [0.5, 1.65, 5.7],
      [0.05, 1, 3.4],
    ],
  ];
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 20, 210);
  const lensa = { jarak: 12 };

  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const n = Math.min(JUMLAH_SUDUT - 1, Math.floor(d));
    const diLuar = n < 3;
    const malam = n === 2 || n === 5;
    luar.visible = diLuar;
    dalam.visible = !diLuar;
    bulan.visible = malam;
    lampuDalam(malam);
    tataLuar(d + 0.4, malam);
    orang.forEach((t, i) => {
      t.pose(1.1, gerak[i], 0);
      duduk(t, 0);
      taruh(
        t.g,
        [-1.05, 0, 1.05, 2.3][i],
        i === 1 ? 0.42 : 0,
        [-1.6, -4.35, -1.5, -1.9][i],
      );
      t.g.visible = diLuar;
    });
    const [p, l] = KAMERA[n];
    // Layar tegak: mundur supaya gedungnya tetap utuh
    const mundur = kamera.aspect < 1 ? 1.9 : 1;
    kamera.position.set(
      p[0],
      p[1],
      l[2] + (p[2] - l[2]) * (diLuar ? mundur : 1),
    );
    kamera.lookAt(l[0], l[1], l[2]);
    const w = malam
      ? { ...CAHAYA_MALAM, kuat: 0.55, isi: 0.55 }
      : CAHAYA_ALAMI[0];
    tataLangit(d + 3, w, false);
    tataCahaya(w);
    kabut.color.setHex(w.bawah);
  };
  return { scene, tata, kabut, lensa };
};
