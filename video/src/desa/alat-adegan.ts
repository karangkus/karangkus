import * as THREE from "three";
import { halus, jepit, kanvas } from "./alat";
import type { Kit } from "./kit";
import type { Tokoh } from "./tokoh";

/** Titik yang dilihat kamera (x, y, z), jaraknya, dan tinggi kamera. */
export type Bidik = {
  x: number;
  y: number;
  z: number;
  jarak: number;
  tinggi: number;
};
export type Sudut = { mulai: number; dari: Bidik; ke: Bidik; lama?: number };
export const Z = 3;
export const bidik = (
  x: number,
  y: number,
  jarak: number,
  z = Z,
  tinggi = 1.5,
): Bidik => ({ x, y, z, jarak, tinggi });

/**
 * Kamera yang berpindah menurut daftar sudut. Posisinya digeser supaya benda latar
 * di `zLatar` (saung, warung) selalu utuh di tengah layar.
 */
export const buatKamera = (sudut: Sudut[], zLatar: number, total: number) => {
  const lensa = { jarak: 6 };
  const tataKamera = (
    d: number,
    kamera: THREE.PerspectiveCamera,
    getar = 0,
  ) => {
    const i = sudut.findLastIndex((x) => d >= x.mulai);
    const s = sudut[Math.max(0, i)];
    const batas = sudut[i + 1]?.mulai ?? total;
    const k = halus((d - s.mulai) / (s.lama ?? batas - s.mulai));
    const c = (n: keyof Bidik) => s.dari[n] + (s.ke[n] - s.dari[n]) * k;
    const z = c("z");
    const jarak = c("jarak");
    const dalam = z - zLatar;
    lensa.jarak = jarak;
    kamera.position.set(
      (c("x") * (jarak + dalam)) / dalam + Math.sin(d * 77) * getar,
      c("tinggi") + Math.sin(d * 91) * getar,
      z + jarak,
    );
    kamera.lookAt(c("x"), c("y"), z);
  };
  return { lensa, tataKamera };
};

export type Semprot = [
  mulai: number,
  x: number,
  z: number,
  kuat: number,
  /** tinggi asal semburan, bawaan 0 */
  y?: number,
];

/** Tetes yang menyembur lalu jatuh; hanya semburan terakhir yang tampak. */
export const buatCipratan = (
  scene: THREE.Object3D,
  bahan: THREE.Material,
  daftar: Semprot[],
  besar = 1,
) => {
  const tetes = Array.from({ length: 100 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry((0.035 + ((i * 7) % 5) * 0.013) * besar, 10, 8),
      bahan,
    );
    const a = i * 2.399;
    const r = 0.5 + ((i * 0.7548) % 1) * 1.6;
    m.userData = {
      x: Math.cos(a) * r,
      z: Math.sin(a) * r * 0.6,
      y: 2.2 + ((i * 0.5698) % 1) * 3.6,
    };
    scene.add(m);
    return m;
  });
  return (d: number) => {
    const s = daftar.findLast(([t]) => d >= t);
    tetes.forEach((m) => {
      if (!s) return void (m.visible = false);
      const u = d - s[0];
      const v = m.userData;
      const asal = s[4] ?? 0;
      // Dari mulut: menyembur mendatar ke arah kamera; dari air: ke atas.
      const y = asal + (asal ? v.y * 0.16 : v.y) * s[3] * u - 5.6 * u * u;
      m.visible = u < 1.6 && y > -0.12;
      m.position.set(
        s[1] + v.x * u * s[3] * (asal ? 1.7 : 1),
        y,
        s[2] + (asal ? Math.abs(v.z) * 1.6 : v.z) * u * s[3],
      );
    });
  };
};

/** Papan pengumuman dua tiang; `gambar` melukis mukanya (1024×720). */
export const buatPapan = (
  kit: Kit,
  gambar: (c: CanvasRenderingContext2D) => void,
) => {
  const { M, mesh } = kit;
  const g = new THREE.Group();
  [-0.5, 0.5].forEach((x) =>
    mesh(
      new THREE.CylinderGeometry(0.045, 0.05, 1.3, 8),
      M(0x6b4423),
      x,
      0.6,
      -0.06,
      g,
    ),
  );
  const tex = kanvas(1024, 720, (c) => {
    c.fillStyle = "#fff6df";
    c.fillRect(0, 0, 1024, 720);
    c.textAlign = "center";
    c.textBaseline = "middle";
    gambar(c);
    c.strokeStyle = "#6b3216";
    c.lineWidth = 30;
    c.strokeRect(15, 15, 994, 690);
  });
  const tepi = M(0x6b3216);
  const muka = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1, 0.07), [
    tepi,
    tepi,
    tepi,
    tepi,
    new THREE.MeshBasicMaterial({ map: tex }),
    tepi,
  ]);
  muka.position.y = 1.5;
  muka.castShadow = true;
  g.add(muka);
  kit.scene.add(g);
  return g;
};
export const tulis = (
  c: CanvasRenderingContext2D,
  teks: string,
  y: number,
  px: number,
  warna: string,
) => {
  c.font = `800 ${px}px "Baloo 2"`;
  c.fillStyle = warna;
  c.fillText(teks, 512, y);
};

export const taruh = (o: THREE.Object3D, x: number, y: number, z: number) => {
  o.visible = true;
  o.position.set(x, y, z);
};
export const langkah = (t: Tokoh, d: number, kuat: number) =>
  t.kaki.forEach(
    (k, i) => (k.rotation.x = Math.sin(d * 11 + i * Math.PI) * 0.55 * kuat),
  );
/** Loncat kecil karena kaget: tinggi pada detik `d` bila mulai di `t`. */
export const loncat = (d: number, t: number, tinggi = 0.2, lama = 0.4) =>
  Math.sin(Math.PI * jepit((d - t) / lama)) * tinggi;
