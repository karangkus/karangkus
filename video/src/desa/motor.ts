import * as THREE from "three";
import type { Kit } from "./kit";

/** Motor bebek membulat, depannya ke +z; ukurannya sama dengan motor di game. */
export const buatMotor = (kit: Kit, warna: number) => {
  const { M, mesh } = kit;
  const g = new THREE.Group();
  const cat = M(warna);
  const krom = M(0xd8dde2);
  const hitam = M(0x26221f);
  const roda = [-0.62, 0.62].map((z) => {
    const r = new THREE.Group();
    r.position.set(0, 0.3, z);
    g.add(r);
    mesh(new THREE.TorusGeometry(0.235, 0.062, 14, 40), hitam, 0, 0, 0, r);
    mesh(new THREE.TorusGeometry(0.175, 0.014, 8, 36), krom, 0, 0, 0, r);
    mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.13, 16).rotateX(Math.PI / 2),
      krom,
      0,
      0,
      0,
      r,
    );
    for (let i = 0; i < 8; i++) {
      const j = mesh(
        new THREE.CylinderGeometry(0.007, 0.007, 0.35, 6),
        krom,
        0,
        0,
        0,
        r,
      );
      j.rotation.z = (i / 8) * Math.PI;
    }
    r.rotation.y = Math.PI / 2;
    return r;
  });
  const lonjong = (
    m: THREE.Material,
    p: [number, number, number],
    s: [number, number, number],
    rx = 0,
  ) => {
    const o = mesh(new THREE.SphereGeometry(0.5, 30, 20), m, ...p, g);
    o.scale.set(...s);
    o.rotation.x = rx;
    return o;
  };
  // Bodi, tangki, ekor, jok, dan sepatbor
  lonjong(cat, [0, 0.6, 0.05], [0.3, 0.36, 0.9], 0.08);
  lonjong(cat, [0, 0.68, -0.42], [0.25, 0.24, 0.56], 0.22);
  lonjong(cat, [0, 0.72, 0.4], [0.3, 0.52, 0.26], -0.32);
  lonjong(M(0xfff6df), [0, 0.6, 0.06], [0.315, 0.08, 0.72], 0.08);
  lonjong(hitam, [0, 0.79, -0.2], [0.27, 0.13, 0.7], 0.05);
  lonjong(krom, [0, 0.36, 0.05], [0.24, 0.24, 0.34]);
  [-0.62, 0.62].forEach((z) => {
    const s = mesh(
      new THREE.TorusGeometry(0.31, 0.05, 10, 26, Math.PI * 0.8),
      cat,
      0,
      0.3,
      z,
      g,
    );
    s.rotation.set(0, Math.PI / 2, 0);
    s.rotation.z = 0.32;
    s.scale.z = 1.5;
  });
  // Garpu depan, setang, spion, lampu, knalpot
  [-1, 1].forEach((s) => {
    const garpu = mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.72, 10),
      krom,
      s * 0.09,
      0.62,
      0.52,
      g,
    );
    garpu.rotation.x = -0.32;
    const setang = mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.3, 10),
      krom,
      s * 0.16,
      1.02,
      0.36,
      g,
    );
    setang.rotation.z = Math.PI / 2 + s * 0.12;
    mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.13, 12).rotateZ(Math.PI / 2),
      hitam,
      s * 0.35,
      1.04,
      0.35,
      g,
    );
    const batang = mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 0.2, 8),
      hitam,
      s * 0.25,
      1.12,
      0.37,
      g,
    );
    batang.rotation.z = -s * 0.3;
    mesh(
      new THREE.CylinderGeometry(0.058, 0.058, 0.02, 20).rotateX(Math.PI / 2),
      hitam,
      s * 0.29,
      1.22,
      0.37,
      g,
    );
    const tabung = mesh(
      new THREE.CylinderGeometry(0.045, 0.058, 0.6, 16).rotateX(Math.PI / 2),
      krom,
      s * 0.17,
      0.38,
      -0.46,
      g,
    );
    tabung.rotation.x = 0.14;
  });
  lonjong(cat, [0, 0.98, 0.45], [0.26, 0.22, 0.22]);
  mesh(new THREE.SphereGeometry(0.085, 20, 14), M(0xfff3c4), 0, 0.98, 0.53, g);
  mesh(new THREE.SphereGeometry(0.05, 14, 10), M(0xe5483b), 0, 0.72, -0.7, g);
  kit.scene.add(g);
  return { motor: g, roda };
};
