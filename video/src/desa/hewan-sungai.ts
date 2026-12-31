import * as THREE from "three";
import { kanvas } from "./alat";
import type { Kit } from "./kit";

/** Mata bulat dengan kelopak marah bila `galak`. Muka ke +z. */
export const buatMata = (
  kit: Kit,
  induk: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  r: number,
  galak = 0,
) => {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  induk.add(g);
  const a = kit.mesh(
    new THREE.SphereGeometry(r, 20, 14),
    new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x555555 }),
    0,
    0,
    0,
    g,
  );
  a.castShadow = false;
  kit.mesh(
    new THREE.SphereGeometry(r * 0.62, 18, 12),
    new THREE.MeshBasicMaterial({ color: 0x15100c }),
    0,
    0,
    r * 0.52,
    g,
  );
  kit.mesh(
    new THREE.SphereGeometry(r * 0.2, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
    r * 0.22,
    r * 0.24,
    r * 1.04,
    g,
  );
  if (galak) {
    const k = kit.mesh(
      new THREE.SphereGeometry(
        r * 1.12,
        20,
        12,
        0,
        Math.PI * 2,
        0,
        Math.PI / 2,
      ),
      kit.M(galak),
      0,
      r * 0.12,
      0,
      g,
    );
    k.rotation.set(0.35, 0, x < 0 ? -0.45 : 0.45);
  }
  return g;
};
const tabung = (titik: number[][], r: number) =>
  new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(titik.map((t) => new THREE.Vector3(...t))),
    20,
    r,
    8,
  );

/** Udang berdiri menghadap +z; tinggi sekitar 0,9. */
export const buatUdang = (kit: Kit, warna = 0xf08a5a, terang = 0xffc9a0) => {
  const { M, mesh, scene } = kit;
  const g = new THREE.Group();
  const kulit = M(warna);
  const pucat = M(terang);
  // Badan beruas melengkung ke belakang lalu ke bawah
  const ruas = [
    [0, 0.52, 0, 0.2],
    [0, 0.38, -0.06, 0.185],
    [0, 0.25, -0.15, 0.165],
    [0, 0.16, -0.27, 0.14],
    [0, 0.13, -0.39, 0.115],
    [0, 0.15, -0.5, 0.09],
  ];
  ruas.forEach(([x, y, z, r], i) => {
    const m = mesh(
      new THREE.SphereGeometry(r, 28, 20),
      i % 2 ? pucat : kulit,
      x,
      y,
      z,
      g,
    );
    m.scale.set(1, 0.86, 0.95);
  });
  [-0.5, 0, 0.5].forEach((a) => {
    const e = mesh(
      new THREE.SphereGeometry(0.1, 16, 10),
      kulit,
      Math.sin(a) * 0.12,
      0.2,
      -0.6,
      g,
    );
    e.scale.set(0.45, 0.16, 1);
    e.rotation.y = -a;
    e.rotation.x = 0.4;
  });
  const kepala = new THREE.Group();
  kepala.position.set(0, 0.66, 0.05);
  g.add(kepala);
  const k = mesh(
    new THREE.SphereGeometry(0.22, 32, 24),
    kulit,
    0,
    0,
    0,
    kepala,
  );
  k.scale.set(1, 0.95, 1.05);
  const cula = mesh(
    new THREE.ConeGeometry(0.045, 0.2, 14),
    kulit,
    0,
    0.2,
    0.12,
    kepala,
  );
  cula.rotation.x = 0.7;
  const mata = [-1, 1].map((s) => {
    mesh(
      tabung(
        [
          [s * 0.1, 0.08, 0.12],
          [s * 0.15, 0.2, 0.17],
        ],
        0.022,
      ),
      kulit,
      0,
      0,
      0,
      kepala,
    );
    return buatMata(kit, kepala, s * 0.155, 0.22, 0.18, 0.085);
  });
  [-1, 1].forEach((s) => {
    mesh(
      tabung(
        [
          [s * 0.06, 0.02, 0.2],
          [s * 0.3, 0.3, 0.36],
          [s * 0.62, 0.42, 0.2],
          [s * 0.85, 0.3, 0],
        ],
        0.009,
      ),
      pucat,
      0,
      0,
      0,
      kepala,
    );
    mesh(
      tabung(
        [
          [s * 0.04, -0.05, 0.21],
          [s * 0.18, -0.04, 0.38],
          [s * 0.36, -0.14, 0.42],
        ],
        0.008,
      ),
      pucat,
      0,
      0,
      0,
      kepala,
    );
    const pipi = mesh(
      new THREE.SphereGeometry(0.035, 12, 8),
      M(0xe8604a),
      s * 0.13,
      -0.05,
      0.185,
      kepala,
    );
    pipi.scale.set(1, 0.7, 0.3);
  });
  const mulut = mesh(
    new THREE.TorusGeometry(0.045, 0.011, 8, 20, Math.PI),
    M(0x6a2a1c),
    0,
    -0.055,
    0.222,
    kepala,
  );
  mulut.rotation.z = Math.PI;
  const tangan = [-1, 1].map((s) => {
    const t = new THREE.Group();
    t.position.set(s * 0.15, 0.5, 0.1);
    g.add(t);
    mesh(
      tabung(
        [
          [0, 0, 0],
          [s * 0.12, -0.05, 0.1],
          [s * 0.12, 0.03, 0.24],
        ],
        0.024,
      ),
      kulit,
      0,
      0,
      0,
      t,
    );
    [-1, 1].forEach((c) => {
      const j = mesh(
        new THREE.SphereGeometry(0.045, 14, 10),
        kulit,
        s * 0.12 + c * 0.024,
        0.06,
        0.28,
        t,
      );
      j.scale.set(0.5, 1, 0.6);
      j.rotation.z = -c * 0.3;
    });
    return t;
  });
  for (let i = 0; i < 3; i++)
    [-1, 1].forEach((s) => {
      mesh(
        tabung(
          [
            [s * 0.1, 0.34 - i * 0.06, -i * 0.08],
            [s * 0.2, 0.2 - i * 0.04, 0.05 - i * 0.09],
            [s * 0.18, 0, 0.06 - i * 0.1],
          ],
          0.015,
        ),
        pucat,
        0,
        0,
        0,
        g,
      );
    });
  scene.add(g);
  return { g, kepala, mata, tangan, mulut };
};

