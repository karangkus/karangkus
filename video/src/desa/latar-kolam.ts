import * as THREE from "three";
import {
  buatAngin,
  buatBukit,
  buatGunung,
  buatPantulan,
  CAHAYA_ALAMI,
} from "./alami";
import { buatCahaya, buatLangit, kanvas, type Suasana } from "./alat";
import type { Kit } from "./kit";

export const Z_SAUNG = -7.6;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Malam terang bulan: biru, tetapi muka tokoh tetap terbaca. */
export const CAHAYA_MALAM: Suasana = {
  atas: 0x0c1740,
  bawah: 0x34548c,
  surya: 0xa9c4ff,
  kuat: 0.55,
  langit: 0x8097d6,
  tanah: 0x2f3a5c,
  isi: 0.5,
  lampu: 1,
  arah: [-5, 9, 6],
};

/** Kolam pancing: dermaga, air berpantulan, saung, kebun, dan bukit di seberang. */
export const buatLatarKolam = (kit: Kit) => {
  const { scene, M, MT, mesh, blendMesh } = kit;
  const { putih, pendar, tataLangit } = buatLangit(scene, true);
  // ---- tanah, kolam, dan dermaga kayu ----
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.repeat.set(14, 6);
  mesh(
    new THREE.PlaneGeometry(120, 60).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0x96c95a, map: rumput }),
    0,
    0,
    -35.6,
  );
  const airTex = kanvas(1024, 1024, (c) => {
    c.fillStyle = "#3f8f96";
    c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 260; i++) {
      c.strokeStyle = i % 3 ? "rgba(220,245,245,.09)" : "rgba(10,70,90,.12)";
      c.lineWidth = 3 + (i % 4);
      c.beginPath();
      c.ellipse(
        (i * 197.3) % 1024,
        (i * 331.7) % 1024,
        24 + ((i * 7) % 46),
        5 + (i % 6),
        0,
        0.2,
        2.7,
      );
      c.stroke();
    }
  });
  airTex.wrapS = airTex.wrapT = THREE.RepeatWrapping;
  airTex.repeat.set(5, 2);
  const airTerang = new THREE.MeshLambertMaterial({ map: airTex });
  const airGelap = new THREE.MeshLambertMaterial({
    map: airTex,
    color: 0x7f9fce,
  });
  const air = mesh(
    new THREE.PlaneGeometry(44, 11).rotateX(-Math.PI / 2),
    airTerang,
    0,
    -0.12,
    -0.4,
  );
  air.castShadow = false;
  const pantulan = buatPantulan(44, 11);
  pantulan.mesh.position.set(0, -0.112, -0.4);
  scene.add(pantulan.mesh);
  // Dermaga tempat tokoh berdiri
  for (let i = 0; i < 26; i++)
    mesh(
      new THREE.BoxGeometry(14, 0.1, 0.46),
      MT([0xb98a58, 0xad7e4e, 0xc19463, 0xa27548][(i * 7) % 4], "plank"),
      0,
      -0.05,
      1.75 + i * 0.49,
    );
  const kayu = M(0x6b4423);
  for (let i = 0; i < 7; i++) {
    const x = -4.8 + i * 1.6;
    mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.62, 10), kayu, x, 0.1, 1.48);
    mesh(
      new THREE.CylinderGeometry(0.105, 0.105, 0.06, 10),
      M(0xf2e2bd),
      x,
      0.43,
      1.48,
    );
  }
  // Batu dan bunga di tepi seberang
  for (let i = 0; i < 42; i++)
    mesh(
      new THREE.DodecahedronGeometry(0.2 + ((i * 7) % 5) * 0.045, 0),
      M(i % 3 ? 0xcfc5b0 : 0xb5aa95),
      -9 + i * 0.44,
      -0.02,
      -5.85 + ((i * 13) % 7) * 0.05,
    );
  for (let i = 0; i < 22; i++) {
    const x = (i % 2 ? -1 : 1) * (1.9 + ((i * 7) % 11) * 0.3);
    const z = -6.4 - ((i * 5) % 7) * 0.12;
    mesh(new THREE.IcosahedronGeometry(0.24, 1), M(0x4f9a34), x, 0.14, z);
    mesh(
      new THREE.IcosahedronGeometry(0.12, 0),
      M([0xf3a6c4, 0xffd34d, 0xe8503a, 0xffffff][i % 4]),
      x,
      0.4,
      z + 0.06,
    );
  }
  // Teratai
  const teratai = (
    [
      [-2.6, -2.2, 0.42],
      [-2.0, -2.9, 0.32],
      [2.5, -1.6, 0.4],
      [3.1, -2.4, 0.5],
      [1.9, -4.3, 0.36],
      [-1.6, -4.6, 0.4],
      [-3.4, -0.7, 0.4],
      [2.0, 0.2, 0.3],
    ] as const
  ).map(([x, z, r], i) => {
    const g = new THREE.Group();
    mesh(
      new THREE.CircleGeometry(r, 26, 0.35, 5.6).rotateX(-Math.PI / 2),
      M(i % 2 ? 0x4fa648 : 0x67b853),
      0,
      0,
      0,
      g,
    );
    if (i % 2 === 0)
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2;
        const p = mesh(
          new THREE.SphereGeometry(0.07, 10, 8),
          M(0xffa8cf),
          Math.cos(a) * 0.07,
          0.09,
          Math.sin(a) * 0.07,
          g,
        );
        p.scale.set(0.6, 1.4, 0.6);
        p.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
      }
    g.position.set(x, -0.1, z);
    scene.add(g);
    return g;
  });

  // ---- latar seberang ----
  const saung = blendMesh("saung_kolam", null);
  saung.position.set(0, 0, Z_SAUNG);
  saung.scale.setScalar(0.92);
  scene.add(saung);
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
  const angin = buatAngin();
  const daunGoyang = new Set<THREE.Material>();
  const tanam = (g: THREE.Group, x: number, z: number) => {
    const daun = (g.children[1] as THREE.Mesh).material as THREE.Material;
    if (!daunGoyang.has(daun)) {
      daunGoyang.add(daun);
      angin.goyang(daun, 0.03, 2);
    }
    g.position.set(x, 0, z);
    scene.add(g);
  };
  tanam(kit.RINDANG.obj(1.05, 0), -4.6, -11);
  tanam(kit.MANGGA.obj(1.1, 1), 4.8, -11.4);
  tanam(kit.KELAPA.obj(1.15, 0), -3.1, -10.6);
  tanam(kit.KELAPA.obj(1.05, 1), 3.4, -10.2);
  const rumah = (x: number, z: number, ry: number, d: number, a: number) => {
    const g = new THREE.Group();
    g.add(
      blendMesh("rumah", null),
      blendMesh("rumah_dinding", d),
      blendMesh("rumah_atap", a),
    );
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
  };
  rumah(-9.5, -17, 0.4, 0xe9dcc0, 0xa9502e);
  rumah(9.6, -18, -0.4, 0xdfe7d0, 0xb5532f);

  // ---- malam: bulan, bintang, dan lampu saung ----
  const malam = new THREE.Group();
  const bulan = new THREE.Mesh(
    new THREE.CircleGeometry(2.6, 48),
    new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false }),
  );
  bulan.position.set(5.5, 19, -60);
  const sinar = pendar(0x9db8ff, 20);
  sinar.position.set(5.5, 19, -62);
  malam.add(bulan, sinar);
  const bintangM = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
  for (let i = 0; i < 90; i++) {
    const b = new THREE.Mesh(
      new THREE.CircleGeometry(0.07 + ((i * 7) % 5) * 0.03, 8),
      bintangM,
    );
    b.position.set(
      -26 + ((i * 0.618) % 1) * 52,
      11 + ((i * 0.7548) % 1) * 24,
      -64,
    );
    malam.add(b);
  }
  const lampuSaung = pendar(0xffb347, 3.4);
  lampuSaung.position.set(0, 1.5, Z_SAUNG + 1);
  malam.add(lampuSaung);
  scene.add(malam);

  const tataCahaya = buatCahaya(scene);
  scene.traverse((o) => {
    if (o instanceof THREE.DirectionalLight) o.shadow.radius = 5;
  });
  const kabut = new THREE.Fog(0xffffff, 18, 210);

  /** Air, angin, langit, dan cahaya untuk detik `d`. */
  const tataLatar = (d: number, gelap = false, w?: Suasana) => {
    const c = w ?? (gelap ? CAHAYA_MALAM : CAHAYA_ALAMI[0]);
    tataLangit(d, c, false);
    tataCahaya(c);
    kabut.color.setHex(c.bawah);
    malam.visible = gelap;
    air.material = gelap ? airGelap : airTerang;
    airTex.offset.set(d * 0.012, d * 0.006);
    pantulan.tata(d, 1);
    angin.waktu.value = d;
    teratai.forEach((t, i) => {
      t.position.y = -0.1 + Math.sin(d * 1.6 + i) * 0.012;
      t.rotation.y = i + Math.sin(d * 0.5 + i) * 0.1;
    });
  };
  return { putih, pendar, kabut, tataLatar };
};

