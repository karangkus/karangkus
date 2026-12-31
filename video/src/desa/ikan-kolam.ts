import * as THREE from "three";
import type { Kit } from "./kit";

/** Ikan bulat bermata besar yang mengapung tegak, muka ke +z. */
export const buatIkanKolam = (kit: Kit, putih: THREE.Material) => {
  const { scene, M, mesh } = kit;
  return (warna: number, perut: number) => {
    const g = new THREE.Group();
    const badan = mesh(
      new THREE.SphereGeometry(0.2, 30, 22),
      M(warna),
      0,
      0,
      0,
      g,
    );
    badan.scale.set(0.82, 1.5, 0.9);
    const p = mesh(
      new THREE.SphereGeometry(0.19, 26, 18),
      M(perut),
      0,
      -0.02,
      0.028,
      g,
    );
    p.scale.set(0.74, 1.38, 0.85);
    [-1, 1].forEach((s) => {
      const sirip = mesh(
        new THREE.SphereGeometry(0.1, 16, 12),
        M(warna),
        s * 0.2,
        -0.06,
        0.02,
        g,
      );
      sirip.scale.set(1, 0.6, 0.22);
      sirip.rotation.z = -s * 0.6;
    });
    const punggung = mesh(
      new THREE.SphereGeometry(0.12, 16, 12),
      M(warna),
      0,
      0.02,
      -0.17,
      g,
    );
    punggung.scale.set(0.18, 1.3, 0.9);
    const mata = [-1, 1].map((s) => {
      const m = new THREE.Group();
      m.position.set(s * 0.1, 0.14, 0.125);
      m.rotation.y = s * 0.5;
      g.add(m);
      const a = mesh(
        new THREE.SphereGeometry(0.058, 20, 14),
        putih,
        0,
        0,
        0,
        m,
      );
      a.castShadow = false;
      const h = mesh(
        new THREE.SphereGeometry(0.034, 16, 12),
        new THREE.MeshBasicMaterial({ color: 0x15100c }),
        0,
        0.004,
        0.034,
        m,
      );
      h.castShadow = false;
      return m;
    });
    const bibir = mesh(
      new THREE.TorusGeometry(0.052, 0.02, 12, 28),
      M(0xf6b48a),
      0,
      0.035,
      0.192,
      g,
    );
    const rongga = mesh(
      new THREE.CircleGeometry(0.05, 24),
      new THREE.MeshBasicMaterial({ color: 0x5a1f1c }),
      0,
      0.035,
      0.2,
      g,
    );
    rongga.castShadow = false;
    scene.add(g);
    return { g, mata, bibir, rongga };
  };
};