/** Anak capung (nimfa): badan cokelat kehijauan, enam kaki, bakal sayap, mata galak. */
export const buatNimfa = (kit: Kit) => {
  const { M, mesh, scene } = kit;
  const g = new THREE.Group();
  const w = 0x8a7a3a;
  const tua = M(0x6a5c28);
  const kulit = M(w);
  const kepala = mesh(
    new THREE.SphereGeometry(0.24, 32, 22),
    kulit,
    0,
    0.42,
    0.2,
    g,
  );
  kepala.scale.set(1.15, 0.86, 0.85);
  mesh(new THREE.SphereGeometry(0.2, 26, 18), kulit, 0, 0.34, -0.08, g);
  for (let i = 0; i < 6; i++) {
    const r = mesh(
      new THREE.SphereGeometry(0.2 - i * 0.012, 26, 16),
      i % 2 ? tua : kulit,
      0,
      0.3 - i * 0.012,
      -0.28 - i * 0.13,
      g,
    );
    r.scale.set(1.05 - i * 0.07, 0.72, 0.62);
  }
  [-1, 0, 1].forEach((s) => {
    const e = mesh(
      new THREE.ConeGeometry(0.03, 0.2, 10),
      tua,
      s * 0.05,
      0.24,
      -1.1,
      g,
    );
    e.rotation.set(-Math.PI / 2, 0, s * 0.3);
  });
  [-1, 1].forEach((s) => {
    const sayap = mesh(
      new THREE.SphereGeometry(0.16, 18, 12),
      tua,
      s * 0.1,
      0.5,
      -0.27,
      g,
    );
    sayap.scale.set(0.42, 0.22, 1.3);
    sayap.rotation.set(0.15, s * 0.12, 0);
    buatMata(kit, g, s * 0.17, 0.5, 0.31, 0.12, w);
    for (let i = 0; i < 3; i++) {
      const z = 0.12 - i * 0.18;
      mesh(
        tabung(
          [
            [s * 0.12, 0.3, z],
            [s * 0.4, 0.42, z + 0.08 - i * 0.05],
            [s * 0.52, 0.02, z + 0.16 - i * 0.12],
          ],
          0.024,
        ),
        tua,
        0,
        0,
        0,
        g,
      );
    }
    // Rahang penyergap
    const r = mesh(
      new THREE.ConeGeometry(0.035, 0.16, 12),
      M(0xd9c27a),
      s * 0.075,
      0.27,
      0.41,
      g,
    );
    r.rotation.set(1.3, 0, s * 0.6);
  });
  const mulut = mesh(
    new THREE.TorusGeometry(0.06, 0.012, 8, 20, Math.PI),
    M(0x3a2a14),
    0,
    0.31,
    0.4,
    g,
  );
  mulut.rotation.x = -0.15;
  scene.add(g);
  return { g };
};

