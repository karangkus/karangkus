import * as THREE from "three";
import { poles } from "./alami";
import { kanvas } from "./alat";
import type { Kit } from "./kit";

/** Kursi Terlarang: siapa pun yang duduk di sini otomatis jadi kades. */
export const buatKursiKades = (kit: Kit) => {
  const { scene, M, MT, mesh } = kit;
  // ---- kursi kayu berbantal merah dengan papan larangan ----
  const kursi = new THREE.Group();
  const kayu = MT(0x9a6236, "plank");
  const tua = M(0x6b3f1e);
  [
    [-0.25, -0.2],
    [0.25, -0.2],
    [-0.25, 0.22],
    [0.25, 0.22],
  ].forEach(([x, z]) =>
    mesh(
      new THREE.CylinderGeometry(0.035, 0.03, 0.46, 12),
      tua,
      x,
      0.23,
      z,
      kursi,
    ),
  );
  mesh(new THREE.BoxGeometry(0.62, 0.07, 0.56), kayu, 0, 0.47, 0, kursi);
  const bantal = mesh(
    new THREE.SphereGeometry(0.3, 28, 18),
    M(0xd23f4f),
    0,
    0.53,
    0.02,
    kursi,
  );
  bantal.scale.set(0.95, 0.24, 0.84);
  [-0.27, 0.27].forEach((x) => {
    mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.86, 12),
      tua,
      x,
      0.88,
      -0.24,
      kursi,
    );
    mesh(
      new THREE.SphereGeometry(0.055, 16, 12),
      M(0xf2c230),
      x,
      1.34,
      -0.24,
      kursi,
    );
  });
  const emas = kanvas(512, 320, (c) => {
    c.fillStyle = "#fff6df";
    c.fillRect(0, 0, 512, 320);
    c.strokeStyle = "#e5483b";
    c.lineWidth = 22;
    c.strokeRect(11, 11, 490, 298);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = '800 96px "Baloo 2"';
    c.fillStyle = "#e5483b";
    c.fillText("DILARANG", 256, 112);
    c.fillText("DUDUK!", 256, 222);
  });
  const sandaran = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.36, 0.05), [
    tua,
    tua,
    tua,
    tua,
    new THREE.MeshBasicMaterial({ map: emas }),
    tua,
  ]);
  sandaran.position.set(0, 1.08, -0.23);
  sandaran.castShadow = true;
  kursi.add(sandaran);
  scene.add(kursi);
  poles(kursi);
  sandaran.material[4] = new THREE.MeshBasicMaterial({ map: emas });

  return { kursi, bantal };
};

/** Peci kades yang bisa pindah kepala. */
export const buatPeci = (kit: Kit) => {
  const { scene, M, mesh } = kit;
  const peci = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.29, 0.325, 0.2, 32),
    M(0x1c1a1e),
    0,
    0,
    0,
    peci,
  );
  scene.add(peci);
  poles(peci);
  return peci;
};
