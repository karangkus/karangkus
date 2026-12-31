import * as THREE from "three";
import { poles } from "./alami";
import { jepit, kanvas } from "./alat";
import type { Kit } from "./kit";
import type { Tokoh } from "./tokoh";

/** Itik putih atau cokelat, muka ke +z, tinggi sekitar 0,62. */
export const buatBebek = (kit: Kit, warna: number, benih: number) => {
  const { M, mesh, scene } = kit;
  const g = new THREE.Group();
  const bulu = M(warna);
  const oranye = M(0xf39a2b);
  const badan = new THREE.Group();
  badan.position.y = 0.25;
  g.add(badan);
  mesh(new THREE.SphereGeometry(0.17, 28, 20), bulu, 0, 0, 0, badan).scale.set(
    0.86,
    0.86,
    1.28,
  );
  const ekor = mesh(
    new THREE.ConeGeometry(0.08, 0.2, 16),
    bulu,
    0,
    0.09,
    -0.22,
    badan,
  );
  ekor.rotation.x = -0.9;
  const sayap = [-1, 1].map((s) => {
    const w = mesh(
      new THREE.SphereGeometry(0.12, 20, 14),
      bulu,
      s * 0.135,
      0.02,
      -0.03,
      badan,
    );
    w.scale.set(0.34, 0.72, 1.25);
    return w;
  });
  const leher = new THREE.Group();
  leher.position.set(0, 0.07, 0.13);
  badan.add(leher);
  mesh(
    new THREE.CylinderGeometry(0.056, 0.085, 0.24, 18),
    bulu,
    0,
    0.1,
    0.01,
    leher,
  );
  const kepala = new THREE.Group();
  kepala.position.set(0, 0.25, 0.03);
  leher.add(kepala);
  mesh(new THREE.SphereGeometry(0.1, 24, 18), bulu, 0, 0, 0, kepala);
  const paruh = [0.004, -0.022].map((y, i) => {
    const p = mesh(
      new THREE.SphereGeometry(0.06, 18, 12),
      oranye,
      0,
      y - 0.01,
      0.115,
      kepala,
    );
    p.scale.set(0.95, i ? 0.2 : 0.3, 1.2);
    return p;
  });
  [-1, 1].forEach((s) => {
    const m = mesh(
      new THREE.SphereGeometry(0.026, 14, 10),
      new THREE.MeshBasicMaterial({ color: 0x15100c }),
      s * 0.062,
      0.03,
      0.07,
      kepala,
    );
    const k = mesh(
      new THREE.SphereGeometry(0.009, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
      s * 0.07,
      0.04,
      0.092,
      kepala,
    );
    m.castShadow = k.castShadow = false;
  });
  const kaki = [-1, 1].map((s) => {
    const k = new THREE.Group();
    k.position.set(s * 0.07, 0.15, 0);
    g.add(k);
    mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.14, 8),
      oranye,
      0,
      -0.07,
      0,
      k,
    );
    mesh(
      new THREE.SphereGeometry(0.05, 14, 8),
      oranye,
      0,
      -0.14,
      0.03,
      k,
    ).scale.set(0.9, 0.2, 1.3);
    return k;
  });
  poles(g);
  scene.add(g);
  /** `jalan` 0..1, `makan` 0..1 (leher menunduk), `bunyi` 0..1 (paruh membuka). */
  const tata = (d: number, jalan: number, makan: number, bunyi: number) => {
    const f = d * 13 + benih * 2.1;
    badan.rotation.z = Math.sin(f) * 0.13 * jalan;
    badan.position.y = 0.25 + Math.abs(Math.cos(f)) * 0.018 * jalan;
    kaki.forEach(
      (k, i) => (k.rotation.x = Math.sin(f + i * Math.PI) * 0.7 * jalan),
    );
    leher.rotation.x =
      0.04 * Math.sin(d * 2.2 + benih) +
      makan * (1.75 + 0.22 * Math.sin(d * 15 + benih));
    kepala.rotation.x = -makan * 0.5 - bunyi * 0.35;
    kepala.rotation.y = (1 - makan) * 0.16 * Math.sin(d * 1.7 + benih * 3);
    paruh[0].rotation.x = -bunyi * 0.35;
    paruh[1].rotation.x = bunyi * 0.55;
    sayap.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * bunyi * 0.8));
  };
  return { g, kepala, leher, tata };
};