/** Ikan sungai yang berenang ke arah +x. `buka` 0..1 membuka mulutnya. */
export const buatIkanSungai = (kit: Kit, warna: number, perut: number) => {
  const { M, mesh, scene } = kit;
  const g = new THREE.Group();
  const kulit = M(warna);
  const badan = mesh(new THREE.SphereGeometry(0.4, 40, 28), kulit, 0, 0, 0, g);
  badan.scale.set(1.5, 0.86, 0.62);
  const p = mesh(
    new THREE.SphereGeometry(0.39, 34, 24),
    M(perut),
    0.03,
    -0.06,
    0,
    g,
  );
  p.scale.set(1.42, 0.78, 0.615);
  const sirip = (
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    rz: number,
  ) => {
    const m = mesh(new THREE.SphereGeometry(0.2, 20, 14), kulit, x, y, z, g);
    m.scale.set(sx, sy, 0.16);
    m.rotation.z = rz;
    return m;
  };
  sirip(-0.08, 0.36, 0, 1.4, 0.75, 0.15);
  sirip(-0.78, 0.17, 0, 1.25, 0.55, -0.75);
  sirip(-0.78, -0.17, 0, 1.25, 0.55, 0.75);
  sirip(-0.1, -0.36, 0, 0.9, 0.55, -0.5);
  [-1, 1].forEach((s) => {
    const m = sirip(0.02, -0.08, s * 0.25, 0.8, 0.45, 0.4);
    m.rotation.y = s * 0.5;
    const e = buatMata(kit, g, 0.36, 0.13, s * 0.18, 0.095);
    e.rotation.y = s > 0 ? 0.35 : Math.PI - 0.35;
  });
  const bibir = mesh(
    new THREE.TorusGeometry(0.13, 0.045, 14, 32).rotateY(Math.PI / 2),
    M(0xf6b48a),
    0.56,
    -0.04,
    0,
    g,
  );
  const rongga = mesh(
    new THREE.SphereGeometry(0.13, 22, 16),
    new THREE.MeshBasicMaterial({ color: 0x5a1f1c }),
    0.53,
    -0.04,
    0,
    g,
  );
  rongga.scale.x = 0.35;
  scene.add(g);
  const mulut = (buka: number) => {
    bibir.scale.set(1, 0.45 + buka * 0.95, 0.5 + buka * 0.75);
    bibir.position.x = 0.56 - buka * 0.03;
    rongga.scale.set(
      0.35 + buka * 0.25,
      0.35 + buka * 1.12,
      0.45 + buka * 0.85,
    );
  };
  mulut(0);
  return { g, mulut };
};

