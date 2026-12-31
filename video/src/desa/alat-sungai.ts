import * as THREE from "three";
import { poles } from "./alami";
import { kanvas } from "./alat";
import { buatMata } from "./hewan-sungai";
import type { Kit } from "./kit";
import { buatBatu } from "./latar-sungai";

/** Perlengkapan seri sungai: tepi, capung, sandal, rakit, batu berwajah, paket, dan pohon. */
export const TEPI = 0.35;

const grup = (kit: Kit) => {
  const g = new THREE.Group();
  kit.scene.add(g);
  return g;
};

/** Tepi sungai tempat warga berdiri; air ada di belakangnya (z < 2). */
export const buatTepi = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.wrapS = rumput.wrapT = THREE.RepeatWrapping;
  rumput.repeat.set(0.35, 0.35);
  const s = new THREE.Shape();
  s.moveTo(-9, -9);
  for (let x = -9; x <= 9; x += 0.25)
    s.lineTo(x, -2 + Math.sin(x * 1.7) * 0.09 + Math.sin(x * 4.1) * 0.04);
  s.lineTo(9, -9);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.7,
    bevelSize: 0.07,
    bevelThickness: 0.07,
    bevelSegments: 5,
    curveSegments: 4,
  });
  geo.rotateX(-Math.PI / 2);
  mesh(
    geo,
    [
      new THREE.MeshLambertMaterial({ color: 0x96c95a, map: rumput }),
      M(0x8a6238),
    ] as unknown as THREE.Material,
    0,
    TEPI - 0.77,
    0,
    g,
  );
  for (let i = 0; i < 26; i++) {
    const t = kit.blendMesh("rumput", null);
    t.position.set(
      -3.2 + ((i * 0.618) % 1) * 6.4,
      TEPI,
      i % 3 ? 2.2 + (i % 4) * 0.08 : 4.3 + (i % 5) * 0.2,
    );
    t.scale.setScalar(0.7 + (i % 4) * 0.12);
    t.rotation.y = i * 2.4;
    g.add(t);
  }
  return g;
};

/** Sandal jepit biru, ujung depan ke +x. */
export const buatSandal = (kit: Kit, warna = 0x2f8fd6, tali = 0xf2c230) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  const s = new THREE.Shape();
  s.moveTo(-0.3, 0);
  s.bezierCurveTo(-0.3, 0.13, -0.1, 0.1, 0.02, 0.1);
  s.bezierCurveTo(0.2, 0.17, 0.33, 0.14, 0.33, 0);
  s.bezierCurveTo(0.33, -0.12, 0.2, -0.15, 0.02, -0.1);
  s.bezierCurveTo(-0.1, -0.1, -0.3, -0.13, -0.3, 0);
  const alas = (t: number, w: number, y: number) =>
    mesh(
      new THREE.ExtrudeGeometry(s, {
        depth: t,
        bevelSize: 0.012,
        bevelThickness: 0.012,
        bevelSegments: 4,
        curveSegments: 18,
      }).rotateX(-Math.PI / 2),
      M(w),
      0,
      y,
      0,
      g,
    );
  alas(0.03, warna, 0);
  alas(0.02, 0xfff6df, 0.045);
  [-1, 1].forEach((k) =>
    mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(
          [
            [0.2, 0.06, 0],
            [0.12, 0.13, k * 0.05],
            [-0.04, 0.07, k * 0.1],
          ].map((t) => new THREE.Vector3(...t)),
        ),
        16,
        0.018,
        10,
      ),
      M(tali),
      0,
      0,
      0,
      g,
    ),
  );
  return g;
};

/** Topi petugas biru bertanda kuning. */
export const buatTopiPetugas = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  mesh(
    new THREE.CylinderGeometry(0.2, 0.16, 0.13, 28),
    M(0x1f3f7a),
    0,
    0.09,
    0,
    g,
  );
  mesh(
    new THREE.CylinderGeometry(0.163, 0.163, 0.05, 28),
    M(0x15233f),
    0,
    0.02,
    0,
    g,
  );
  mesh(
    new THREE.SphereGeometry(0.15, 22, 12),
    M(0x15151a),
    0,
    0,
    0.11,
    g,
  ).scale.set(1, 0.12, 0.8);
  mesh(new THREE.SphereGeometry(0.04, 14, 10), M(0xffd23f), 0, 0.09, 0.175, g);
  return g;
};