const GEO_PISANG = (() => {
  const kurva = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.02, 0.12),
    new THREE.Vector3(0, 0.14, 0.17),
  );
  const g = new THREE.TubeGeometry(kurva, 12, 0.031, 10);
  // Meruncing di kedua ujung
  const p = g.attributes.position;
  const pusat = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i <= 12; i++) {
    kurva.getPointAt(i / 12, pusat);
    const k = Math.min(1, 0.35 + Math.sin((Math.PI * i) / 12) * 1.1);
    for (let j = 0; j <= 10; j++) {
      const q = i * 11 + j;
      v.fromBufferAttribute(p, q).sub(pusat).multiplyScalar(k).add(pusat);
      p.setXYZ(q, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return g;
})();

/** Setandan pisang menggantung ke bawah dari titik asalnya. */
export const buatTandan = (kit: Kit, warna = 0xf2c230) => {
  const { M, mesh } = kit;
  const g = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.028, 0.034, 0.86, 10),
    M(0x7d9a45),
    0,
    -0.4,
    0,
    g,
  );
  for (let r = 0; r < 5; r++)
    for (let i = 0; i < 9; i++) {
      const s = new THREE.Group();
      s.position.y = -0.16 - r * 0.125;
      s.rotation.y = (i / 9) * Math.PI * 2 + r * 0.35;
      const b = mesh(GEO_PISANG, M(warna), 0, 0, 0.02, s);
      b.scale.setScalar(1.08 - r * 0.07);
      g.add(s);
    }
  const jantung = mesh(
    new THREE.SphereGeometry(0.085, 20, 16),
    M(0x7b2f4a),
    0,
    -0.9,
    0,
    g,
  );
  jantung.scale.set(0.85, 1.5, 0.85);
  return g;
};

/** Pohon pisang; poros di pangkal supaya bisa direbahkan. `umur` 0 segar, 1 tua. */
export const buatPohonPisang = (kit: Kit, umur: number, benih = 0) => {
  const { M, mesh, scene } = kit;
  const g = new THREE.Group();
  const batang = kanvas(256, 512, (c) => {
    c.fillStyle = umur ? "#a9a058" : "#93ad4c";
    c.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 46; i++) {
      c.fillStyle = i % 3 ? "rgba(96,70,34,.22)" : "rgba(226,232,160,.28)";
      const w = 5 + ((i * 7) % 16);
      c.fillRect((i * 59.3) % 256, (i * 97) % 300, w, 180 + ((i * 41) % 240));
    }
  });
  mesh(
    new THREE.CylinderGeometry(0.115, 0.185, 2, 26),
    new THREE.MeshLambertMaterial({ map: batang }),
    0,
    1,
    0,
    g,
  );
  mesh(
    new THREE.SphereGeometry(0.2, 22, 14),
    M(umur ? 0x8a7a45 : 0x7f9a44),
    0,
    0.03,
    0,
    g,
  ).scale.y = 0.6;
  const daunTex = kanvas(512, 128, (c) => {
    c.fillStyle = umur ? "#8fa83c" : "#5fae3a";
    c.fillRect(0, 0, 512, 128);
    for (let i = 0; i < 64; i++) {
      c.strokeStyle = i % 2 ? "rgba(30,80,20,.22)" : "rgba(220,245,150,.24)";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(i * 8, 64);
      c.lineTo(i * 8 + 14, i % 4 < 2 ? 0 : 128);
      c.stroke();
    }
    c.fillStyle = "#cfe08a";
    c.fillRect(0, 58, 512, 11);
    if (umur) {
      c.fillStyle = "rgba(176,128,48,.6)";
      c.fillRect(0, 0, 512, 16);
      c.fillRect(0, 112, 512, 16);
      c.fillRect(420, 0, 92, 128);
    }
  });
  const daunM = new THREE.MeshLambertMaterial({
    map: daunTex,
    side: THREE.DoubleSide,
  });
  const daun = Array.from({ length: 9 }, (_, i) => {
    const L = 1.25 + ((i * 0.37) % 1) * 0.35;
    const geo = new THREE.PlaneGeometry(1, 1, 18, 4);
    const p = geo.attributes.position;
    const tegak = 0.95 - (i % 3) * 0.28 - umur * 0.25;
    for (let k = 0; k < p.count; k++) {
      const u = p.getX(k) + 0.5;
      const w = p.getY(k);
      const lebar = 0.46 * Math.pow(Math.sin(Math.PI * (0.06 + 0.92 * u)), 0.6);
      const y = tegak * u * L - (1.15 + umur * 0.35) * u * u * L * 0.62;
      p.setXYZ(k, u * L * 0.86, y + Math.abs(w) * 0.12, w * lebar);
    }
    geo.computeVertexNormals();
    const poros = new THREE.Group();
    poros.position.y = 1.96;
    poros.rotation.y = i * 2.399 + benih;
    mesh(geo, daunM, 0, 0, 0, poros);
    g.add(poros);
    return poros;
  });
  scene.add(g);
  const tata = (d: number) =>
    daun.forEach(
      (p, i) => (p.rotation.z = Math.sin(d * 1.5 + i * 1.3) * 0.035),
    );
  return { g, tata };
};

