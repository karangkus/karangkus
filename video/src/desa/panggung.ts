import * as THREE from "three";
import { buatKit } from "./kit";
import { buatTokoh, type Pose } from "./tokoh";
import { Frasa, mulutPada, Selesai, T, TOTAL_DETIK } from "../waktu";

const jepit = (v: number) => Math.min(1, Math.max(0, v));
const halus = (v: number) => {
  const k = jepit(v);
  return k * k * (3 - 2 * k);
};
/** Muncul memantul: 0 -> 1 */
const muncul = (d: number, t: number, lama = 0.35) => {
  const k = jepit((d - t) / lama);
  return k <= 0 ? 0 : 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);
};

type V = [number, number, number];
/** Satu sudut kamera; bergerak pelan dari `dari` ke `ke` selama sudut itu tampil. */
type Sudut = { mulai: number; dari: [V, V]; ke: [V, V]; lama?: number };

const SANDAL = [
  0xe5483b, 0x2b7fbd, 0xf2c230, 0x34a853, 0xe67e22, 0x8e44ad, 0x1abc9c,
];

export const buatPanggung = () => {
  const kit = buatKit();
  const { scene, M, MT, mesh, blendMesh } = kit;

  // ---- tanah, jalan, langit ----
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.repeat.set(9, 9);
  mesh(
    new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0x9cc860, map: rumput }),
    0,
    0,
    0,
  );
  mesh(
    new THREE.PlaneGeometry(60, 4.6).rotateX(-Math.PI / 2),
    M(0xd9c090),
    0,
    0.012,
    4.6,
  );
  [2.3, 6.9].forEach((z) => {
    for (let i = 0; i < 46; i++)
      mesh(
        new THREE.DodecahedronGeometry(0.13 + ((i * 7) % 5) * 0.025, 0),
        M(i % 3 ? 0xcfc5b0 : 0xb5aa95),
        -14 + i * 0.63,
        0.05,
        z + ((i * 13) % 7) * 0.03,
      );
  });
  [
    [-30, -42, 15, 0x7fb069],
    [-4, -50, 20, 0x8fbf7f],
    [24, -44, 16, 0x79a866],
  ].forEach(([x, z, r, c]) =>
    mesh(new THREE.SphereGeometry(r, 28, 18), M(c), x, -r * 0.45, z),
  );
  const awan: THREE.Group[] = [];
  const putih = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [
    [-9, 13, -30, 1.5],
    [7, 15.5, -32, 1.9],
    [15, 11, -28, 1.2],
  ].forEach(([x, y, z, s]) => {
    const a = new THREE.Group();
    [
      [0, 0, 1],
      [1.1, -0.15, 0.75],
      [-1.1, -0.2, 0.7],
      [0.4, 0.4, 0.7],
    ].forEach(([dx, dy, r]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), putih);
      m.position.set(dx, dy, 0);
      a.add(m);
    });
    a.position.set(x, y, z);
    a.scale.setScalar(s);
    scene.add(a);
    awan.push(a);
  });

  // ---- kampung ----
  const warung = new THREE.Group();
  scene.add(warung);
  warung.add(blendMesh("pondok_warung", null));
  const papanLama = kit.woodSign(
    warung,
    "WARUNG BU SITI",
    0,
    2.18,
    2.32,
    3,
    0.62,
  );
  const papanBaru = kit.woodSign(
    warung,
    "TOKO SANDAL BU SITI",
    0,
    2.18,
    2.36,
    3.5,
    0.72,
  );
  const rumah = (
    x: number,
    z: number,
    ry: number,
    dinding: number,
    atap: number,
  ) => {
    const g = new THREE.Group();
    g.add(
      blendMesh("rumah", null),
      blendMesh("rumah_dinding", dinding),
      blendMesh("rumah_atap", atap),
    );
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
  };
  rumah(-8.2, -3.5, 0.35, 0xe9dcc0, 0xa9502e);
  rumah(8.4, -4, -0.3, 0xdfe7d0, 0xb5532f);
  rumah(-1, -14, 0, 0xf3dfd2, 0x9c4426);
  const saung = blendMesh("saung_kolam", null);
  saung.position.set(6, 0, 0.6);
  saung.rotation.y = -0.4;
  scene.add(saung);
  const tanam = (g: THREE.Group, x: number, z: number) => {
    g.position.set(x, 0, z);
    scene.add(g);
  };
  tanam(kit.RINDANG.obj(1.1, 0), -4.6, -3.6);
  tanam(kit.MANGGA.obj(1, 1), 4.7, -3.8);
  tanam(kit.KELAPA.obj(1, 0), -4.4, 0.4);
  tanam(kit.KELAPA.obj(1.1, 1), 11, -1);
  tanam(kit.RINDANG.obj(1.2, 1), -13, -7);
  const motor = kit.makeMoto(0xd94b3d);
  motor.position.set(-2.95, 0, 2.6);
  motor.rotation.y = 0.9;
  motor.scale.setScalar(1.15);
  scene.add(motor);
  for (let i = 0; i < 16; i++) {
    const x = i < 8 ? -3.9 - (i % 4) * 0.45 : 2.6 + (i % 4) * 0.45;
    const z = 1.2 + ((i * 5) % 3) * 0.35;
    mesh(new THREE.IcosahedronGeometry(0.2, 0), M(0x4f9a34), x, 0.13, z);
    mesh(
      new THREE.IcosahedronGeometry(0.11, 0),
      M([0xf3a6c4, 0xffd34d, 0xe8503a, 0xffffff][i % 4]),
      x,
      0.33,
      z + 0.04,
    );
  }

  // ---- papan aturan (babak 2) ----
  const aturan = new THREE.Group();
  aturan.position.set(0, 0, 3.0);
  scene.add(aturan);
  mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8),
    M(0x6b4423),
    0,
    0.75,
    -0.05,
    aturan,
  );
  kit.woodSign(aturan, "BOLEH NGUTANG", 0, 1.42, 0, 1.25, 0.32);
  kit.woodSign(aturan, "JAMINAN: SANDAL", 0, 1.03, 0, 1.25, 0.32);

  // ---- rak sandal (babak 3) ----
  const pasang = (warna: number) => {
    const g = new THREE.Group();
    [-0.085, 0.085].forEach((x) => {
      const alas = mesh(
        new THREE.SphereGeometry(0.1, 16, 8),
        M(warna),
        x,
        0.02,
        0,
        g,
      );
      alas.scale.set(0.72, 0.2, 1.45);
      // Tali jepit berbentuk V
      [-1, 1].forEach((sisi) => {
        const tali = mesh(
          new THREE.CylinderGeometry(0.011, 0.011, 0.12, 6),
          M(0xfffaf0),
          x + sisi * 0.027,
          0.05,
          -0.02,
          g,
        );
        tali.rotation.set(Math.PI / 2, 0, sisi * 0.5);
      });
    });
    return g;
  };
  const rak = new THREE.Group();
  rak.position.set(1.12, 0, 2.75);
  rak.scale.set(0.85, 1, 1);
  scene.add(rak);
  [0.32, 0.72, 1.12].forEach((y) => {
    const p = mesh(
      new THREE.BoxGeometry(1.5, 0.05, 0.34),
      MT(0xb88a52, "plank"),
      0,
      y,
      0,
      rak,
    );
    p.rotation.x = 0.28;
  });
  [-0.72, 0.72].forEach((x) =>
    mesh(
      new THREE.BoxGeometry(0.06, 1.3, 0.3),
      M(0x7a5a30),
      x,
      0.65,
      -0.03,
      rak,
    ),
  );
  const jajar = SANDAL.map((c, i) => {
    const s = pasang(c);
    const baris = i < 3 ? 1.12 : i < 5 ? 0.72 : 0.32;
    const kolom = i < 3 ? (i - 1) * 0.45 : (((i - 3) % 2) - 0.5) * 0.55;
    s.position.set(kolom, baris + 0.12, 0.04);
    s.rotation.x = 1.0;
    s.scale.setScalar(1.25);
    rak.add(s);
    return s;
  });

  // ---- khayalan ikan sebesar motor ----
  const khayal = new THREE.Group();
  khayal.position.set(-0.45, 2.62, 3.1);
  scene.add(khayal);
  [
    [0, 0, 0.62],
    [0.55, -0.02, 0.5],
    [-0.55, -0.02, 0.5],
    [0.25, 0.25, 0.5],
    [-0.28, 0.22, 0.5],
    [0.1, -0.2, 0.5],
    [0.05, -0.78, 0.1],
    [0, -0.98, 0.06],
  ].forEach(([x, y, r]) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), putih);
    m.position.set(x, y, -0.3);
    m.scale.z = 0.2;
    khayal.add(m);
  });
  const lele = blendMesh("lele", null);
  lele.rotation.set(0.25, Math.PI / 2, 0);
  lele.scale.setScalar(1.45);
  lele.position.z = 0.1;
  khayal.add(lele);

  // ---- tokoh ----
  const asep = buatTokoh(kit, kit.CHIBI.asep, 1);
  const siti = buatTokoh(kit, kit.CHIBI.siti, 2.3);
  const ujang = buatTokoh(kit, kit.CHIBI.ujang, 3.7);
  [asep, siti, ujang].forEach((t) => {
    t.g.scale.setScalar(1.1);
    scene.add(t.g);
  });

  // ---- cahaya ----
  scene.add(new THREE.HemisphereLight(0xfff8ea, 0x9a9a78, 0.92 * Math.PI));
  const surya = new THREE.DirectionalLight(0xfff0d0, 0.55 * Math.PI);
  surya.position.set(5, 9, 9);
  surya.target.position.set(0, 0, 2);
  surya.castShadow = true;
  surya.shadow.mapSize.set(2048, 2048);
  Object.assign(surya.shadow.camera, {
    left: -9,
    right: 9,
    top: 8,
    bottom: -8,
    near: 0.5,
    far: 30,
  });
  surya.shadow.bias = -0.0008;
  surya.shadow.normalBias = 0.03;
  scene.add(surya, surya.target);

  // ---- naskah gerak ----
  const babak2 = T("k1") + 0.3;
  const babak3 = T("k2") + 0.3;
  const reveal = T("s3");
  const gerakAsep: [number, Pose][] = [
    [0, { kanan: [0.3, 2.5], hadap: 0.35, kepala: [0, 0.1, -0.08] }],
    [
      Frasa("a1", 2),
      {
        kiri: [0.9, 0.1],
        kanan: [0.9, 0.1],
        hadap: 0.45,
        kepala: [0.12, 0, 0.12],
      },
    ],
    [T("s1") + 0.2, { hadap: 0.6, kepala: [0.15, 0, 0] }],
    [T("a2"), { kanan: [1.3, 0.3], hadap: 0.3 }],
    [Frasa("a2", 2), { kanan: [1.1, 0.5], kiri: [1.1, 0.5], hadap: 0.1 }],
    [
      Frasa("a2", 3),
      {
        kanan: [0.2, 1.75],
        kiri: [0.2, 1.75],
        hadap: 0,
        kepala: [-0.12, 0, 0],
      },
    ],
    [
      T("hening") + 0.1,
      { kanan: [0.1, 1.4], kiri: [0.1, 1.4], hadap: 0.3, kepala: [0, 0.35, 0] },
    ],
    [babak2, { hadap: 0.5 }],
    [
      T("a3"),
      {
        kanan: [0.8, 0.9],
        kiri: [0.3, 0.6],
        hadap: 0.25,
        kepala: [0, 0.1, 0.14],
      },
    ],
    [
      Frasa("a3", 1),
      {
        kanan: [0.5, 2.6],
        kiri: [0, 0.8],
        hadap: 0.1,
        kepala: [-0.1, 0, -0.1],
      },
    ],
    [babak3, { hadap: 0.55, kepala: [0.25, 0, 0] }],
    [
      T("a4"),
      {
        kanan: [0.7, 0.7],
        kiri: [0.7, 0.7],
        hadap: 0.2,
        kepala: [0.2, 0, 0.12],
      },
    ],
    [
      (T("a4") + Selesai("a4")) / 2,
      {
        kanan: [0.4, 1.5],
        kiri: [0, 0.3],
        hadap: 0.25,
        kepala: [0.08, 0.2, 0.1],
      },
    ],
    [reveal - 0.5, { hadap: 0.75, kepala: [-0.05, 0, 0] }],
    [Selesai("s3"), { kanan: [1.9, -0.45], hadap: 0.1, kepala: [0.3, 0, 0.1] }],
  ];
  const gerakSiti: [number, Pose][] = [
    [0, { hadap: -0.45 }],
    [
      T("s1"),
      {
        kiri: [0.1, 0.9],
        kanan: [0.1, 0.9],
        hadap: -0.3,
        kepala: [0, -0.1, 0.1],
      },
    ],
    [
      Frasa("s1", 1),
      {
        kiri: [1.5, 0.1],
        kanan: [0.1, 0.9],
        hadap: -0.35,
        kepala: [0.08, 0, -0.05],
      },
    ],
    [T("a2"), { kiri: [0.1, 0.9], kanan: [0.1, 0.9], hadap: -0.4 }],
    [
      T("hening") + 0.15,
      { kiri: [0.1, 0.9], kanan: [0.1, 0.9], hadap: 0, kepala: [0.1, 0, 0] },
    ],
    [babak2, { hadap: -0.15 }],
    [T("s2"), { kiri: [0.7, 1.25], hadap: -0.2, kepala: [0, -0.15, 0] }],
    [
      Frasa("s2", 1),
      {
        kiri: [0.7, 1.05],
        kanan: [0.8, 0.5],
        hadap: -0.05,
        kepala: [0.05, 0, -0.12],
      },
    ],
    [
      reveal,
      {
        kiri: [1.2, 0.5],
        kanan: [0.2, 1.7],
        hadap: -0.25,
        kepala: [0, -0.1, 0.1],
      },
    ],
    [
      Frasa("s3", 2),
      {
        kiri: [0.3, 1.8],
        kanan: [0.3, 1.8],
        hadap: 0,
        kepala: [-0.06, 0, -0.08],
      },
    ],
  ];
  const gerakUjang: [number, Pose][] = [
    [0, { hadap: -0.55 }],
    [T("u1"), { kiri: [1.1, 0.35], hadap: -0.5, kepala: [0.22, -0.15, 0] }],
    [T("a4"), { hadap: -0.5, kepala: [0, -0.1, 0.12] }],
    [reveal, { kiri: [1.9, -0.4], hadap: -0.6 }],
  ];

  // ---- kamera ----
  const sudut: Sudut[] = [
    {
      mulai: 0,
      dari: [
        [-0.5, 1.35, 6.3],
        [-0.45, 1.2, 3],
      ],
      ke: [
        [0, 1.45, 8.4],
        [0, 1.22, 3],
      ],
      lama: 1.6,
    },
    {
      mulai: T("s1") - 0.1,
      dari: [
        [0.25, 1.5, 6.6],
        [0.62, 1.22, 3],
      ],
      ke: [
        [0.35, 1.5, 6.2],
        [0.62, 1.25, 3],
      ],
    },
    {
      mulai: T("a2") - 0.1,
      dari: [
        [-0.3, 1.3, 7.2],
        [-0.45, 1.3, 3],
      ],
      ke: [
        [-0.3, 1.3, 7.2],
        [-0.45, 1.3, 3],
      ],
    },
    {
      mulai: Frasa("a2", 3) - 0.1,
      dari: [
        [-0.3, 1.2, 8.2],
        [-0.45, 1.65, 3],
      ],
      ke: [
        [-0.35, 1.2, 9],
        [-0.45, 1.7, 3],
      ],
      lama: 0.5,
    },
    {
      mulai: T("hening"),
      dari: [
        [0.55, 1.5, 6.0],
        [0.62, 1.28, 3],
      ],
      ke: [
        [0.6, 1.48, 4.9],
        [0.62, 1.34, 3],
      ],
    },
    {
      mulai: babak2,
      dari: [
        [0.1, 1.35, 6.1],
        [0.05, 1.18, 3],
      ],
      ke: [
        [0.4, 1.4, 8.2],
        [0.42, 1.2, 3],
      ],
      lama: 0.9,
    },
    {
      mulai: T("a3") - 0.1,
      dari: [
        [-0.45, 1.4, 9.1],
        [-0.42, 1.25, 3],
      ],
      ke: [
        [-0.42, 1.4, 8.6],
        [-0.42, 1.25, 3],
      ],
    },
    {
      mulai: babak3,
      dari: [
        [-0.6, 0.55, 5.2],
        [-0.6, 0.35, 3],
      ],
      ke: [
        [0, 1.45, 8.9],
        [0.04, 1.25, 3],
      ],
      lama: 1.5,
    },
    {
      mulai: T("a4") - 0.1,
      dari: [
        [-0.7, 1.35, 6.4],
        [-0.6, 1.18, 3],
      ],
      ke: [
        [-0.65, 1.35, 5.9],
        [-0.6, 1.22, 3],
      ],
    },
    {
      mulai: Selesai("a4") + 0.2,
      dari: [
        [1.1, 1.3, 5.6],
        [1.1, 0.95, 2.8],
      ],
      ke: [
        [-0.05, 1.7, 10.8],
        [-0.03, 1.75, 2.6],
      ],
      lama: 1.3,
    },
  ];

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const b2 = d >= babak2 && d < babak3;
    const b3 = d >= babak3;
    const akhir = d >= Selesai("a4") + 0.2;

    asep.g.position.set(b2 ? -1.08 : b3 ? -0.62 : -0.55, 0, 3.05);
    siti.g.position.set(b2 ? 1.02 : akhir ? 0.08 : 0.62, 0, akhir ? 2.75 : 3);
    ujang.g.position.set(akhir ? -1.42 : 0.6, 0, akhir ? 3.0 : 3.1);
    if (akhir) asep.g.position.set(-0.74, 0, 3.3);
    siti.g.visible = !b3 || akhir;
    ujang.g.visible = b3;
    // Loncat kecil saat menyebut "segede motor".
    const l = jepit((d - Frasa("a2", 3)) / 0.4);
    asep.g.position.y = Math.sin(Math.PI * l) * 0.14;
    asep.nyeker(b3);

    asep.pose(d, gerakAsep, mulutPada("asep", d));
    siti.pose(
      d,
      gerakSiti,
      mulutPada("siti", d),
      d >= T("hening") - 0.1 && d < babak2,
    );
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));

    const kh = muncul(d, Frasa("a2", 3)) * (d < T("hening") ? 1 : 0);
    khayal.visible = kh > 0;
    khayal.scale.setScalar(Math.max(0.001, kh));
    lele.rotation.z = Math.sin(d * 9) * 0.08;

    const at = muncul(d, babak2 + 0.55);
    aturan.visible = b2 && at > 0;
    aturan.scale.setScalar(Math.max(0.001, at));

    rak.visible = b3 && akhir;
    jajar.forEach((s, i) => {
      const k = muncul(d, Selesai("a4") + 0.2 + i * 0.07, 0.25);
      s.scale.setScalar(Math.max(0.001, k * 1.25));
    });
    papanLama.visible = !akhir;
    papanBaru.visible = akhir;

    awan[0].position.x = -9 + d * 0.06;
    awan[1].position.x = 7 + d * 0.05;

    const i = sudut.findLastIndex((x) => d >= x.mulai);
    const s = sudut[Math.max(0, i)];
    const batas = sudut[i + 1]?.mulai ?? TOTAL_DETIK;
    const k = halus((d - s.mulai) / (s.lama ?? batas - s.mulai));
    const c = (a: V, b: V) => a.map((v, n) => v + (b[n] - v) * k) as V;
    kamera.position.set(...c(s.dari[0], s.ke[0]));
    kamera.lookAt(...c(s.dari[1], s.ke[1]));
  };
  return { scene, tata };
};
