import * as THREE from "three";
import type { Kit } from "./kit";

/** Kerbau menghadap ke +x; kepalanya di `userData.kepala`. `bajak`: lengkap dengan kuk dan mata bajak. */
export const buatKerbau = (kit: Kit, putih: THREE.Material, bajak = true) => {
  const { scene, M, mesh } = kit;
  const kerbau = new THREE.Group();
  const kakiKerbau: THREE.Mesh[] = [];
  {
    const kulit = M(0x5b5563);
    const gelap = M(0x3f3a47);
    const tanduk = M(0xe9dcc0);
    const badan = mesh(
      new THREE.SphereGeometry(0.5, 28, 20),
      kulit,
      0,
      0.88,
      0,
      kerbau,
    );
    badan.scale.set(1.45, 0.86, 0.82);
    const kepala = new THREE.Group();
    kepala.position.set(0.86, 1.08, 0.08);
    kepala.rotation.y = -0.75;
    kerbau.add(kepala);
    kerbau.userData.kepala = kepala;
    const k = mesh(
      new THREE.SphereGeometry(0.3, 24, 18),
      kulit,
      0,
      0,
      0,
      kepala,
    );
    k.scale.set(1.12, 0.95, 0.92);
    const moncong = mesh(
      new THREE.SphereGeometry(0.2, 20, 14),
      M(0x8d8494),
      0.25,
      -0.1,
      0,
      kepala,
    );
    moncong.scale.set(0.95, 0.75, 1.05);
    [-1, 1].forEach((s) => {
      mesh(
        new THREE.SphereGeometry(0.03, 10, 8),
        gelap,
        0.42,
        -0.06,
        s * 0.08,
        kepala,
      );
      const m = mesh(
        new THREE.SphereGeometry(0.055, 14, 10),
        putih,
        0.24,
        0.1,
        s * 0.15,
        kepala,
      );
      m.castShadow = false;
      mesh(
        new THREE.SphereGeometry(0.032, 12, 8),
        gelap,
        0.285,
        0.1,
        s * 0.155,
        kepala,
      );
      const telinga = mesh(
        new THREE.SphereGeometry(0.1, 14, 10),
        kulit,
        -0.06,
        0.1,
        s * 0.36,
        kepala,
      );
      telinga.scale.set(0.5, 0.45, 1.3);
      const kurva = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.2, s * 0.14),
        new THREE.Vector3(-0.08, 0.28, s * 0.36),
        new THREE.Vector3(-0.16, 0.42, s * 0.5),
        new THREE.Vector3(-0.2, 0.58, s * 0.46),
      ]);
      mesh(
        new THREE.TubeGeometry(kurva, 16, 0.045, 10),
        tanduk,
        0,
        0,
        0,
        kepala,
      );
    });
    [
      [-0.45, -0.22],
      [-0.45, 0.22],
      [0.42, -0.22],
      [0.42, 0.22],
    ].forEach(([x, z]) => {
      const g = new THREE.CylinderGeometry(0.1, 0.085, 0.66, 12);
      g.translate(0, -0.3, 0);
      kakiKerbau.push(mesh(g, gelap, x, 0.58, z, kerbau));
    });
    const ekor = mesh(
      new THREE.CylinderGeometry(0.02, 0.03, 0.55, 8),
      gelap,
      -0.74,
      0.78,
      0,
      kerbau,
    );
    ekor.rotation.z = -0.25;
    if (bajak) {
      const kayu = M(0x8a5f30);
      // Kuk, batang tarik, dan mata bajak
      mesh(new THREE.BoxGeometry(0.1, 0.09, 0.9), kayu, 0.42, 1.36, 0, kerbau);
      const batang = mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 1.9, 8),
        kayu,
        -0.5,
        0.9,
        0.46,
        kerbau,
      );
      batang.rotation.z = -1.12;
      const gagang = mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.95, 8),
        kayu,
        -1.42,
        0.55,
        0.46,
        kerbau,
      );
      gagang.rotation.z = 0.3;
      const mata = mesh(
        new THREE.ConeGeometry(0.13, 0.4, 4),
        M(0x9aa0a6),
        -1.24,
        0.02,
        0.46,
        kerbau,
      );
      mata.rotation.z = -2.1;
    }
  }
  scene.add(kerbau);
  return { kerbau, kaki: kakiKerbau };
};