/** Capung menghadap +z, ekornya ke belakang; panjang sekitar 0,75. */
export const buatCapung = (kit: Kit, warna = 0xe5483b) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  mesh(new THREE.SphereGeometry(0.095, 22, 16), M(warna), 0, 0, 0, g).scale.set(
    0.95,
    1,
    1.35,
  );
  for (let i = 0; i < 8; i++)
    mesh(
      new THREE.SphereGeometry(0.045 - i * 0.0022, 14, 10),
      M(i % 2 ? 0x7a2018 : warna),
      0,
      0.01 - i * 0.004,
      -0.15 - i * 0.062,
      g,
    ).scale.z = 1.05;
  mesh(new THREE.SphereGeometry(0.075, 20, 14), M(warna), 0, 0.02, 0.17, g);
  [-1, 1].forEach((s) => buatMata(kit, g, s * 0.062, 0.05, 0.2, 0.066));
  const sayap = new THREE.MeshLambertMaterial({
    color: 0xe6fbff,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    emissive: 0x335560,
  });
  [-1, 1].forEach((s) =>
    [0.05, -0.07].forEach((z, i) => {
      const m = mesh(
        new THREE.SphereGeometry(1, 22, 12),
        sayap,
        s * 0.31,
        0.1,
        z - i * 0.03,
        g,
      );
      m.scale.set(0.27, 0.008, 0.062);
      m.rotation.set(0.5, s * (i ? 0.25 : -0.18), s * 0.16);
    }),
  );
  return g;
};

/** Batu bermuka: `lancip` 1 = runcing dan galak, 0 = bulat dan sabar. */
export const buatBatuMuka = (kit: Kit, lancip: number, warna = 0x9c9a92) => {
  const g = grup(kit);
  const { M, mesh } = kit;
  if (lancip > 0.2) {
    const geo = new THREE.IcosahedronGeometry(0.4, lancip > 0.7 ? 0 : 1);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const n = 1 + lancip * 0.24 * Math.sin(x * 23 + y * 31 + z * 17);
      p.setXYZ(i, x * n, y * n * 1.1, z * n);
    }
    geo.computeVertexNormals();
    mesh(
      geo,
      new THREE.MeshLambertMaterial({ color: warna, flatShading: true }),
      0,
      0,
      0,
      g,
    );
  } else g.add(buatBatu(kit, 0.42, 3.3, false, warna));
  const z = lancip > 0.2 ? 0.36 : 0.33;
  [-1, 1].forEach((s) => {
    if (lancip > 0.2)
      buatMata(kit, g, s * 0.13, 0.07, z, 0.085, lancip > 0.7 ? 0x6f6d66 : 0);
    else {
      const m = mesh(
        new THREE.TorusGeometry(0.055, 0.014, 8, 20, Math.PI),
        M(0x2a1a10),
        s * 0.13,
        0.05,
        z + 0.06,
        g,
      );
      m.rotation.z = Math.PI;
    }
  });
  const mulut = mesh(
    new THREE.TorusGeometry(0.075, 0.016, 8, 22, Math.PI),
    M(0x2a1a10),
    0,
    lancip > 0.7 ? -0.15 : -0.05,
    z + 0.055,
    g,
  );
  mulut.rotation.z = lancip > 0.7 ? 0 : Math.PI;
  return g;
};

/** Penampang batang pisang: pelepah melingkar penuh rongga udara. */
const penampang = () =>
  kanvas(1024, 1024, (c) => {
    c.fillStyle = "#cfe08a";
    c.fillRect(0, 0, 1024, 1024);
    c.translate(512, 512);
    [470, 375, 285, 200, 120].forEach((r, n) => {
      c.fillStyle = n % 2 ? "#f3f4c8" : "#e2ecaa";
      c.beginPath();
      c.arc(0, 0, r, 0, 7);
      c.fill();
      c.strokeStyle = "#86a548";
      c.lineWidth = 12;
      c.stroke();
      const j = Math.round(r / 11);
      for (let i = 0; i < j; i++) {
        const a = (i / j) * Math.PI * 2;
        c.save();
        c.rotate(a);
        c.fillStyle = "#6d8a3c";
        c.beginPath();
        c.ellipse(r - 46, 0, 27, (r * 2.05) / j, 0, 0, 7);
        c.fill();
        c.fillStyle = "#dff6f4";
        c.beginPath();
        c.ellipse(r - 46, 0, 20, (r * 1.55) / j, 0, 0, 7);
        c.fill();
        c.restore();
      }
    });
    c.fillStyle = "#fbf9dc";
    c.beginPath();
    c.arc(0, 0, 52, 0, 7);
    c.fill();
  });