/** Kumis melengkung yang meruncing, kiri dan kanan. */
export const buatKumis = (kit: Kit) => {
  const { M, mesh } = kit;
  const kumisM = M(0x1d1712);
  return (induk: THREE.Object3D, titik: THREE.Vector3[], r: number) =>
    [-1, 1].forEach((s) => {
      const t = titik.map((p) => V(p.x * s, p.y, p.z));
      const n = 22;
      const kurva = new THREE.CatmullRomCurve3(t);
      const geo = new THREE.TubeGeometry(kurva, n, r, 8);
      // Meruncing ke ujung
      const pos = geo.attributes.position;
      const pusat = new THREE.Vector3();
      const v = new THREE.Vector3();
      for (let i = 0; i <= n; i++) {
        kurva.getPointAt(i / n, pusat);
        const k = 1 - 0.8 * Math.pow(i / n, 1.6);
        for (let j = 0; j <= 8; j++) {
          const q = i * 9 + j;
          v.fromBufferAttribute(pos, q).sub(pusat).multiplyScalar(k).add(pusat);
          pos.setXYZ(q, v.x, v.y, v.z);
        }
      }
      mesh(geo, kumisM, 0, 0, 0, induk);
    });
};

/** Ikan berkumis raksasa: kepala ke +z. */
export const buatLele = (kit: Kit, putih: THREE.Material) => {
  const { scene, M, mesh, blendMesh } = kit;
  const kumis = buatKumis(kit);
  const lele = new THREE.Group();
  const badan = blendMesh("lele", null);
  badan.scale.set(1.45, 1.55, 1);
  badan.material = new THREE.MeshLambertMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    emissive: 0x2c3a44,
  });
  lele.add(badan);
  scene.add(lele);
  const mata = [-1, 1].map((s) => {
    const g = new THREE.Group();
    const a = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 14), putih);
    const b = new THREE.Mesh(
      new THREE.SphereGeometry(0.02, 14, 10),
      new THREE.MeshBasicMaterial({ color: 0x15100c }),
    );
    b.position.set(s * 0.008, 0.004, 0.022);
    g.add(a, b);
    g.position.set(s * 0.092, 0.095, 0.41);
    lele.add(g);
    return g;
  });
  kumis(
    lele,
    [
      V(0.03, -0.012, 0.5),
      V(0.1, -0.005, 0.52),
      V(0.19, -0.04, 0.5),
      V(0.25, -0.11, 0.47),
      V(0.3, -0.1, 0.45),
    ],
    0.011,
  );
  const senyum = mesh(
    new THREE.TorusGeometry(0.055, 0.009, 8, 24, Math.PI),
    M(0x7a2a26),
    0,
    -0.03,
    0.5,
    lele,
  );
  senyum.rotation.z = Math.PI;
  return { lele, mata, senyum };
};