/** Gundukan jerami: ribuan batang tipis di atas kubah. */
export const buatGunungJerami = (kit: Kit, r: number, tinggi: number) => {
  const { M, mesh, scene } = kit;
  const g = new THREE.Group();
  const kubah = mesh(
    new THREE.SphereGeometry(1, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2),
    M(0xc79f4c),
    0,
    0,
    0,
    g,
  );
  kubah.scale.set(r * 0.95, tinggi * 0.95, r * 0.8);
  const n = 720;
  const batang = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.011, 0.014, 0.44, 5),
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    n,
  );
  const o = new THREE.Object3D();
  const w = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const v = (i + 0.5) / n;
    const a = i * 2.399;
    const s = Math.sqrt(1 - v * v);
    o.position.set(
      Math.cos(a) * s * r,
      Math.max(0.02, v * tinggi),
      Math.sin(a) * s * r * 0.84,
    );
    o.rotation.set(
      1.25 + Math.sin(i * 1.7) * 0.5,
      a + Math.sin(i * 3.1) * 0.9,
      Math.cos(i * 2.3) * 0.8,
    );
    o.updateMatrix();
    batang.setMatrixAt(i, o.matrix);
    batang.setColorAt(
      i,
      w.setHex([0xe6c56e, 0xd8b258, 0xf0d688, 0xcaa04a][i % 4]),
    );
  }
  batang.castShadow = batang.receiveShadow = true;
  batang.frustumCulled = false;
  g.add(batang);
  scene.add(g);
  return g;
};

/** Seringai bergigi yang ditempel di muka; atur lebarnya lewat `tata(k)`. */
export const buatSeringai = (t: Tokoh) => {
  const tex = kanvas(512, 256, (c) => {
    const bulan = () => {
      c.beginPath();
      c.moveTo(24, 40);
      c.quadraticCurveTo(256, 118, 488, 40);
      c.quadraticCurveTo(440, 232, 256, 236);
      c.quadraticCurveTo(72, 232, 24, 40);
      c.closePath();
    };
    bulan();
    c.fillStyle = "#fffdf4";
    c.fill();
    c.save();
    c.clip();
    c.strokeStyle = "rgba(60,30,24,.55)";
    c.lineWidth = 7;
    for (let i = 1; i < 9; i++) {
      c.beginPath();
      c.moveTo(24 + i * 52, 0);
      c.lineTo(76 + i * 40, 256);
      c.stroke();
    }
    c.beginPath();
    c.moveTo(20, 130);
    c.quadraticCurveTo(256, 196, 492, 130);
    c.stroke();
    c.restore();
    bulan();
    c.strokeStyle = "#4a1c16";
    c.lineWidth = 17;
    c.lineJoin = "round";
    c.stroke();
  });
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(
      0.356,
      30,
      12,
      Math.PI / 2 - 0.62,
      1.24,
      Math.PI * 0.515,
      Math.PI * 0.2,
    ),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true }),
  );
  t.kepala.add(m);
  m.visible = false;
  return (k: number) => {
    m.visible = k > 0.02;
    m.scale.set(Math.max(0.05, Math.min(1.02, 0.35 + k * 0.65)), 1, 1);
  };
};

/** Huruf Z yang melayang dari orang tidur. */
export const buatZzz = (kit: Kit, n = 4) => {
  const map = kanvas(128, 128, (c) => {
    c.font = '800 118px "Baloo 2"';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineWidth = 16;
    c.lineJoin = "round";
    c.strokeStyle = "#1c120c";
    c.strokeText("Z", 64, 72);
    c.fillStyle = "#fff";
    c.fillText("Z", 64, 72);
  });
  const s = Array.from({ length: n }, () => {
    const o = new THREE.Sprite(
      new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false }),
    );
    kit.scene.add(o);
    return o;
  });
  return (d: number, ya: boolean, x: number, y: number, z: number, arah = 1) =>
    s.forEach((o, i) => {
      const f = (d * 0.45 + i / n) % 1;
      o.visible = ya;
      o.position.set(
        x + arah * f * 0.35 + Math.sin(f * 7) * 0.05,
        y + f * 0.8,
        z,
      );
      o.scale.setScalar(0.12 + f * 0.2);
      o.material.opacity = Math.sin(Math.PI * jepit(f)) ** 0.6;
    });
};