/** Batang pisang rebah; ujung terpotong menghadap +z. */
export const buatGedebog = (
  kit: Kit,
  r: number,
  l: number,
  tex = penampang(),
) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  mesh(
    new THREE.CylinderGeometry(r, r, l, 40, 1, true).rotateX(Math.PI / 2),
    M(0xa9c25a),
    0,
    0,
    0,
    g,
  );
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9;
    mesh(
      new THREE.CylinderGeometry(r * 0.1, r * 0.1, l * 0.98, 8).rotateX(
        Math.PI / 2,
      ),
      M(i % 2 ? 0x8fae48 : 0xbdd070),
      Math.cos(a) * r * 0.95,
      Math.sin(a) * r * 0.95,
      0,
      g,
    );
  }
  const m = new THREE.MeshLambertMaterial({ map: tex });
  mesh(new THREE.CircleGeometry(r, 48), m, 0, 0, l / 2 + 0.002, g);
  return g;
};

/** Rakit lima batang pisang, permukaan atasnya di y = 0. */
export const buatRakit = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  const tex = penampang();
  for (let i = 0; i < 7; i++) {
    const b = buatGedebog(kit, 0.17, 1.7, tex);
    b.position.set(-0.99 + i * 0.33, -0.17, 0);
    g.add(b);
  }
  [-0.55, 0.55].forEach((z) =>
    mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 2.4, 14).rotateZ(Math.PI / 2),
      M(0xd9b45a),
      0,
      0.02,
      z,
      g,
    ),
  );
  return g;
};

const teksDi = (
  kit: Kit,
  g: THREE.Group,
  l: number,
  t: number,
  z: number,
  y: number,
  lukis: (c: CanvasRenderingContext2D) => void,
) => {
  const m = kit.mesh(
    new THREE.PlaneGeometry(l, t),
    new THREE.MeshBasicMaterial({
      map: kanvas(600, Math.round((600 * t) / l), (c) => {
        c.textAlign = "center";
        c.textBaseline = "middle";
        lukis(c);
      }),
    }),
    0,
    y,
    z,
    g,
  );
  m.castShadow = false;
};

/** Kardus paket terbuka atau tertutup dengan nama penerimanya. */
export const buatPaket = (kit: Kit, nama: string, buka: boolean) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  const k = M(0xc9955a);
  const [l, t, d] = [0.62, 0.42, 0.46];
  mesh(new THREE.BoxGeometry(l, 0.02, d), k, 0, 0.01, 0, g);
  [-1, 1].forEach((s) => {
    mesh(new THREE.BoxGeometry(l, t, 0.02), k, 0, t / 2, (s * d) / 2, g);
    mesh(new THREE.BoxGeometry(0.02, t, d), k, (s * l) / 2, t / 2, 0, g);
    if (buka) {
      const f = mesh(
        new THREE.BoxGeometry(0.2, 0.015, d),
        M(0xb98448),
        s * (l / 2 + 0.085),
        t - 0.04,
        0,
        g,
      );
      f.rotation.z = -s * 0.5;
    }
  });
  if (!buka) {
    mesh(new THREE.BoxGeometry(l + 0.01, 0.02, d + 0.01), k, 0, t, 0, g);
    mesh(new THREE.BoxGeometry(0.1, 0.025, d + 0.02), M(0xe8d5a8), 0, t, 0, g);
  }
  teksDi(kit, g, 0.5, 0.27, d / 2 + 0.013, 0.2, (c) => {
    c.fillStyle = "#fff6df";
    c.fillRect(0, 0, 600, 324);
    c.fillStyle = "#c9342a";
    c.font = '800 118px "Baloo 2"';
    c.fillText("PAKET", 300, 92);
    c.fillStyle = "#3a1c10";
    c.font = `800 ${nama.length > 6 ? 92 : 128}px "Baloo 2"`;
    c.fillText(nama, 300, 228);
  });
  return g;
};

