import * as THREE from "three";
import { buatAngin, buatBukit, buatGunung } from "./alami";
import { kanvas } from "./alat";
import type { Kit } from "./kit";

export const Z_GARASI = -1.4;

/** Jalan kampung di depan rumah Aki: garasi berpintu gulung, kebun, dan bukit. */
export const buatLatarKampung = (kit: Kit) => {
  const { scene, M, MT, mesh, blendMesh } = kit;
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.repeat.set(14, 14);
  mesh(
    new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0x96c95a, map: rumput }),
    0,
    0,
    0,
  );
  const aspal = kanvas(1024, 512, (c) => {
    c.fillStyle = "#7b7f86";
    c.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 1500; i++) {
      c.fillStyle = i % 2 ? "rgba(40,44,52,.16)" : "rgba(226,230,236,.16)";
      c.beginPath();
      c.arc(
        (i * 197.3) % 1024,
        (i * 89.7 + (i % 13) * 31) % 512,
        1 + (i % 4),
        0,
        7,
      );
      c.fill();
    }
    c.fillStyle = "#e9e3d2";
    c.fillRect(0, 16, 1024, 14);
    c.fillStyle = "#f4efe0";
    c.fillRect(120, 236, 420, 26);
  });
  aspal.wrapS = THREE.RepeatWrapping;
  aspal.repeat.set(10, 1);
  mesh(
    new THREE.PlaneGeometry(44, 6.4).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: aspal }),
    0,
    0.012,
    4.6,
  );
  /** Rumah Aki beserta pagarnya; disembunyikan saat adegan pindah ke jembatan. */
  const depan = new THREE.Group();
  scene.add(depan);
  // Jalan masuk garasi
  mesh(
    new THREE.PlaneGeometry(2.5, 5.4).rotateX(-Math.PI / 2),
    M(0xc9c0ac),
    0,
    0.014,
    -1.2,
    depan,
  );
  // Pagar rendah dan bunga
  const putihKayu = M(0xf6efe0);
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 9; i++)
      mesh(
        new THREE.BoxGeometry(0.11, 0.56, 0.05),
        putihKayu,
        s * (1.62 + i * 0.24),
        0.28,
        1,
        depan,
      );
    [0.2, 0.42].forEach((y) =>
      mesh(
        new THREE.BoxGeometry(2.2, 0.06, 0.04),
        putihKayu,
        s * 2.6,
        y,
        0.96,
        depan,
      ),
    );
    for (let i = 0; i < 8; i++) {
      const x = s * (1.6 + i * 0.27);
      mesh(
        new THREE.IcosahedronGeometry(0.2, 1),
        M(0x4f9a34),
        x,
        0.14,
        0.62,
        depan,
      );
      mesh(
        new THREE.IcosahedronGeometry(0.1, 0),
        M([0xf3a6c4, 0xffd34d, 0xe8503a, 0xffffff][i % 4]),
        x,
        0.36,
        0.68,
        depan,
      );
    }
  });

  // ---- garasi ----
  const L = 2.5;
  const T = 1.95;
  const tembok = M(0xf0dfbd);
  const g = new THREE.Group();
  g.position.z = Z_GARASI;
  depan.add(g);
  [-1, 1].forEach((s) => {
    mesh(
      new THREE.BoxGeometry(0.46, 2.6, 0.24),
      tembok,
      s * (L / 2 + 0.21),
      1.3,
      0,
      g,
    );
    mesh(
      new THREE.BoxGeometry(0.5, 0.36, 0.28),
      M(0xb5764a),
      s * (L / 2 + 0.21),
      0.18,
      0.01,
      g,
    );
  });
  mesh(new THREE.BoxGeometry(L + 0.04, 0.66, 0.24), tembok, 0, 2.27, 0, g);
  // Ruang dalam yang gelap dengan rak piala
  const dalam = M(0x4b3a34);
  mesh(new THREE.BoxGeometry(L + 0.8, 2.6, 0.1), dalam, 0, 1.3, -2.4, g);
  [-1, 1].forEach((s) =>
    mesh(
      new THREE.BoxGeometry(0.1, 2.6, 2.4),
      dalam,
      s * (L / 2 + 0.05),
      1.3,
      -1.2,
      g,
    ),
  );
  mesh(
    new THREE.BoxGeometry(L, 0.05, 0.3),
    MT(0x9a6a3c, "plank"),
    0,
    1.36,
    -2.2,
    g,
  );
  for (let i = 0; i < 7; i++) {
    const x = -0.96 + i * 0.32;
    const emas = M(0xf2c230);
    mesh(
      new THREE.CylinderGeometry(0.05, 0.065, 0.07, 14),
      M(0x3a2a20),
      x,
      1.42,
      -2.16,
      g,
    );
    mesh(
      new THREE.CylinderGeometry(0.075, 0.03, 0.17, 16),
      emas,
      x,
      1.55,
      -2.16,
      g,
    );
    [-1, 1].forEach((s) =>
      mesh(
        new THREE.TorusGeometry(0.034, 0.01, 8, 16),
        emas,
        x + s * 0.08,
        1.57,
        -2.16,
        g,
      ),
    );
  }
  // Atap genting
  const atap = mesh(
    new THREE.BoxGeometry(L + 1.5, 0.12, 3.1),
    MT(0xb5532f, "plank"),
    0,
    2.86,
    -0.9,
    g,
  );
  atap.rotation.x = 0.2;
  for (let i = 0; i < 14; i++) {
    const r = mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 3.12, 10).rotateX(Math.PI / 2),
      M(i % 2 ? 0xa8492a : 0xc05c36),
      -1.95 + i * 0.3,
      2.92,
      -0.9,
      g,
    );
    r.rotation.x = 0.2;
  }
  const papan = kit.woodSign(g, "RUMAH AKI", 0, 2.27, 0.16, 1.7, 0.46);
  papan.position.z = 0.16;

  // Pintu gulung: bilah-bilah yang naik satu per satu
  const bilah = Array.from({ length: 10 }, (_, i) => {
    const m = mesh(
      new THREE.BoxGeometry(L, T / 10 - 0.012, 0.07),
      M(i % 2 ? 0x8fb2c4 : 0x9dc0d2),
      0,
      (i + 0.5) * (T / 10),
      -0.02,
      g,
    );
    m.userData.y = m.position.y;
    return m;
  });
  /** Membuka pintu garasi: 0 tertutup, 1 terbuka. */
  const bukaPintu = (k: number) =>
    bilah.forEach((m) => {
      m.position.y = m.userData.y + k * T;
      m.visible = m.position.y < T + 0.06;
    });

  // ---- jembatan: garis akhir balapan ----
  const jembatan = new THREE.Group();
  scene.add(jembatan);
  mesh(
    new THREE.PlaneGeometry(4.6, 40).rotateX(-Math.PI / 2),
    M(0x4fb3cf),
    0,
    0.02,
    -18.9,
    jembatan,
  );
  const riak = Array.from({ length: 22 }, (_, i) => {
    const m = mesh(
      new THREE.PlaneGeometry(0.5 + (i % 4) * 0.16, 0.05).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0xe4f8ff,
        transparent: true,
        opacity: 0.75,
      }),
      -1.9 + ((i * 0.618) % 1) * 3.8,
      0.035,
      0,
      jembatan,
    );
    m.castShadow = false;
    return m;
  });
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 22; i++) {
      const b = mesh(
        new THREE.IcosahedronGeometry(0.24 + ((i * 5) % 4) * 0.07, 1),
        M([0xb9b2a4, 0xa39c8e, 0xcac3b4][i % 3]),
        s * (2.35 + ((i * 0.37) % 1) * 0.25),
        0.06,
        0.7 - i * 0.55,
        jembatan,
      );
      b.scale.y = 0.7;
    }
  });
  const kayu = MT(0xb5713c, "plank");
  for (let i = 0; i < 9; i++)
    mesh(
      new THREE.CylinderGeometry(0.055, 0.065, 0.86, 12),
      kayu,
      -2.6 + i * 0.65,
      0.43,
      1.25,
      jembatan,
    );
  [0.42, 0.8].forEach((y) =>
    mesh(new THREE.BoxGeometry(5.5, 0.09, 0.08), kayu, 0, y, 1.25, jembatan),
  );
  [-0.98, 0.98].forEach((x) =>
    mesh(
      new THREE.CylinderGeometry(0.07, 0.085, 2.5, 14),
      kayu,
      x,
      1.25,
      1.2,
      jembatan,
    ),
  );
  kit.woodSign(jembatan, "JEMBATAN", 0, 2.42, 1.26, 2.1, 0.5);
  const catur = mesh(
    new THREE.PlaneGeometry(0.5, 6.2).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({
      map: kanvas(128, 1536, (c) => {
        for (let x = 0; x < 4; x++)
          for (let y = 0; y < 48; y++) {
            c.fillStyle = (x + y) % 2 ? "#23201e" : "#fff6df";
            c.fillRect(x * 32, y * 32, 32, 32);
          }
      }),
    }),
    0,
    0.018,
    4.6,
    jembatan,
  );
  catur.castShadow = false;
  /** Menukar tempat: rumah Aki atau jembatan. */
  const diJembatan = (ya: boolean, d: number) => {
    depan.visible = !ya;
    jembatan.visible = ya;
    riak.forEach((m, i) => {
      m.position.z = 0.6 - ((i * 0.7548 + 1 - ((d * 0.06) % 1)) % 1) * 14;
    });
  };

  // ---- latar ----
  const merapi = buatGunung(38, 33, 1.4);
  merapi.position.set(-11, -2, -100);
  const adik = buatGunung(30, 22, 4.1);
  adik.position.set(20, -2, -108);
  scene.add(
    merapi,
    adik,
    buatBukit(-70, 11, 2.2, 0x7fa886, 420),
    buatBukit(-48, 6.2, 5.3, 0x6f9f5c, 460),
    buatBukit(-32, 2.7, 8.1, 0x639a48, 420),
  );
  const rumah = (x: number, z: number, ry: number, d: number, a: number) => {
    const r = new THREE.Group();
    r.add(
      blendMesh("rumah", null),
      blendMesh("rumah_dinding", d),
      blendMesh("rumah_atap", a),
    );
    r.position.set(x, 0, z);
    r.rotation.y = ry;
    scene.add(r);
  };
  rumah(-7.6, -11, 0.4, 0xe9dcc0, 0xa9502e);
  rumah(7.8, -12, -0.4, 0xdfe7d0, 0xb5532f);
  const angin = buatAngin();
  const daunGoyang = new Set<THREE.Material>();
  const tanam = (p: THREE.Group, x: number, z: number) => {
    const daun = (p.children[1] as THREE.Mesh).material as THREE.Material;
    if (!daunGoyang.has(daun)) {
      daunGoyang.add(daun);
      angin.goyang(daun, 0.03, 2);
    }
    p.position.set(x, 0, z);
    scene.add(p);
  };
  tanam(kit.RINDANG.obj(1.05, 0), -4.4, -6.6);
  tanam(kit.MANGGA.obj(1.1, 1), 4.4, -6.8);
  tanam(kit.KELAPA.obj(1.15, 0), -3.1, -7.5);
  tanam(kit.KELAPA.obj(1.05, 1), 3.6, -7);
  return { angin, bukaPintu, diJembatan, depan, jembatan };
};
