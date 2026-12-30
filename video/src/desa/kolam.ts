import * as THREE from "three";
import {
  buatCahaya,
  buatLangit,
  halus,
  jepit,
  kanvas,
  muncul,
  SUASANA,
} from "./alat";
import { buatKit } from "./kit";
import { buatTokoh, type Pose } from "./tokoh";
import { EP1 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP1;

/** Titik yang dilihat kamera (x, y, z) dan jaraknya. */
type Bidik = { x: number; y: number; z: number; jarak: number; tinggi: number };
type Sudut = { mulai: number; dari: Bidik; ke: Bidik; lama?: number };
const Z = 3;
const Z_SAUNG = -7.6;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export const WAKTU_KOLAM = {
  strike: T("e1a3") - 0.55,
  lompat: T("e1a4") - 0.6,
  beku: T("e1hening"),
  jatuh: Selesai("e1k1") + 0.05,
  zum: T("e1zum"),
  akhir: T("e1k2") - 0.6,
};
const W = WAKTU_KOLAM;

export const buatKolam = () => {
  const kit = buatKit();
  const { scene, M, mesh, blendMesh } = kit;
  const { putih, tataLangit } = buatLangit(scene);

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
    c.fillStyle = "#2f9fb4";
    c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 260; i++) {
      c.strokeStyle = i % 3 ? "rgba(255,255,255,.17)" : "rgba(10,80,110,.22)";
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
  const air = mesh(
    new THREE.PlaneGeometry(44, 11).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: airTex }),
    0,
    -0.12,
    -0.4,
  );
  air.castShadow = false;
  // Dermaga tempat tokoh berdiri
  for (let i = 0; i < 26; i++)
    mesh(
      new THREE.BoxGeometry(14, 0.1, 0.46),
      M([0xc08a4e, 0xb47f45, 0xc99457, 0xad7840][(i * 7) % 4]),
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
  [
    [-26, -48, 15, 0x6fa862],
    [2, -56, 20, 0x86b878],
    [26, -50, 16, 0x6a9e5e],
  ].forEach(([x, z, r, c]) =>
    mesh(new THREE.SphereGeometry(r, 28, 18), M(c), x, -r * 0.45, z),
  );
  const tanam = (g: THREE.Group, x: number, z: number) => {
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

  // ---- rakit bambu Pak Kades ----
  const rakit = new THREE.Group();
  for (let i = 0; i < 9; i++)
    mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 1.9, 12).rotateZ(Math.PI / 2),
      M(i % 2 ? 0xd9b765 : 0xc49f4c),
      0,
      0,
      -0.72 + i * 0.18,
      rakit,
    );
  [-0.7, 0.7].forEach((x) =>
    mesh(new THREE.BoxGeometry(0.07, 0.05, 1.6), kayu, x, 0.1, 0, rakit),
  );
  scene.add(rakit);

  // ---- papan larangan ----
  const papan = new THREE.Group();
  scene.add(papan);
  [-0.5, 0.5].forEach((x) =>
    mesh(
      new THREE.CylinderGeometry(0.045, 0.05, 1.3, 8),
      kayu,
      x,
      0.6,
      -0.06,
      papan,
    ),
  );
  const papanTex = kanvas(1024, 720, (c) => {
    c.fillStyle = "#fff6df";
    c.fillRect(0, 0, 1024, 720);
    c.fillStyle = "#e5483b";
    c.fillRect(0, 0, 1024, 270);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "#fff";
    c.font = '800 190px "Baloo 2"';
    c.fillText("DILARANG", 512, 152);
    c.fillStyle = "#2a1408";
    c.font = '800 128px "Baloo 2"';
    c.fillText("BILANG", 512, 366);
    c.fillStyle = "#e5483b";
    c.font = '800 250px "Baloo 2"';
    c.fillText("“LELE”", 512, 580);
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
    new THREE.MeshBasicMaterial({ map: papanTex }),
    tepi,
  ]);
  muka.position.y = 1.5;
  muka.castShadow = true;
  papan.add(muka);

  // ---- lele raksasa: kepala ke +z; kumisnya kembar dengan kumis Pak Kades ----
  const kumisM = M(0x1d1712);
  const kumis = (induk: THREE.Object3D, titik: THREE.Vector3[], r: number) =>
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
  const peciLele = mesh(
    new THREE.CylinderGeometry(0.075, 0.083, 0.075, 24),
    M(0x141414),
    0,
    0.165,
    0.35,
    lele,
  );

  // ---- latar komik untuk zum wajah ----
  const komik = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({
      map: kanvas(1024, 1024, (c) => {
        c.fillStyle = "#ffc21f";
        c.fillRect(0, 0, 1024, 1024);
        for (let i = 0; i < 40; i++) {
          const a = (i / 40) * Math.PI * 2;
          const l = 0.04 + ((i * 7) % 5) * 0.008;
          c.fillStyle = i % 2 ? "#ffe27a" : "#ff9a1f";
          c.beginPath();
          c.moveTo(512, 512);
          c.lineTo(512 + Math.cos(a - l) * 800, 512 + Math.sin(a - l) * 800);
          c.lineTo(512 + Math.cos(a + l) * 800, 512 + Math.sin(a + l) * 800);
          c.fill();
        }
      }),
    }),
  );
  scene.add(komik);

  // ---- bayangan ikan, riak, dan cipratan ----
  const bayang = new THREE.Mesh(
    new THREE.CircleGeometry(1, 30).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      color: 0x0c3a4c,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  );
  bayang.scale.set(0.95, 1, 0.24);
  scene.add(bayang);
  const riak = Array.from({ length: 5 }, () => {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(0.9, 1, 48).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        depthWrite: false,
      }),
    );
    scene.add(m);
    return m;
  });
  const tetesM = new THREE.MeshBasicMaterial({ color: 0xe4f8ff });
  const tetes = Array.from({ length: 130 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.05 + ((i * 7) % 5) * 0.017, 10, 8),
      tetesM,
    );
    const a = i * 2.399;
    const r = 0.5 + ((i * 0.618) % 1) * 1.7;
    m.userData = {
      x: Math.cos(a) * r,
      z: Math.sin(a) * r * 0.5,
      y: 4.2 + ((i * 0.377) % 1) * 4.6,
    };
    scene.add(m);
    return m;
  });

  // ---- tokoh ----
  const asep = buatTokoh(kit, kit.CHIBI.asep, 1);
  const siti = buatTokoh(kit, kit.CHIBI.siti, 2.3);
  const ujang = buatTokoh(kit, kit.CHIBI.ujang, 3.7);
  const kades = buatTokoh(kit, kit.CHIBI.kades, 5.1);
  [asep, siti, ujang, kades].forEach((t) => {
    t.g.scale.setScalar(1.1);
    scene.add(t.g);
  });
  kumis(
    kades.kepala,
    [
      V(0.03, -0.075, 0.335),
      V(0.13, -0.065, 0.35),
      V(0.25, -0.11, 0.33),
      V(0.33, -0.2, 0.3),
      V(0.4, -0.18, 0.28),
    ],
    0.017,
  );

  // ---- joran: batang melengkung dari tangan kiri layar Asep ----
  const batangM = M(0x3a2415);
  const batang = new THREE.Mesh(new THREE.BufferGeometry(), batangM);
  batang.castShadow = true;
  const senar = new THREE.Mesh(
    new THREE.BufferGeometry(),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  );
  const pelampung = new THREE.Group();
  mesh(
    new THREE.SphereGeometry(0.07, 14, 10),
    M(0xe8402f),
    0,
    0.04,
    0,
    pelampung,
  );
  mesh(
    new THREE.SphereGeometry(0.062, 14, 10),
    M(0xffffff),
    0,
    -0.02,
    0,
    pelampung,
  );
  scene.add(batang, senar, pelampung);
  const tangan = new THREE.Vector3();
  const tataJoran = (d: number, tampak: boolean) => {
    [batang, senar, pelampung].forEach((o) => (o.visible = tampak));
    if (!tampak) return;
    asep.g.updateMatrixWorld(true);
    asep.lenganKi.localToWorld(tangan.set(0, -0.3, 0.02));
    const tarik = halus((d - W.strike) / 0.25);
    const g = tarik * Math.sin(d * 31) * 0.05;
    const p = V(-1.0 + tarik * 0.1, -0.1, -0.9);
    p.y -= tarik * 0.2;
    p.x += tarik * Math.sin(d * 9) * 0.22;
    const ujung = V(
      tangan.x - 0.42 + g,
      tangan.y + 1.45 - tarik * 0.5,
      tangan.z - 1.0 - tarik * 0.35,
    );
    const lentur = V(
      tangan.x - 0.12,
      tangan.y + 0.85 + tarik * 0.42,
      tangan.z - 0.3,
    );
    batang.geometry.dispose();
    batang.geometry = new THREE.TubeGeometry(
      new THREE.QuadraticBezierCurve3(tangan.clone(), lentur, ujung),
      20,
      0.02,
      8,
    );
    const kendur = V(
      (ujung.x + p.x) / 2,
      (ujung.y + p.y) / 2 - (1 - tarik) * 0.25,
      (ujung.z + p.z) / 2,
    );
    senar.geometry.dispose();
    senar.geometry = new THREE.TubeGeometry(
      new THREE.QuadraticBezierCurve3(ujung, kendur, p),
      16,
      0.006,
      5,
    );
    pelampung.position.copy(p);
    pelampung.position.y += 0.03 + Math.sin(d * 3) * 0.02;
    pelampung.visible = tarik < 0.5;
  };

  const tataCahaya = buatCahaya(scene);

  // ---- naskah gerak ----
  const gerakAsep: [number, Pose][] = [
    [0, { kiri: [0.95, 0.2], hadap: 0.25, kepala: [0, -0.5, 0.05] }],
    [
      Frasa("e1a1", 1),
      {
        kiri: [0.95, 0.2],
        kanan: [0.7, 0.7],
        hadap: 0.4,
        kepala: [0, 0.2, 0.12],
      },
    ],
    [
      T("e1u1"),
      {
        kiri: [0.95, 0.2],
        hadap: 0.35,
        kepala: [-0.05, 0.25, 0],
        mata: 1.25,
      },
    ],
    [
      T("e1a2") - 0.15,
      { kiri: [0.95, 0.2], hadap: 0.3, kepala: [0.1, -0.7, 0] },
    ],
    [
      T("e1a2") + 0.35,
      {
        kiri: [0.95, 0.2],
        kanan: [0.8, 0.6],
        hadap: 0.4,
        kepala: [0.1, 0.3, 0.1],
      },
    ],
    [
      W.strike,
      {
        kiri: [1.35, 0.1],
        kanan: [1.35, -0.35],
        hadap: -0.25,
        kepala: [-0.1, 0, 0],
        mata: 1.35,
      },
    ],
    [
      Frasa("e1a3", 2),
      {
        kiri: [1.5, 0.05],
        kanan: [1.5, -0.4],
        hadap: -0.1,
        kepala: [-0.12, 0.1, 0.1],
        mata: 1.35,
      },
    ],
    [
      W.lompat + 0.25,
      {
        kiri: [0.2, 2.5],
        kanan: [0.2, 2.5],
        kepala: [-0.18, 0, 0],
        mata: 1.45,
      },
    ],
    [W.zum, { kepala: [-0.05, 0, 0.1], mata: 1.4 }],
    [
      T("e1a5"),
      { kanan: [1.25, 0.35], hadap: 0.45, kepala: [0, 0.2, -0.1], mata: 1.25 },
    ],
    [T("e1u3"), { hadap: 0.35, kepala: [0.05, 0.25, 0.1] }],
    [Selesai("e1u3") - 0.3, { hadap: 0.1, kepala: [0, 0, 0], mata: 1.35 }],
    [
      Selesai("e1k2") + 0.35,
      { kanan: [1.9, -0.45], hadap: 0.2, kepala: [0.3, 0, 0.1] },
    ],
  ];
  const gerakUjang: [number, Pose][] = [
    [0, { hadap: -0.4, kepala: [0, -0.1, 0] }],
    [
      T("e1u1") - 0.1,
      {
        kiri: [2.05, -0.5],
        kanan: [0.4, 1.0],
        hadap: -0.35,
        kepala: [0.12, 0, 0.08],
        mata: 1.3,
      },
    ],
    [
      Frasa("e1u1", 1),
      {
        kiri: [1.3, 0.8],
        kanan: [0.4, 1.0],
        hadap: -0.4,
        kepala: [0.1, -0.5, 0],
        mata: 1.2,
      },
    ],
    [
      T("e1u2") - 0.2,
      { kiri: [2.1, -0.35], hadap: 0, kepala: [0.14, 0, -0.1] },
    ],
    [
      W.lompat,
      { kiri: [0.3, 2.2], kanan: [0.3, 2.2], kepala: [-0.15, 0, 0], mata: 1.4 },
    ],
    [
      T("e1u3") - 0.2,
      { kiri: [2.1, -0.3], hadap: -0.6, kepala: [0.12, -0.2, 0.12] },
    ],
    [Selesai("e1u3") + 0.1, { hadap: -0.3 }],
    [
      Selesai("e1k2") + 0.35,
      {
        kiri: [1.9, -0.4],
        kanan: [1.9, -0.4],
        hadap: -0.2,
        kepala: [0.2, 0, 0],
      },
    ],
  ];
  const gerakSiti: [number, Pose][] = [
    [0, { kiri: [0.9, 0.4], kanan: [0.9, 0.4], hadap: -0.7 }],
    [
      T("e1s1") + 0.1,
      {
        kiri: [0.5, 1.2],
        kanan: [0.5, 1.2],
        hadap: -0.35,
        kepala: [0, -0.2, 0.08],
      },
    ],
    [
      Frasa("e1s1", 1),
      {
        kiri: [1.3, 0.6],
        kanan: [0.3, 1.0],
        hadap: -0.2,
        kepala: [0.1, 0.25, -0.08],
      },
    ],
    [
      W.lompat + 0.1,
      { kiri: [0.3, 2.3], kanan: [0.3, 2.3], kepala: [-0.15, 0, 0], mata: 1.4 },
    ],
    [
      Selesai("e1k2") + 0.35,
      {
        kiri: [1.9, -0.4],
        kanan: [1.9, -0.4],
        hadap: -0.25,
        kepala: [0.2, 0, 0],
      },
    ],
  ];
  const gerakKades: [number, Pose][] = [
    [0, { kiri: [0.1, 0.9], kanan: [0.1, 0.9], hadap: -0.25 }],
    [
      T("e1k1"),
      {
        kiri: [0.1, 0.9],
        kanan: [1.0, 0.5],
        hadap: 0,
        kepala: [0.06, 0, 0.1],
      },
    ],
    [W.zum, { hadap: 0, kepala: [0, 0, 0] }],
    [
      T("e1a5"),
      {
        kiri: [0.1, 0.9],
        kanan: [0.1, 0.9],
        hadap: -0.35,
        kepala: [0, 0, 0.05],
      },
    ],
    [W.akhir, { hadap: 0.15 }],
    [
      T("e1k2"),
      {
        kiri: [0.7, 0.9],
        kanan: [0.7, 0.9],
        hadap: 0.05,
        kepala: [0, 0, 0.12],
      },
    ],
    [Selesai("e1k2") + 0.25, { hadap: 0.35, kepala: [0, 0.35, 0] }],
    [Selesai("e1k2") + 0.95, { hadap: 0, kepala: [0.08, 0, 0], mata: 1.2 }],
  ];

  // ---- kamera ----
  const b = (
    x: number,
    y: number,
    jarak: number,
    z = Z,
    tinggi = 1.5,
  ): Bidik => ({
    x,
    y,
    z,
    jarak,
    tinggi,
  });
  const potongZum = Array.from({ length: 4 }, (_, i) => W.zum + i * 0.42);
  const sudut: Sudut[] = [
    { mulai: 0, dari: b(0, 1.7, 9.5), ke: b(0, 1.5, 6.2), lama: 1.1 },
    {
      mulai: T("e1u1") - 0.1,
      dari: b(0.06, 1.45, 6.3),
      ke: b(0.06, 1.45, 5.9),
    },
    { mulai: T("e1a2") - 0.2, dari: b(-0.5, 1.4, 4.9), ke: b(-0.5, 1.4, 4.6) },
    { mulai: T("e1u2") - 0.2, dari: b(0.55, 1.3, 3.9), ke: b(0.55, 1.28, 3.1) },
    {
      mulai: W.strike,
      dari: b(-0.1, 1.45, 5.4),
      ke: b(0, 1.55, 6.5),
      lama: 0.4,
    },
    { mulai: T("e1s1") - 0.35, dari: b(0.05, 1.5, 6.3), ke: b(0, 1.5, 6) },
    {
      mulai: W.lompat - 0.1,
      dari: b(0, 1.6, 6.4),
      ke: b(0, 1.95, 8.8),
      lama: 0.6,
    },
    {
      mulai: W.beku,
      dari: b(0, 1.95, 8.8),
      ke: b(0, 1.9, 8.2),
    },
    {
      mulai: T("e1k1") - 0.6,
      dari: b(0, 1.45, 5.6, -4.4, 1.6),
      ke: b(0.08, 1.45, 4.9, -4.4, 1.6),
    },
    {
      mulai: W.jatuh,
      dari: b(0, 1.9, 8.2),
      ke: b(0, 1.75, 7.8),
    },
    { mulai: potongZum[0], dari: b(0, 1.36, 2.7), ke: b(0, 1.36, 2.2) },
    { mulai: potongZum[1], dari: b(0, 1.3, 2.4), ke: b(0, 1.27, 1.8) },
    { mulai: potongZum[2], dari: b(0, 1.36, 2.7), ke: b(0, 1.33, 2.1) },
    { mulai: potongZum[3], dari: b(0, 1.36, 2.4), ke: b(0, 1.36, 1.9) },
    { mulai: T("e1a5") - 0.1, dari: b(0, 1.45, 5.7), ke: b(0, 1.45, 5.4) },
    {
      mulai: T("e1u3") - 0.15,
      dari: b(0.08, 1.42, 5.9),
      ke: b(0.08, 1.4, 5.4),
    },
    { mulai: W.akhir, dari: b(0, 1.5, 6.3), ke: b(0, 1.5, 5.9), lama: 1.2 },
    {
      mulai: Selesai("e1k2") + 0.3,
      dari: b(0, 1.5, 5.9),
      ke: b(0, 1.7, 8.2),
      lama: 0.9,
    },
  ];

  const muncul3 = (o: THREE.Object3D, x: number, y: number, z: number) => {
    o.visible = true;
    o.position.set(x, y, z);
  };

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    const lompat = antara(W.lompat, W.zum);
    const beku = antara(W.beku, W.jatuh);
    const dekatKades = antara(T("e1k1") - 0.6, W.jatuh);
    const zum = antara(W.zum, T("e1a5") - 0.1);
    const ke = Math.floor((d - W.zum) / 0.42);
    const akhir = d >= W.akhir;
    const penutup = d >= Selesai("e1k2") + 0.3;
    // Saat hening semua orang membeku: waktu geraknya berhenti.
    const dT = beku ? W.beku : d;
    const mulut = (t: string) =>
      beku || (lompat && d > W.lompat + 0.2)
        ? Math.max(0.8, mulutPada(t, d))
        : mulutPada(t, d);

    [asep, siti, ujang, kades, papan, lele, rakit].forEach(
      (o) => (("g" in o ? o.g : o).visible = false),
    );
    asep.g.rotation.x = 0;

    // Papan larangan: di kiri saat pembukaan, lalu menepi keluar bingkai.
    if (d < T("e1u1") - 0.1) muncul3(papan, 0.62, 0, 2.5);

    if (zum) {
      if (ke === 0 || ke === 3) muncul3(asep.g, 0, 0, Z);
      if (ke === 1) muncul3(kades.g, 0, 0, Z);
    } else if (dekatKades) {
      const k = halus((d - T("e1k1") + 0.7) / 0.95);
      const x = 2.6 - k * 2.35;
      const y = Math.sin(d * 2.2) * 0.02;
      muncul3(kades.g, x, 0.1 + y, -4.4);
      muncul3(rakit, x, y - 0.02, -4.4);
    } else if (akhir) {
      muncul3(kades.g, -0.64, 0, Z);
      if (penutup) {
        const k = halus((d - Selesai("e1k2") - 0.3) / 0.4);
        muncul3(asep.g, -2.3 + k * 0.85, 0, 2.3);
        muncul3(siti.g, 2.4 - k * 0.9, 0, 2.3);
      }
    } else if (d >= T("e1u3") - 0.15) {
      muncul3(asep.g, -0.5, 0, Z);
      muncul3(ujang.g, 0.5, 0, Z);
    } else if (d >= T("e1a5") - 0.1) {
      muncul3(asep.g, -0.58, 0, Z);
      muncul3(kades.g, 0.6, 0, Z);
    } else if (d >= T("e1s1") - 0.35) {
      const k = halus((d - T("e1s1") + 0.35) / 0.5);
      muncul3(asep.g, -0.72, 0, 3.05);
      muncul3(siti.g, 2.3 - k * 1.55, 0, 3.05);
      siti.g.position.y = Math.abs(Math.sin(k * Math.PI * 3)) * 0.12;
      if (d >= W.lompat - 0.1) muncul3(ujang.g, 0, 0, 2.1);
    } else {
      const sorotUjang = antara(T("e1u2") - 0.2, W.strike);
      const sorotAsep = antara(T("e1a2") - 0.2, T("e1u2") - 0.2);
      const awal = d < T("e1u1") - 0.1;
      if (!sorotUjang) muncul3(asep.g, awal ? -0.68 : -0.55, 0, Z);
      if (!sorotAsep && !awal) muncul3(ujang.g, sorotUjang ? 0.55 : 0.6, 0, Z);
    }
    // Terseret tarikan ikan
    if (antara(W.strike, W.lompat)) {
      asep.g.position.x += Math.sin(d * 24) * 0.02;
      asep.g.rotation.x = -0.1 - Math.sin(d * 11) * 0.04;
    }
    if (antara(W.lompat, W.beku))
      [asep, ujang, siti].forEach(
        (t, i) =>
          (t.g.position.y =
            Math.sin(Math.PI * jepit((d - W.lompat - 0.2 - i * 0.05) / 0.4)) *
            0.2),
      );

    asep.pose(dT, gerakAsep, mulut("asep"));
    ujang.pose(dT, gerakUjang, mulut("ujang"));
    siti.pose(dT, gerakSiti, mulut("siti"));
    kades.pose(d, gerakKades, mulutPada("kades", d));
    tataJoran(d, asep.g.visible && d < W.lompat + 0.2);

    // ---- lele ----
    peciLele.visible = akhir;
    lele.rotation.set(0, 0, 0);
    if (lompat && !dekatKades) {
      // Naik, melayang beku di puncak, lalu jatuh begitu Pak Kades selesai bicara.
      const naik = 1 - Math.pow(1 - jepit((d - W.lompat) / 0.85), 2.4);
      const turun = Math.pow(jepit((d - W.jatuh) / 0.5), 2);
      const y = -1.8 + naik * 5.8 - turun * 6.4;
      muncul3(lele, -0.9 + naik * 0.9 + turun * 0.6, y, -1.9);
      lele.scale.setScalar(3.9);
      lele.rotation.set(
        0,
        Math.PI / 2 - 0.45,
        1.15 * (1 - naik) + 0.18 - turun * 1.3,
        "ZYX",
      );
      lele.visible = turun < 1;
    } else if (zum && ke === 2) {
      muncul3(lele, 0, 1.33, 2.1);
      lele.scale.setScalar(1.9);
      lele.rotation.set(0.1, Math.sin(d * 14) * 0.06, 0);
    } else if (akhir) {
      const k = muncul(d, W.akhir + 0.1, 0.5);
      muncul3(lele, 0.66, -1.3 + k * 1.87, 1.27);
      lele.scale.setScalar(2.5);
      const tengok = halus((d - Selesai("e1k2") - 0.25) / 0.25);
      const balik = halus((d - Selesai("e1k2") - 0.95) / 0.25);
      lele.rotation.set(
        -0.6,
        0,
        Math.sin(d * 3) * 0.04 + (tengok - balik) * 0.35,
      );
    }
    const kedip = (d + 0.6) % 2.3 < 0.12 ? 0.12 : 1;
    mata.forEach((m) => (m.scale.y = kedip));

    komik.visible = zum;
    komik.position.set(0, 1.3, 1.9);
    komik.rotation.z = ke * 0.5 + d * 0.3;

    // ---- air ----
    airTex.offset.set(d * 0.012, d * 0.006);
    teratai.forEach((t, i) => {
      t.position.y = -0.1 + Math.sin(d * 1.6 + i) * 0.012;
      t.rotation.y = i + Math.sin(d * 0.5 + i) * 0.1;
    });
    bayang.visible = d < W.lompat;
    const s = d * 0.9;
    bayang.position.set(Math.sin(s) * 1.7, -0.1, -1.6 + Math.cos(s) * 0.7);
    bayang.rotation.y = -s + 0.2;
    if (d >= W.strike) {
      const k = halus((d - W.strike) / 0.4);
      bayang.position.lerp(V(-0.9 + Math.sin(d * 9) * 0.25, -0.1, -1.1), k);
    }
    const semprot = [
      [W.lompat + 0.06, -0.8, -1.9, 1],
      [W.jatuh + 0.42, 0.7, -1.9, 1.25],
      [W.akhir + 0.12, 0.62, 1.5, 0.45],
    ].findLast(([t]) => d >= t);
    // Tetes air ikut membeku di udara saat semua orang terdiam.
    const beda = semprot
      ? (d >= W.beku && d < W.jatuh ? Math.min(d, W.beku) : d) - semprot[0]
      : 9;
    tetes.forEach((m) => {
      const [, x, z, kuat] = semprot ?? [0, 0, 0, 1];
      const { x: vx, y: vy, z: vz } = m.userData;
      const y = -0.1 + vy * Math.sqrt(kuat) * beda - 6.2 * beda * beda;
      m.visible = beda < 1.8 && y > -0.12 && !zum && !dekatKades;
      m.position.set(x + vx * beda * kuat, y, z + vz * beda * kuat);
      m.scale.setScalar(0.6 + 0.6 * kuat);
    });
    riak.forEach((m, i) => {
      const cepat = d >= W.strike ? 1.5 : 0.5;
      const f = (d * cepat + i / 5) % 1;
      const besar = semprot && beda < 2 ? 2.6 : d >= W.strike ? 0.9 : 0.42;
      m.position.set(
        semprot && beda < 2 ? semprot[1] : -0.95,
        -0.095 + i * 0.001,
        semprot && beda < 2 ? semprot[2] : -0.9,
      );
      m.scale.setScalar(0.05 + f * besar);
      (m.material as THREE.MeshBasicMaterial).opacity = (1 - f) * 0.6;
      m.visible = !beku && !zum && (d < W.lompat + 2 || beda < 2);
    });

    const w = SUASANA[1];
    tataLangit(d, w, false);
    tataCahaya(w);

    // Kamera digeser supaya saung di seberang selalu utuh di tengah layar.
    const i = sudut.findLastIndex((x) => d >= x.mulai);
    const sd = sudut[Math.max(0, i)];
    const batas = sudut[i + 1]?.mulai ?? TOTAL_DETIK;
    const k = halus((d - sd.mulai) / (sd.lama ?? batas - sd.mulai));
    const c = (n: keyof Bidik) => sd.dari[n] + (sd.ke[n] - sd.dari[n]) * k;
    const z = c("z");
    const jarak = c("jarak");
    const dalam = z - Z_SAUNG;
    const getar =
      antara(W.lompat, W.beku) || antara(W.jatuh + 0.42, W.jatuh + 0.8)
        ? 0.035
        : 0;
    kamera.position.set(
      (c("x") * (jarak + dalam)) / dalam + Math.sin(d * 77) * getar,
      c("tinggi") + Math.sin(d * 91) * getar,
      z + jarak,
    );
    kamera.lookAt(c("x"), c("y"), z);
  };
  return { scene, tata };
};