/** Bungkus jajan plastik yang kusut. */
export const buatBungkus = (kit: Kit, warna = 0xe5483b, teks = "KRIUK") => {
  const g = grup(kit);
  const geo = new THREE.PlaneGeometry(0.26, 0.34, 12, 14);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++)
    p.setZ(
      i,
      Math.cos(p.getX(i) * 11) * 0.035 +
        Math.sin(p.getY(i) * 31 + p.getX(i) * 19) * 0.012,
    );
  geo.computeVertexNormals();
  const m = kit.mesh(
    geo,
    new THREE.MeshLambertMaterial({
      side: THREE.DoubleSide,
      emissive: 0x222222,
      map: kanvas(260, 340, (c) => {
        c.fillStyle = `#${warna.toString(16).padStart(6, "0")}`;
        c.fillRect(0, 0, 260, 340);
        c.fillStyle = "#e9edf0";
        c.fillRect(0, 0, 260, 26);
        c.fillRect(0, 314, 260, 26);
        c.fillStyle = "#ffd23f";
        c.beginPath();
        c.ellipse(130, 170, 112, 62, -0.12, 0, 7);
        c.fill();
        c.fillStyle = "#3a1c10";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = '800 66px "Baloo 2"';
        c.fillText(teks, 130, 176);
      }),
    }),
    0,
    0,
    0,
    g,
  );
  m.castShadow = true;
  return g;
};

/** Tong sampah hijau tanpa tutup. */
export const buatTong = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  mesh(
    new THREE.CylinderGeometry(0.3, 0.24, 0.62, 32, 1, true),
    new THREE.MeshLambertMaterial({ color: 0x2f8f4a, side: THREE.DoubleSide }),
    0,
    0.31,
    0,
    g,
  );
  mesh(
    new THREE.TorusGeometry(0.3, 0.025, 10, 36).rotateX(Math.PI / 2),
    M(0x23703a),
    0,
    0.62,
    0,
    g,
  );
  mesh(
    new THREE.CircleGeometry(0.28, 30).rotateX(-Math.PI / 2),
    M(0x14301c),
    0,
    0.5,
    0,
    g,
  );
  teksDi(kit, g, 0.36, 0.17, 0.3, 0.33, (c) => {
    c.fillStyle = "#fff6df";
    c.fillRect(0, 0, 600, 283);
    c.fillStyle = "#23703a";
    c.font = '800 150px "Baloo 2"';
    c.fillText("SAMPAH", 300, 152);
  });
  return g;
};

/** Jembatan bambu; lantainya di y = 0, membentang searah x. */
export const buatJembatan = (kit: Kit, l = 6) => {
  const { M, MT, mesh } = kit;
  const g = grup(kit);
  for (let i = 0; i < l * 6; i++)
    mesh(
      new THREE.BoxGeometry(0.15, 0.06, 0.85),
      MT(i % 2 ? 0xc9a05a : 0xb98a48, "plank"),
      -l / 2 + i / 6,
      0,
      0,
      g,
    );
  [-0.42, 0.42].forEach((z) => {
    [0.34, 0.66].forEach((y) =>
      mesh(
        new THREE.CylinderGeometry(0.032, 0.032, l, 12).rotateZ(Math.PI / 2),
        M(0xd9b45a),
        0,
        y,
        z,
        g,
      ),
    );
    for (let i = 0; i < 6; i++)
      mesh(
        new THREE.CylinderGeometry(0.045, 0.05, 1.7, 12),
        M(0xa87c3c),
        -l / 2 + 0.5 + i * ((l - 1) / 5),
        -0.12,
        z,
        g,
      );
  });
  return g;
};

/** Gergaji kayu, gagang di titik asal, bilah ke +x. */
export const buatGergaji = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  const s = new THREE.Shape();
  s.moveTo(0, 0.1);
  s.lineTo(0.62, 0.05);
  s.lineTo(0.62, -0.03);
  for (let i = 0; i < 12; i++) {
    s.lineTo(0.62 - i * 0.05 - 0.025, -0.075 - i * 0.002);
    s.lineTo(0.62 - (i + 1) * 0.05, -0.035);
  }
  mesh(
    new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }),
    M(0xcfd6dc),
    0.03,
    0,
    0,
    g,
  );
  mesh(
    new THREE.TorusGeometry(0.085, 0.032, 12, 26),
    M(0xb5713c),
    -0.05,
    0.02,
    0.006,
    g,
  ).scale.y = 1.25;
  return g;
};