/** Burung raja udang: punggung biru, perut jingga, paruh panjang. Muka ke +x. */
export const buatRajaUdang = (kit: Kit) => {
  const { M, mesh, scene } = kit;
  const g = new THREE.Group();
  const biru = M(0x1f8fd6);
  const jingga = M(0xf08a2c);
  const putih = M(0xfffdf4);
  const badan = mesh(
    new THREE.SphereGeometry(0.25, 32, 24),
    biru,
    0,
    0.3,
    0,
    g,
  );
  badan.scale.set(0.92, 1.12, 0.86);
  badan.rotation.z = -0.25;
  const dada = mesh(
    new THREE.SphereGeometry(0.235, 30, 22),
    jingga,
    0.05,
    0.27,
    0,
    g,
  );
  dada.scale.set(0.9, 1.05, 0.85);
  dada.rotation.z = -0.25;
  const kepala = new THREE.Group();
  kepala.position.set(0.06, 0.66, 0);
  g.add(kepala);
  mesh(new THREE.SphereGeometry(0.22, 32, 24), biru, 0, 0, 0, kepala);
  const leher = mesh(
    new THREE.SphereGeometry(0.16, 22, 16),
    putih,
    0.06,
    -0.12,
    0,
    kepala,
  );
  leher.scale.set(1, 0.7, 1.05);
  [-1, 1].forEach((s) => {
    const pipi = mesh(
      new THREE.SphereGeometry(0.1, 18, 12),
      jingga,
      0.08,
      -0.03,
      s * 0.14,
      kepala,
    );
    pipi.scale.set(1.2, 0.7, 0.7);
    const e = buatMata(kit, kepala, 0.1, 0.075, s * 0.165, 0.062);
    e.rotation.y = s > 0 ? 0.5 : Math.PI - 0.5;
    const sayap = mesh(
      new THREE.SphereGeometry(0.21, 24, 16),
      M(0x1670b8),
      -0.05,
      0.3,
      s * 0.19,
      g,
    );
    sayap.scale.set(0.72, 1.12, 0.28);
    sayap.rotation.z = -0.5;
    for (let i = 0; i < 4; i++)
      mesh(
        new THREE.SphereGeometry(0.018, 8, 6),
        M(0x9fe0ff),
        -0.02 - (i % 2) * 0.06,
        0.38 - i * 0.055,
        s * 0.245,
        g,
      );
    mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.1, 8),
      M(0xe5483b),
      0.03,
      0.03,
      s * 0.07,
      g,
    );
  });
  [1, -1].forEach((s) => {
    const paruh = mesh(
      new THREE.ConeGeometry(0.05, 0.42, 16),
      M(s > 0 ? 0x2a2a30 : 0xd9622c),
      0.4,
      -0.01 + s * 0.018,
      0,
      kepala,
    );
    paruh.rotation.z = -Math.PI / 2 + s * 0.05;
    paruh.scale.z = 0.8;
  });
  for (let i = 0; i < 3; i++) {
    const j = mesh(
      new THREE.ConeGeometry(0.035, 0.17, 10),
      biru,
      -0.17 - i * 0.015,
      0.14 - i * 0.075,
      0,
      kepala,
    );
    j.rotation.z = 1.1 + i * 0.25;
  }
  const ekor = mesh(
    new THREE.BoxGeometry(0.2, 0.05, 0.13),
    biru,
    -0.24,
    0.1,
    0,
    g,
  );
  ekor.rotation.z = 0.7;
  // Sayap terbentang, hanya dipakai saat terbang
  const bentang = [-1, 1].map((s) => {
    const m = mesh(
      new THREE.SphereGeometry(0.34, 26, 16),
      M(0x1f8fd6),
      -0.1,
      0.52,
      s * 0.34,
      g,
    );
    m.scale.set(0.7, 0.14, 1.15);
    m.rotation.x = -s * 0.75;
    return m;
  });
  scene.add(g);
  return {
    g,
    kepala,
    terbang: (ya: boolean) => bentang.forEach((m) => (m.visible = ya)),
  };
};

/** Siput kecil, warga pelengkap. */
export const buatSiput = (kit: Kit, warna: number) => {
  const { M, mesh, scene } = kit;
  const g = new THREE.Group();
  const kulit = M(0xe8cf9a);
  const b = mesh(
    new THREE.CapsuleGeometry(0.08, 0.3, 8, 18).rotateX(Math.PI / 2),
    kulit,
    0,
    0.07,
    0,
    g,
  );
  b.scale.y = 0.75;
  mesh(
    new THREE.SphereGeometry(0.2, 28, 20),
    M(warna),
    0,
    0.26,
    -0.1,
    g,
  ).scale.z = 0.8;
  mesh(
    new THREE.TorusGeometry(0.1, 0.028, 10, 26),
    M(0xfff0c8),
    0,
    0.27,
    0.05,
    g,
  );
  mesh(
    new THREE.TorusGeometry(0.035, 0.022, 10, 20),
    M(0xfff0c8),
    0,
    0.27,
    0.06,
    g,
  );
  [-1, 1].forEach((s) => {
    mesh(
      tabung(
        [
          [s * 0.05, 0.1, 0.2],
          [s * 0.08, 0.28, 0.27],
        ],
        0.016,
      ),
      kulit,
      0,
      0,
      0,
      g,
    );
    buatMata(kit, g, s * 0.085, 0.31, 0.275, 0.055);
  });
  scene.add(g);
  return { g };
};

/** Panah lengkung untuk bagan rantai makanan. */
export const buatPanah = (kit: Kit) => {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      transparent: true,
      depthTest: false,
      map: kanvas(256, 256, (c) => {
        c.beginPath();
        c.moveTo(128, 16);
        c.lineTo(228, 126);
        c.lineTo(164, 126);
        c.lineTo(164, 240);
        c.lineTo(92, 240);
        c.lineTo(92, 126);
        c.lineTo(28, 126);
        c.closePath();
        c.fillStyle = "#ffd23f";
        c.strokeStyle = "#3a1c10";
        c.lineWidth = 16;
        c.lineJoin = "round";
        c.stroke();
        c.fill();
      }),
    }),
  );
  kit.scene.add(s);
  return s;
};
