import * as THREE from "three";
import { halus, jepit, kanvas } from "./alat";
import { bidik as b, buatCipratan, buatKamera, taruh, Z } from "./alat-adegan";
import { type Gerak, pemain, telapak } from "./babak";
import { buatIkanKolam } from "./ikan-kolam";
import { buatKit } from "./kit";
import { buatLatarKolam, Z_SAUNG } from "./latar-kolam";
import { SUBSCRIBE } from "../waktu";

const { T, mulutPada, TOTAL_DETIK } = SUBSCRIBE;
export const WAKTU_SUBSCRIBE = {
  tarik: 0.05,
  tiba: 0.5,
  tunjuk: T("subs1") + 0.35,
};
const W = WAKTU_SUBSCRIBE;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Penutup semua episode: Asep menarik joran dan yang tersangkut papan SUBSCRIBE. */
export const buatPenutupSubscribe = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { putih, kabut, tataLatar } = buatLatarKolam(kit);

  // ---- papan yang terpancing; titik nolnya di kail ----
  const papan = new THREE.Group();
  scene.add(papan);
  const tex = kanvas(1400, 480, (c) => {
    c.fillStyle = "#e5372b";
    c.fillRect(0, 0, 1400, 480);
    c.strokeStyle = "#ffffff";
    c.lineWidth = 22;
    c.strokeRect(36, 36, 1328, 408);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = '800 250px "Baloo 2"';
    c.fillStyle = "#ffffff";
    c.fillText("SUBSCRIBE", 700, 262, 1240);
  });
  const tepi = M(0x6b3216);
  const muka = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.6, 0.08), [
    tepi,
    tepi,
    tepi,
    tepi,
    new THREE.MeshBasicMaterial({ map: tex }),
    tepi,
  ]);
  muka.position.y = -0.55;
  muka.castShadow = true;
  papan.add(muka);
  const tali = new THREE.MeshBasicMaterial({ color: 0xfff6df });
  [-1, 1].forEach((s) => {
    const t = mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.66, 8),
      tali,
      s * 0.3,
      -0.125,
      0,
      papan,
    );
    t.rotation.z = s * 1.17;
  });
  // Ikan yang ikut terbawa karena menggigit pinggir papan
  const ikan = buatIkanKolam(kit, putih)(0xf08a3c, 0xffe2b8);
  papan.add(ikan.g);

  // ---- joran ----
  const batang = new THREE.Mesh(new THREE.BufferGeometry(), M(0x3a2415));
  batang.castShadow = true;
  const senar = new THREE.Mesh(new THREE.BufferGeometry(), tali);
  scene.add(batang, senar);
  const tabung = (m: THREE.Mesh, t: THREE.Vector3[], n: number, r: number) => {
    m.geometry.dispose();
    m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(t), n, r, 8);
  };
  const cipratan = buatCipratan(
    scene,
    new THREE.MeshBasicMaterial({ color: 0xe4f8ff }),
    [[W.tarik, 0, 1, 1.1]],
    1.3,
  );

  const asep = pemain(kit, "asep", 1);
  const gerak: Gerak = [
    [
      -1,
      { kanan: [1.3, 0.1], kiri: [1.2, -0.1], kepala: [0.1, 0, 0], mata: 1.3 },
    ],
    [
      W.tarik + 0.1,
      {
        kanan: [1.7, 0.45],
        kiri: [0.5, 0.9],
        kepala: [-0.18, 0, 0],
        mata: 1.5,
      },
    ],
    [
      T("subs1") - 0.05,
      { kanan: [1.5, 0.5], kiri: [0.5, 0.7], kepala: [0, 0, 0.08], mata: 1.1 },
    ],
    [
      W.tunjuk,
      {
        kanan: [1.5, 0.5],
        kiri: [2.5, 0.95],
        kepala: [-0.05, 0, -0.1],
        mata: 1.15,
      },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.7, 6.6), ke: b(0, 1.72, 5.7), lama: 0.7 },
      { mulai: 0.7, dari: b(0, 1.72, 5.7), ke: b(0, 1.72, 5.45) },
    ],
    Z_SAUNG - 20,
    TOTAL_DETIK,
  );
  const tangan = V(0, 0, 0);

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    tataLatar(d);
    asep.pose(d, gerak, mulutPada("asep", d), false);
    const lega = jepit((d - W.tiba) / 0.3);
    taruh(asep.g, 0, Math.abs(Math.sin(d * 6.5)) * 0.035 * lega, Z);

    // Papan melesat dari air di belakang Asep lalu berayun di atas kepalanya
    const k = halus((d - W.tarik) / (W.tiba - W.tarik));
    const ayun = Math.max(0, d - W.tiba);
    const redam = Math.exp(-ayun * 2.2);
    papan.position.set(
      0.02,
      -0.3 + 3.35 * k + Math.sin(ayun * 13) * 0.09 * redam,
      0.9 + 2.15 * k ** 3,
    );
    papan.rotation.z =
      (1 - k) * 0.6 +
      Math.sin(ayun * 7) * 0.16 * redam +
      Math.sin(d * 3) * 0.02;

    taruh(ikan.g, -0.68, -0.98, 0.06);
    ikan.g.rotation.set(-0.5, 0.3, Math.sin(d * 16) * 0.22);

    telapak(asep, true, tangan);
    const ujung = V(0.02, papan.position.y + 0.2, papan.position.z);
    tabung(
      batang,
      [
        tangan.clone(),
        V(tangan.x + 0.5, (tangan.y + ujung.y) / 2 + 0.1, tangan.z - 0.1),
        V(tangan.x + 0.38, ujung.y - 0.12, ujung.z - 0.12),
        ujung,
      ],
      28,
      0.022,
    );
    tabung(senar, [ujung, papan.position.clone()], 2, 0.008);
    cipratan(d);
    tataKamera(d, kamera, d < W.tiba ? 0.02 : 0);
  };
  return { scene, tata, kabut, lensa };
};