/** Tunggul bekas tebangan dengan akar. */
export const buatTunggul = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  mesh(
    new THREE.CylinderGeometry(0.27, 0.36, 0.3, 30),
    M(0x7a5230),
    0,
    0.15,
    0,
    g,
  );
  mesh(
    new THREE.CircleGeometry(0.265, 36).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({
      map: kanvas(256, 256, (c) => {
        c.fillStyle = "#e6c48a";
        c.fillRect(0, 0, 256, 256);
        c.strokeStyle = "#b5854a";
        c.lineWidth = 5;
        for (let r = 14; r < 128; r += 17) {
          c.beginPath();
          c.ellipse(128, 128, r, r * 0.93, 0.4, 0, 7);
          c.stroke();
        }
      }),
    }),
    0,
    0.302,
    0,
    g,
  );
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05 + 0.3;
    const m = mesh(
      new THREE.SphereGeometry(0.12, 16, 12),
      M(0x6b4628),
      Math.cos(a) * 0.36,
      0.04,
      Math.sin(a) * 0.36,
      g,
    );
    m.scale.set(1.9, 0.6, 0.6);
    m.rotation.y = -a;
  }
  return g;
};

/** Bibit pohon setinggi mata kaki. */
export const buatBibit = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  mesh(
    new THREE.SphereGeometry(0.11, 18, 12),
    M(0x7a5230),
    0,
    0,
    0,
    g,
  ).scale.y = 0.45;
  mesh(
    new THREE.CylinderGeometry(0.01, 0.014, 0.2, 8),
    M(0x6f8f3a),
    0,
    0.12,
    0,
    g,
  );
  [
    [-1, 0.15],
    [1, 0.19],
    [-0.6, 0.24],
    [0.6, 0.25],
  ].forEach(([s, y]) => {
    const d = mesh(
      new THREE.SphereGeometry(0.065, 16, 10),
      M(0x6fc04a),
      s * 0.055,
      y,
      0,
      g,
    );
    d.scale.set(1.1, 0.22, 0.6);
    d.rotation.z = s * 0.5;
  });
  return g;
};

/** Sarang kecil dari ranting. */
export const buatSarang = (kit: Kit) => {
  const g = grup(kit);
  for (let i = 0; i < 26; i++) {
    const t = kit.mesh(
      new THREE.TorusGeometry(0.2 + (i % 4) * 0.018, 0.013, 6, 24),
      kit.M([0x8a5a2c, 0xb5803c, 0x6a4320][i % 3]),
      0,
      (i % 6) * 0.022,
      0,
      g,
    );
    t.rotation.set(
      Math.PI / 2 + Math.sin(i * 2.1) * 0.22,
      Math.cos(i * 1.7) * 0.22,
      0,
    );
  }
  return g;
};

/** Jaring bertangkai; tangkai di titik asal, jaringnya di atas. */
export const buatJaring = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 1.2, 12),
    M(0xb5713c),
    0,
    0.3,
    0,
    g,
  );
  mesh(
    new THREE.TorusGeometry(0.24, 0.018, 10, 36),
    M(0x8a5a2c),
    0,
    1.12,
    0,
    g,
  );
  const m = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: true,
    transparent: true,
    opacity: 0.8,
  });
  mesh(
    new THREE.SphereGeometry(0.235, 18, 9, 0, Math.PI),
    m,
    0,
    1.12,
    0,
    g,
  ).castShadow = false;
  return g;
};

/** Rak kayu penuh sandal yang semuanya sebelah. */
export const buatRakSandal = (kit: Kit) => {
  const { MT, mesh } = kit;
  const g = grup(kit);
  const kayu = MT(0xb5803c, "plank");
  [-0.95, 0.95].forEach((x) =>
    mesh(new THREE.BoxGeometry(0.08, 1.9, 0.3), kayu, x, 0.95, 0, g),
  );
  const W = [
    0x2f8fd6, 0xe5483b, 0x3fae5a, 0xf2a03c, 0x9a5ac0, 0xf08ab0, 0x2fb0a8,
  ];
  for (let r = 0; r < 4; r++) {
    mesh(new THREE.BoxGeometry(1.9, 0.05, 0.34), kayu, 0, 0.2 + r * 0.5, 0, g);
    for (let i = 0; i < 5; i++) {
      if (r === 3) break;
      const s = buatSandal(kit, W[(i * 3 + r * 2) % 7], W[(i * 5 + r + 3) % 7]);
      s.scale.setScalar(0.66);
      s.position.set(-0.72 + i * 0.36, 0.44 + r * 0.5, 0.06);
      s.rotation.set(0.25, 0, Math.PI / 2, "XYZ");
      s.rotation.order = "YXZ";
      s.rotation.set(0, -Math.PI / 2, Math.PI / 2);
      g.add(s);
    }
  }
  return g;
};

/** Garis-garis hujan di depan kamera. */
export const buatHujan = (kit: Kit, n = 150) => {
  const g = grup(kit);
  const m = new THREE.MeshBasicMaterial({
    color: 0xd8f2ff,
    transparent: true,
    opacity: 0.6,
  });
  for (let i = 0; i < n; i++) {
    const t = kit.mesh(
      new THREE.CylinderGeometry(0.007, 0.007, 0.34, 5),
      m,
      -2.4 + ((i * 0.618) % 1) * 4.8,
      -0.4 + ((i * 0.7548) % 1) * 5.2,
      1 + ((i * 0.5698) % 1) * 4,
      g,
    );
    t.rotation.z = 0.12;
    t.castShadow = false;
  }
  return g;
};

/** Cincin riak dan percikan bekas pantulan batu. */
export const buatRiak = (kit: Kit) => {
  const g = grup(kit);
  const m = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.85,
  });
  [0.2, 0.34].forEach(
    (r) =>
      (kit.mesh(
        new THREE.TorusGeometry(r, 0.014, 8, 40).rotateX(Math.PI / 2),
        m,
        0,
        0.02,
        0,
        g,
      ).castShadow = false),
  );
  for (let i = 0; i < 9; i++)
    kit.mesh(
      new THREE.SphereGeometry(0.025 + (i % 3) * 0.01, 10, 8),
      m,
      Math.cos(i * 0.7) * 0.16,
      0.1 + (i % 3) * 0.08,
      Math.sin(i * 0.7) * 0.1,
      g,
    ).castShadow = false;
  return g;
};

/** Nampan gorengan. */
export const buatNampan = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  mesh(
    new THREE.CylinderGeometry(0.27, 0.23, 0.04, 32),
    M(0xd8dde2),
    0,
    0,
    0,
    g,
  );
  for (let i = 0; i < 11; i++)
    mesh(
      new THREE.SphereGeometry(0.06, 14, 10),
      M([0xd9963a, 0xc47f2a, 0xe6aa4c][i % 3]),
      Math.cos(i * 2.4) * 0.15 * (i < 8 ? 1 : 0.4),
      i < 8 ? 0.055 : 0.12,
      Math.sin(i * 2.4) * 0.15 * (i < 8 ? 1 : 0.4),
      g,
    ).scale.set(1.25, 0.7, 0.9);
  return g;
};

/** Bantal guling-guling untuk mengungsi. */
export const buatBantalKecil = (kit: Kit, warna = 0x5fa8e0) => {
  const g = grup(kit);
  kit
    .mesh(new THREE.SphereGeometry(0.3, 28, 20), kit.M(warna), 0, 0, 0, g)
    .scale.set(1.15, 0.8, 0.42);
  [-1, 1].forEach((x) =>
    [-1, 1].forEach((y) =>
      kit
        .mesh(
          new THREE.SphereGeometry(0.085, 14, 10),
          kit.M(warna),
          x * 0.26,
          y * 0.16,
          0,
          g,
        )
        .scale.set(1.2, 1, 0.55),
    ),
  );
  poles(g);
  return g;
};

/** Gunting besar untuk memotong pita. */
export const buatGunting = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  [-1, 1].forEach((s) => {
    const b = mesh(
      new THREE.ConeGeometry(0.035, 0.42, 4),
      M(0xd5dbe0),
      s * 0.055,
      0.24,
      0,
      g,
    );
    b.scale.z = 0.35;
    b.rotation.z = -s * 0.25;
    mesh(
      new THREE.TorusGeometry(0.075, 0.022, 10, 24),
      M(0xe5483b),
      s * 0.08,
      -0.05,
      0,
      g,
    );
  });
  return g;
};

/** Pipa periskop kapal selam. */
export const buatPeriskop = (kit: Kit) => {
  const { M, mesh } = kit;
  const g = grup(kit);
  mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 1.3, 24),
    M(0xf2c230),
    0,
    0.65,
    0,
    g,
  );
  mesh(new THREE.SphereGeometry(0.075, 20, 14), M(0xf2c230), 0, 1.3, 0, g);
  mesh(
    new THREE.CylinderGeometry(0.075, 0.1, 0.22, 24).rotateX(Math.PI / 2),
    M(0xf2c230),
    0,
    1.3,
    0.12,
    g,
  );
  mesh(
    new THREE.CircleGeometry(0.085, 24),
    new THREE.MeshBasicMaterial({ color: 0x9fe4f2 }),
    0,
    1.3,
    0.232,
    g,
  );
  return g;
};
