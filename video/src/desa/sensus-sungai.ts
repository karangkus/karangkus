import * as THREE from "three";
import { CAHAYA_ALAMI } from "./alami";
import { buatCahaya, buatLangit, halus, jepit, kanvas, muncul } from "./alat";
import {
  bidik as b,
  buatCipratan,
  buatKamera,
  langkah,
  loncat,
} from "./alat-adegan";
import { type Gerak, pemain, telapak } from "./babak";
import {
  buatIkanSungai,
  buatNimfa,
  buatPanah,
  buatRajaUdang,
  buatSiput,
  buatUdang,
} from "./hewan-sungai";
import { buatKit } from "./kit";
import {
  buatBatu,
  buatBawahAir,
  buatDaun,
  buatLatarSungai,
  DASAR_SUNGAI,
  Z_TERJUN,
} from "./latar-sungai";
import type { Pose } from "./tokoh";
import { S9 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = S9;
export const WAKTU_SENSUS = {
  kosong: T("r9a1") - 0.1,
  tunjuk: T("r9u1") - 0.1,
  angkat: T("r9batu") - 0.05,
  intip: T("r9batu") + 0.75,
  ramai: T("r9a2") - 0.08,
  atap: T("r9u2") - 0.1,
  catat: T("r9k2") - 0.12,
  udang: T("r9udang") - 0.05,
  nimfa: T("r9a3") - 0.1,
  sergap: T("r9nimfa"),
  dengar: T("r9k3") - 0.12,
  hitung: T("r9a4") - 0.15,
  hap: T("r9hap"),
  panik: T("r9a5") - 0.05,
  byur: T("r9byur") - 0.05,
  siapa: T("r9a6") - 0.08,
  raja: T("r9k4") - 0.1,
  kacau: T("r9a7") - 0.12,
  rapi: T("r9rapi") - 0.05,
  gosok: T("r9rapi") + 1.15,
  sepi: T("r9p1") + 0.6,
  bingung: T("r9a8") - 0.1,
  dapur: T("r9u5") - 0.12,
  rantai: T("r9u6") - 0.12,
  nyambung: T("r9a9") - 0.1,
  daun: T("r9u7") - 0.1,
  pulang: T("r9pulang") - 0.05,
  kembali: T("r9pulang") + 1.05,
  berapa: T("r9k5") - 0.12,
  jumlah: T("r9a10") - 0.1,
  hap2: T("r9hap2"),
  kurang: T("r9a11") - 0.05,
  kepala: T("r9k6") - 0.1,
  sarang: T("r9sarang") - 0.05,
  kontrak: T("r9a12") - 0.05,
  akhir: Selesai("r9a12"),
};
const W = WAKTU_SENSUS;
const BAWAH: [number, number][] = [
  [W.intip, W.ramai],
  [W.atap, W.catat],
  [W.udang, W.dengar],
  [W.hitung, W.panik],
  [W.sepi, W.bingung],
  [W.rantai, W.nyambung],
  [W.daun, W.pulang],
  [W.kembali, W.berapa],
];

/** Sensus Warga Sungai: siapa memakan siapa, dari daun sampai burung. */
export const buatSensusSungai = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { pendar, tataLangit } = buatLangit(scene, true);
  const sungai = buatLatarSungai(kit);
  const atas = new THREE.Group();
  atas.add(...scene.children);
  scene.add(atas);
  const bawah = buatBawahAir(kit);
  const batuAsli = sungai.batu.map(
    (x) => (x.children[0] as THREE.Mesh).material,
  );
  const batuPutih = new THREE.MeshLambertMaterial({ color: 0xf2f1ec });

  // ---- warga sungai ----
  const udang = Array.from({ length: 7 }, (_, i) =>
    buatUdang(kit, [0xf08a5a, 0xe8704a, 0xf2a45a, 0xd97a6a][i % 4]),
  );
  const nimfa = buatNimfa(kit);
  const siput = [0xc9703c, 0x8a6ab0, 0x5a9a8a].map((w) => buatSiput(kit, w));
  const ikan = [
    [0x5f8fb0, 0xe9f2ee],
    [0xf2a03c, 0xfff0c8],
    [0x7fa860, 0xf4f2d8],
  ].map(([w, p]) => buatIkanSungai(kit, w, p));
  const burung = buatRajaUdang(kit);
  const panah = Array.from({ length: 3 }, () => buatPanah(kit));
  const WARNA_DAUN = [0xc9803a, 0xb5602c, 0xd9a83c, 0x8fae3c, 0x9a5a2c];
  const daun = Array.from({ length: 26 }, (_, i) =>
    buatDaun(kit, WARNA_DAUN[i % 5]),
  );
  const atap = buatBatu(kit, 1.15, 5.2);
  const batuPegang = buatBatu(kit, 0.34, 2.2);
  const batuKinclong = [0.42, 0.36, 0.3].map((r, i) =>
    buatBatu(kit, r, i * 3 + 1, false, 0xf2f1ec),
  );
  const kilau = Array.from({ length: 7 }, () => {
    const s = pendar(0xffffff, 0.5);
    scene.add(s);
    return s;
  });

  const batuKades = buatBatu(kit, 0.52, 3.1);

  // ---- perlengkapan ----
  const buatSapu = (skala: number) => {
    const g = new THREE.Group();
    mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.85, 10),
      M(0xb5713c),
      0,
      0.42,
      0,
      g,
    );
    for (let i = 0; i < 16; i++) {
      const j = mesh(
        new THREE.CylinderGeometry(0.008, 0.012, 0.32, 6),
        M(i % 2 ? 0xe0bc5a : 0xc99a3c),
        Math.sin(i * 2.4) * 0.06,
        -0.12,
        Math.cos(i * 2.4) * 0.04,
        g,
      );
      j.rotation.set(Math.cos(i * 2.4) * 0.22, 0, -Math.sin(i * 2.4) * 0.35);
    }
    mesh(
      new THREE.TorusGeometry(0.045, 0.014, 8, 18).rotateX(Math.PI / 2),
      M(0xe5483b),
      0,
      0.02,
      0,
      g,
    );
    g.scale.setScalar(skala);
    scene.add(g);
    return g;
  };
  const sapuUdang = buatSapu(0.95);
  const sapuAsep = buatSapu(1.25);
  const absen = new THREE.Group();
  mesh(new THREE.BoxGeometry(0.3, 0.4, 0.02), M(0x9a6236), 0, 0, 0, absen);
  mesh(new THREE.BoxGeometry(0.1, 0.04, 0.05), M(0xb9bfc6), 0, 0.19, 0, absen);
  scene.add(absen);
  const koper = new THREE.Group();
  mesh(
    new THREE.BoxGeometry(0.34, 0.25, 0.12),
    M(0x7a4a2c),
    0,
    0.125,
    0,
    koper,
  );
  [-0.1, 0.1].forEach((x) =>
    mesh(
      new THREE.BoxGeometry(0.03, 0.26, 0.13),
      M(0xe0b45a),
      x,
      0.125,
      0,
      koper,
    ),
  );
  mesh(
    new THREE.TorusGeometry(0.05, 0.013, 8, 18, Math.PI),
    M(0x3a2414),
    0,
    0.25,
    0,
    koper,
  );
  scene.add(koper);
  const karung = new THREE.Group();
  mesh(
    new THREE.SphereGeometry(0.34, 26, 18),
    M(0xc9a86a),
    0,
    0.26,
    0,
    karung,
  ).scale.set(1, 0.95, 0.9);
  mesh(
    new THREE.TorusGeometry(0.23, 0.05, 10, 26).rotateX(Math.PI / 2),
    M(0xa8854c),
    0,
    0.54,
    0,
    karung,
  );
  scene.add(karung);
  const sarang = new THREE.Group();
  for (let i = 0; i < 26; i++) {
    const t = mesh(
      new THREE.TorusGeometry(0.2 + (i % 4) * 0.018, 0.013, 6, 24),
      M([0x8a5a2c, 0xb5803c, 0x6a4320][i % 3]),
      0,
      (i % 6) * 0.022,
      0,
      sarang,
    );
    t.rotation.set(
      Math.PI / 2 + Math.sin(i * 2.1) * 0.22,
      Math.cos(i * 1.7) * 0.22,
      0,
    );
  }
  scene.add(sarang);
  const cipratan = buatCipratan(
    scene,
    new THREE.MeshBasicMaterial({ color: 0xeafcff }),
    [
      [W.byur + 0.45, 0.45, 3, 1.15],
      [W.hap2 + 0.05, -0.18, 1.6, 0.6],
      [W.hap2 + 0.58, 0.2, 1.6, 0.6],
    ],
    0.85,
  );
  // Batu diangkat: mata-mata mengintip dari kegelapan
  const gelap = mesh(
    new THREE.SphereGeometry(1, 30, 20),
    new THREE.MeshBasicMaterial({ color: 0x14323c }),
    0,
    0,
    0,
  );
  gelap.scale.set(1.12, 0.62, 0.3);
  const intip = Array.from({ length: 11 }, (_, i) => {
    const g = new THREE.Group();
    const r = 0.055 + (i % 3) * 0.016;
    [-1, 1].forEach((s) => {
      mesh(
        new THREE.SphereGeometry(r, 16, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff }),
        s * r * 1.08,
        0,
        0,
        g,
      );
      mesh(
        new THREE.SphereGeometry(r * 0.6, 14, 10),
        new THREE.MeshBasicMaterial({ color: 0x15100c }),
        s * r * 1.08,
        0,
        r * 0.55,
        g,
      );
    });
    scene.add(g);
    return g;
  });

  // Bagan rantai makanan: langit di atas permukaan air dan ranting tempat burung bertengger
  const udara = new THREE.Group();
  const langit = mesh(
    new THREE.PlaneGeometry(24, 9),
    new THREE.MeshBasicMaterial({
      fog: false,
      transparent: true,
      map: kanvas(1024, 512, (c) => {
        const w = c.createLinearGradient(0, 0, 0, 512);
        w.addColorStop(0, "#7cc4ee");
        w.addColorStop(1, "#dff4ff");
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(1024, 0);
        for (let x = 1024; x >= 0; x -= 8)
          c.lineTo(x, 494 + Math.sin(x * 0.098) * 5);
        c.closePath();
        c.fillStyle = w;
        c.fill();
        c.beginPath();
        for (let x = 0; x <= 1024; x += 8)
          c.lineTo(x, 494 + Math.sin(x * 0.098) * 5);
        c.strokeStyle = "#ffffff";
        c.lineWidth = 7;
        c.stroke();
      }),
    }),
    0,
    6.5,
    -1.5,
    udara,
  );
  langit.castShadow = false;
  const ranting = mesh(
    new THREE.CapsuleGeometry(0.045, 1.9, 8, 14).rotateZ(Math.PI / 2),
    M(0x7a4f2a),
    1.15,
    2.44,
    0.3,
    udara,
  );
  ranting.rotation.z = 0.06;
  [1.05, 1.35, 1.65].forEach((x, i) => {
    const h = mesh(
      new THREE.SphereGeometry(0.12, 16, 10),
      M([0x6fb84a, 0x4f9a3a, 0x7fc455][i]),
      x,
      2.53 + (i % 2) * 0.04,
      0.32,
      udara,
    );
    h.scale.set(1.3, 0.35, 0.7);
    h.rotation.z = 0.5 - i * 0.3;
  });
  scene.add(udara);
  const jentik = Array.from({ length: 3 }, (_, i) => {
    const g = new THREE.Group();
    for (let k = 0; k < 5; k++)
      mesh(
        new THREE.SphereGeometry(0.036 - k * 0.004, 12, 8),
        M(0xd9b7a0),
        -k * 0.05,
        0,
        0,
        g,
      );
    g.userData.i = i;
    scene.add(g);
    return g;
  });

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const ujang = pemain(kit, "ujang", 3.7);
  const kades = pemain(kit, "kades", 0.6);
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const catat: Pose = { kiri: [1.25, -0.1], kanan: [1.1, -0.15] };
  const kaget: Pose = { kiri: [2, -0.35], kanan: [2, -0.35] };
  const gerakAsep: Gerak = [
    [0, { hadap: 0.35, kepala: [0, 0.15, 0.05], mata: 1.2 }],
    [
      W.kosong,
      {
        kiri: [0.7, 1.1],
        kanan: [0.7, 1.1],
        hadap: 0.25,
        kepala: [-0.05, 0.1, 0.14],
        mata: 0.85,
      },
    ],
    [W.tunjuk, { hadap: 0.4, kepala: [0.15, 0.15, 0], mata: 1.05 }],
    [
      W.angkat,
      {
        kiri: [0.95, 0],
        kanan: [0.95, 0],
        hadap: 0.15,
        kepala: [0.35, 0, 0],
        mata: 1,
      },
    ],
    [
      W.ramai,
      {
        kiri: [1.15, 0],
        kanan: [1.15, 0],
        hadap: 0.1,
        kepala: [0.3, 0, 0],
        mata: 1.7,
      },
    ],
    [W.catat, { hadap: 0.35, kepala: [0.05, 0.15, 0], mata: 1.05 }],
    [W.dengar, { hadap: 0.3, kepala: [0.12, 0.05, 0.08], mata: 0.6 }],
    [W.panik, { ...kaget, hadap: 0.4, kepala: [-0.05, 0.15, 0], mata: 1.65 }],
    [
      W.byur + 0.45,
      { ...kaget, hadap: 0.5, kepala: [-0.15, 0.2, 0], mata: 1.75 },
    ],
    [
      W.siapa,
      {
        kiri: [0.5, 0.8],
        kanan: [1.6, 0.15],
        hadap: 0.4,
        kepala: [-0.05, 0.25, 0],
        mata: 1.5,
      },
    ],
    [W.raja, { hadap: 0.4, kepala: [0, 0.2, 0.05], mata: 1.1 }],
    [
      W.kacau,
      {
        ...PINGGANG,
        kanan: [1.9, 0.2],
        hadap: 0.2,
        kepala: [0, 0, 0],
        mata: 0.85,
      },
    ],
    [
      Frasa("r9a7", 2),
      {
        kiri: [1.3, 0.3],
        kanan: [2.3, 0.3],
        hadap: 0.15,
        kepala: [-0.05, 0, 0.08],
        mata: 0.9,
      },
    ],
    [
      W.rapi,
      {
        kiri: [0.95, 0],
        kanan: [0.9, 0],
        hadap: 0.3,
        kepala: [0.2, 0, 0.05],
        mata: 0.85,
      },
    ],
    [
      W.gosok,
      {
        kiri: [0.9, 0],
        kanan: [0.9, 0],
        hadap: 0.35,
        kepala: [0.3, 0, 0],
        mata: 0.8,
      },
    ],
    [
      W.bingung,
      {
        kiri: [0.6, 0.9],
        kanan: [0.6, 0.9],
        hadap: 0.3,
        kepala: [0.1, 0.1, 0.1],
        mata: 1.25,
      },
    ],
    [W.dapur, { hadap: 0.4, kepala: [0.15, 0.15, 0.05], mata: 1.05 }],
    [
      W.nyambung,
      {
        kanan: [1.9, -0.4],
        hadap: 0.35,
        kepala: [-0.05, 0.1, 0.12],
        mata: 1.35,
      },
    ],
    [
      W.pulang,
      {
        kiri: [0.95, 0],
        kanan: [0.95, 0],
        hadap: 0.15,
        kepala: [0.3, 0, 0],
        mata: 0.95,
      },
    ],
    [W.berapa, { hadap: 0.35, kepala: [0, 0.1, 0], mata: 1.1 }],
    [
      W.jumlah,
      {
        ...PINGGANG,
        kanan: [2.6, 0.3],
        hadap: 0.3,
        kepala: [-0.03, 0.05, 0],
        mata: 0.95,
      },
    ],
    [
      W.hap2 + 0.1,
      {
        ...PINGGANG,
        kanan: [1.6, 0.4],
        hadap: 0.35,
        kepala: [0, 0.25, 0],
        mata: 1.5,
      },
    ],
    [W.kurang, { hadap: 0.25, kepala: [0.03, 0.05, 0], mata: 0.6 }],
    [W.kepala, { hadap: 0.2, kepala: [-0.03, 0, 0], mata: 1.1 }],
    [
      W.kontrak,
      {
        kiri: [0.5, 0.8],
        kanan: [0.9, 0.9],
        hadap: 0.25,
        kepala: [0, 0.03, 0],
        mata: 0.8,
      },
    ],
  ];
  const gerakKades: Gerak = [
    [
      0,
      {
        ...catat,
        kanan: [2.5, 0.35],
        hadap: 0,
        kepala: [-0.05, 0, 0],
        mata: 1.2,
      },
    ],
    [W.kosong, { ...catat, hadap: -0.35, kepala: [0, -0.15, 0], mata: 1 }],
    [W.tunjuk, { ...catat, hadap: 0.35, kepala: [0, 0.1, 0] }],
    [W.catat, { ...catat, hadap: -0.2, kepala: [0.2, 0, 0], mata: 0.9 }],
    [
      W.dengar,
      { ...catat, hadap: -0.4, kepala: [0.03, -0.25, 0.06], mata: 0.62 },
    ],
    [W.siapa, { ...catat, hadap: -0.35, kepala: [0, -0.1, 0] }],
    [W.raja, { ...catat, hadap: -0.3, kepala: [0.12, -0.05, 0.04], mata: 0.8 }],
    [W.kacau, { ...catat, hadap: -0.4, kepala: [0, -0.15, 0], mata: 1.2 }],
    [W.berapa, { ...catat, hadap: -0.35, kepala: [0.03, -0.1, 0], mata: 1.05 }],
    [W.kurang, { ...catat, hadap: -0.35, kepala: [0.2, -0.05, 0], mata: 0.8 }],
    [
      W.kepala,
      { ...catat, hadap: -0.45, kepala: [-0.16, -0.15, 0.05], mata: 1.4 },
    ],
    [
      W.akhir + 0.2,
      { ...catat, hadap: -0.3, kepala: [0.2, -0.05, 0], mata: 0.8 },
    ],
  ];
  const gerakUjang: Gerak = [
    [0, { ...PINGGANG, hadap: -0.35, kepala: [0, -0.1, 0] }],
    [
      W.tunjuk,
      {
        ...PINGGANG,
        kiri: [0.95, 0.35],
        hadap: -0.35,
        kepala: [0.15, -0.1, 0.05],
      },
    ],
    [W.kacau, { ...PINGGANG, hadap: -0.4, kepala: [0, -0.1, 0.06], mata: 0.7 }],
    [W.rapi, { ...PINGGANG, hadap: -0.4, kepala: [0, -0.1, 0.1], mata: 0.5 }],
    [
      W.dapur,
      {
        ...PINGGANG,
        kiri: [1.1, 0.5],
        hadap: -0.35,
        kepala: [0.03, -0.1, 0.05],
        mata: 0.95,
      },
    ],
    [
      W.pulang,
      { ...PINGGANG, hadap: -0.4, kepala: [0.1, -0.1, 0.05], mata: 0.85 },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.6, 8.2), ke: b(0, 1.4, 7), lama: 1 },
      { mulai: W.kosong, dari: b(0, 1.38, 7), ke: b(0, 1.35, 6.7) },
      {
        mulai: W.angkat,
        dari: b(0, 1.15, 6.1),
        ke: b(0, 0.95, 5.2),
        lama: 0.8,
      },
      {
        mulai: W.intip,
        dari: b(0, 0.8, 5.6, 0, 0.8),
        ke: b(0, 0.68, 4.4, 0, 0.75),
      },
      { mulai: W.ramai, dari: b(0, 1.2, 5.3), ke: b(0, 1.2, 5) },
      {
        mulai: W.atap,
        dari: b(0, 0.8, 5.2, 0, 0.8),
        ke: b(0, 0.75, 5, 0, 0.8),
      },
      { mulai: W.catat, dari: b(0, 1.35, 6.4), ke: b(0, 1.33, 6) },
      {
        mulai: W.udang,
        dari: b(0, 0.62, 3.6, 0.4, 0.8),
        ke: b(0, 0.6, 3, 0.4, 0.75),
      },
      {
        mulai: W.nimfa,
        dari: b(0, 0.55, 3.8, 0.4, 0.8),
        ke: b(0, 0.48, 3, 0.4, 0.75),
      },
      { mulai: W.dengar, dari: b(0, 1.35, 6.2), ke: b(0, 1.35, 5.8) },
      {
        mulai: W.hitung,
        dari: b(0, 0.7, 4.7, 0.4, 0.9),
        ke: b(0, 0.72, 4.5, 0.4, 0.9),
      },
      { mulai: W.panik, dari: b(0, 1.35, 6.1), ke: b(0, 1.35, 6.3) },
      { mulai: W.siapa, dari: b(0, 1.35, 6.3), ke: b(0, 1.35, 6) },
      { mulai: W.kacau, dari: b(0, 1.35, 6.1), ke: b(0, 1.32, 5.7) },
      { mulai: W.rapi, dari: b(0, 1.25, 6.4), ke: b(0, 1.2, 6.1), lama: 1.15 },
      { mulai: W.gosok, dari: b(-0.1, 1.05, 5.4), ke: b(-0.1, 0.95, 4.8) },
      {
        mulai: W.sepi,
        dari: b(0, 0.75, 4.8, 0, 0.8),
        ke: b(0, 0.68, 4.2, 0, 0.8),
      },
      { mulai: W.bingung, dari: b(0, 1.4, 6.8), ke: b(0, 1.35, 6.2) },
      { mulai: W.dapur, dari: b(0, 1.35, 6.2), ke: b(0, 1.33, 5.8) },
      {
        mulai: W.rantai,
        dari: b(0, 0.87, 7.95, 0, 1.3),
        ke: b(0, 0.87, 7.75, 0, 1.3),
      },
      { mulai: W.nyambung, dari: b(0, 1.35, 6), ke: b(0, 1.33, 5.7) },
      {
        mulai: W.daun,
        dari: b(0, 0.87, 7.95, 0, 1.3),
        ke: b(0, 0.87, 7.75, 0, 1.3),
      },
      { mulai: W.pulang, dari: b(0, 1.35, 6.5), ke: b(0, 1.3, 6.2) },
      {
        mulai: W.kembali,
        dari: b(0, 0.8, 4.4, 0, 0.9),
        ke: b(0, 0.95, 5.4, 0, 1),
      },
      { mulai: W.berapa, dari: b(0, 1.4, 6.2), ke: b(0, 1.4, 5.9) },
      { mulai: W.kepala, dari: b(0, 1.5, 6), ke: b(0, 1.5, 5.8) },
      { mulai: W.sarang, dari: b(-0.5, 1.95, 4.2), ke: b(-0.55, 1.98, 3.4) },
      { mulai: W.kontrak, dari: b(0, 1.5, 5.9), ke: b(0, 1.6, 7.4), lama: 3 },
    ],
    Z_TERJUN - 3,
    TOTAL_DETIK,
  );
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 210);
  const v = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const tampil = (
    o: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    s = 1,
    ry = 0,
  ) => {
    o.visible = s > 0.001;
    o.position.set(x, y, z);
    o.scale.setScalar(Math.max(0.001, s));
    o.rotation.set(0, ry, 0);
  };
  const semua: THREE.Object3D[] = [
    ...udang.map((u) => u.g),
    nimfa.g,
    ...siput.map((s) => s.g),
    ...ikan.map((i) => i.g),
    burung.g,
    ...panah,
    ...daun,
    ...jentik,
    atap,
    batuKades,
    batuPegang,
    ...batuKinclong,
    ...kilau,
    sapuUdang,
    sapuAsep,
    absen,
    koper,
    karung,
    sarang,
    gelap,
    ...intip,
    udara,
    asep.g,
    ujang.g,
    kades.g,
  ];
  const y0 = DASAR_SUNGAI;
  /** Sapu digenggam 0,55 dari pangkal gagangnya, miring `rz`. */
  const genggam = (sapu: THREE.Group, skala: number, rz: number) => {
    asep.g.updateMatrixWorld(true);
    telapak(asep, true, v);
    const r = 0.55 * skala;
    tampil(
      sapu,
      v.x + Math.sin(rz) * r,
      v.y - Math.cos(rz) * r,
      v.z + 0.04,
      skala,
    );
    sapu.rotation.z = rz;
  };

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    const diBawah = BAWAH.some(([a, z]) => antara(a, z));
    const bersih = antara(W.sepi, W.pulang);
    semua.forEach((o) => (o.visible = false));
    atas.visible = !diBawah;
    bawah.g.visible = diBawah;
    bawah.tata(d, antara(W.sepi, W.bingung));
    sungai.batu.forEach((x, i) => {
      (x.children[0] as THREE.Mesh).material = bersih ? batuPutih : batuAsli[i];
    });
    asep.pose(d, gerakAsep, mulutPada("asep", d), antara(W.kacau, W.sepi));
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));
    kades.pose(d, gerakKades, mulutPada("kades", d));
    [asep, ujang, kades].forEach((t) => {
      t.g.rotation.x = 0;
      langkah(t, d, 0);
    });
    burung.terbang(false);
    burung.kepala.rotation.set(0, 0, 0);
    ikan.forEach((i) => i.mulut(0.15 + 0.1 * Math.sin(d * 5)));
    // Semua udang bernapas: kepala mengangguk dan tangan melambai kecil
    udang.forEach((u, i) => {
      u.kepala.rotation.set(
        Math.sin(d * 4 + i) * 0.05,
        0,
        Math.sin(d * 2.7 + i * 2) * 0.09,
      );
      u.tangan.forEach((t, k) =>
        t.rotation.set(Math.sin(d * 6 + i + k * 2) * 0.18, 0, 0),
      );
    });
    const orang = (t: typeof asep, x: number, z = 3, naik = 0) => {
      t.g.visible = true;
      t.g.position.set(x, y0 + naik, z);
    };
    const pegangAbsen = () => {
      telapak(kades, false, v);
      tampil(absen, v.x + 0.1, v.y - 0.02, v.z + 0.06, 1, 0.3);
      absen.rotation.x = 0.6;
    };
    const mengapung = (jml: number) =>
      daun.slice(0, jml).forEach((g, i) => {
        // Hanyut pelan mengikuti arus ke arah kamera
        const f = (i * 0.7548 + d * 0.035) % 1;
        tampil(g, -1.9 + ((i * 0.618) % 1) * 3.8, 0.03, -2.2 + f * 4.2, 1.1);
        g.rotation.set(-1.4, 0, i * 2.1 + d * 0.25);
      });
    const berserak = (jml: number, z0: number, l = 1.5) =>
      daun.slice(0, jml).forEach((g, i) => {
        tampil(
          g,
          -l + ((i * 0.618) % 1) * l * 2,
          0.045,
          z0 + ((i * 0.37) % 1) * 0.5,
          0.92,
        );
        g.rotation.set(
          -1.35 + Math.sin(i * 2) * 0.2,
          Math.sin(i) * 0.3,
          i * 2.1,
        );
      });

    if (d < W.angkat) {
      // ---- bertiga di sungai ----
      orang(asep, -0.92);
      orang(kades, 0, 2.35, 0.5);
      tampil(batuKades, 0, -0.02, 2.3, 1, 0.5);
      orang(ujang, 0.82);
      pegangAbsen();
      tampil(batuPegang, -0.12, -0.02, 3.75, 1, 0.4);
      mengapung(14);
    } else if (antara(W.angkat, W.intip) || antara(W.ramai, W.atap)) {
      // ---- Asep mengangkat batu ----
      const k = d >= W.ramai ? 1 : halus((d - W.angkat - 0.2) / 0.5);
      orang(asep, -0.05, 3, d >= W.ramai ? loncat(d, W.ramai, 0.08, 0.25) : 0);
      asep.g.rotation.x = 0.16 * (1 - k * 0.7);
      telapak(asep, false, v);
      telapak(asep, true, v2);
      v.lerp(v2, 0.5);
      tampil(
        batuPegang,
        v.x,
        Math.max(0.05, v.y - 0.06) * k,
        v.z + 0.16,
        0.95,
        0.4,
      );
      mengapung(12);
    } else if (antara(W.intip, W.ramai) || antara(W.atap, W.catat)) {
      // ---- di balik batu ----
      const turun = antara(W.atap, W.catat) ? halus((d - W.atap) / 1.9) : 0;
      const buka = d < W.ramai ? halus((d - W.intip) / 0.4) : 1 - turun * 0.55;
      tampil(atap, 0, 0.72 + buka * 0.66, 0, 1.02, 0.3);
      atap.rotation.z = 0.16 * buka;
      gelap.visible = true;
      gelap.position.set(0, 0.3 + buka * 0.22, -0.35);
      const TITIK = [
        [-0.72, 0.62],
        [-0.38, 0.86],
        [0.02, 0.94],
        [0.42, 0.88],
        [0.74, 0.66],
        [-0.55, 0.36],
        [0.56, 0.4],
        [-0.16, 0.66],
        [0.22, 0.62],
        [-0.86, 0.36],
        [0.88, 0.4],
      ];
      intip.forEach((g, i) => {
        const p = d < W.ramai ? muncul(d, W.intip + 0.12 + i * 0.05, 0.25) : 1;
        tampil(g, TITIK[i][0], TITIK[i][1] * (0.45 + buka * 0.55), 0.02, p);
        const kedip =
          (d * 0.8 + i * 0.37) % 1 < 0.07 ||
          (d < W.ramai && antara(W.intip + 0.85, W.intip + 0.97));
        if (kedip) g.scale.y = 0.08;
      });
      tampil(udang[0].g, -0.52, 0, 0.75, 0.62, 0.35);
      tampil(siput[0].g, 0.6, 0, 0.85, 0.9, -0.4);
      tampil(nimfa.g, 0.06, 0, 0.72, 0.62, -0.1);
      berserak(7, 1);
    } else if (antara(W.catat, W.udang) || antara(W.dengar, W.hitung)) {
      orang(asep, -0.66);
      orang(kades, 0.64);
      pegangAbsen();
      mengapung(14);
    } else if (antara(W.udang, W.nimfa)) {
      // ---- udang menyapu ----
      const s = Math.sin(d * 7);
      tampil(udang[0].g, -0.1 + s * 0.03, Math.abs(s) * 0.02, 0.4, 0.98, 0.28);
      udang[0].tangan[1].rotation.set(-0.15, 0, s * 0.12);
      tampil(sapuUdang, 0.26 + s * 0.05, 0.24, 0.78, 0.85);
      sapuUdang.rotation.z = -0.12 + s * 0.2;
      tampil(udang[1].g, -0.95, 0, -0.9, 0.7, 0.6);
      tampil(udang[2].g, 0.85, 0.36, -0.75, 0.6, -0.5);
      berserak(9, 0.85, 0.8);
      const sapu = d - W.udang;
      daun.slice(0, 9).forEach((g, i) => {
        g.position.x += Math.min(0.25, sapu * 0.06);
        g.rotation.z += s * 0.12 * (i % 2);
      });
    } else if (antara(W.nimfa, W.dengar)) {
      // ---- anak capung menyergap jentik ----
      const u = d - W.sergap - 0.15;
      const maju = halus(u / 0.12) - halus((u - 0.35) / 0.3);
      tampil(
        nimfa.g,
        maju * 0.12,
        Math.abs(Math.sin(d * 3)) * 0.015,
        0.3 + maju * 0.4,
        0.88,
        0.4,
      );
      nimfa.g.rotation.x = -maju * 0.12;
      jentik.forEach((g, i) => {
        const turun = i === 0 ? halus((d - W.sergap + 0.5) / 0.6) : 0;
        const hilang = i === 0 && u > 0.1;
        tampil(
          g,
          [0.3, 0.55, 0.2][i] + Math.sin(d * 5 + i * 2) * 0.05,
          [0.92, 1.12, 1.35][i] - turun * 0.6 + Math.sin(d * 4 + i) * 0.04,
          0.95 - i * 0.25,
          hilang ? 0 : 1.1,
        );
        g.rotation.z = Math.sin(d * 14 + i) * 0.5;
      });
      tampil(udang[3].g, -0.95, 0, -1.3, 0.6, 0.8);
      tampil(siput[1].g, 0.95, 0, -0.9, 0.85, -0.7);
      berserak(5, 1.0, 0.8);
    } else if (antara(W.hitung, W.panik)) {
      // ---- lima udang, HAP, tinggal empat ----
      const u = (d - W.hap) / 0.85;
      const BARIS = [
        [-0.74, 0.05],
        [-0.38, 0.45],
        [0, 0.62],
        [0.38, 0.45],
        [0.74, 0.05],
      ];
      const xIkan = -2.6 + jepit(u) * 5.4;
      BARIS.forEach(([x, z], i) => {
        const n = muncul(d, W.hitung + 0.15 + i * 0.13, 0.25);
        const takut = d > W.hap + 0.15 && i !== 2;
        tampil(
          udang[i].g,
          x + (takut ? Math.sin(d * 45 + i) * 0.012 : 0),
          0,
          z,
          i === 2 && xIkan > -0.35 && d > W.hap ? 0 : 0.52 * n,
          -x * 0.35,
        );
      });
      if (d >= W.hap) {
        tampil(
          ikan[1].g,
          xIkan,
          0.52,
          0.72,
          1.02,
          -0.42 * (1 - jepit((u - 0.45) * 3)),
        );
        ikan[1].mulut(u < 0.42 ? 1 : 0.1);
        ikan[1].g.rotation.z = Math.sin(d * 26) * 0.05;
      }
      berserak(7, 1.05, 1.2);
    } else if (antara(W.panik, W.siapa)) {
      // ---- raja udang menyambar ----
      orang(
        asep,
        -0.68,
        3,
        loncat(d, W.panik, 0.1, 0.3) + loncat(d, W.byur + 0.5, 0.1, 0.3),
      );
      const t = d - W.byur;
      if (t >= 0) {
        const jatuh = jepit(t / 0.45);
        const naik = halus((t - 0.55) / 0.75);
        const x = t < 0.5 ? 1.02 - jatuh * 0.37 : 0.45 + naik * 0.1;
        const y = t < 0.45 ? 3.6 - jatuh * jatuh * 3.9 : -0.3 + naik * 1.55;
        tampil(burung.g, x, y, 3, 1.05, t < 0.5 ? Math.PI - 0.3 : 0.25);
        burung.g.rotation.z = t < 0.5 ? -1.1 : 0.42;
        burung.g.visible = t < 0.45 || t > 0.55;
        burung.terbang(t > 0.55);
        if (t > 0.55) {
          burung.g.position.y += Math.sin(t * 22) * 0.03;
          burung.g.updateMatrixWorld(true);
          burung.kepala.localToWorld(v.set(0.52, -0.02, 0));
          tampil(ikan[1].g, v.x, v.y, v.z + 0.06, 0.34);
          ikan[1].g.rotation.z = 1.25 + Math.sin(d * 30) * 0.2;
          ikan[1].mulut(0.7);
        }
      }
      mengapung(10);
    } else if (antara(W.siapa, W.kacau)) {
      orang(asep, -0.74);
      orang(kades, 0.74, 2.8);
      pegangAbsen();
      // Bertengger kenyang di batu tinggi, di antara kedua kepala
      tampil(batuKades, 0.03, 0.12, 2, 1.25, 0.9);
      tampil(
        burung.g,
        0.0,
        0.5 + Math.abs(Math.sin(d * 5)) * 0.015,
        2.05,
        0.78,
        -0.9,
      );
      burung.kepala.rotation.y = Math.sin(d * 2.6) * 0.5;
      mengapung(12);
    } else if (antara(W.kacau, W.rapi)) {
      orang(asep, -0.7);
      orang(ujang, 0.54, 2.75);
      genggam(sapuAsep, 1, 0);
      mengapung(14);
    } else if (antara(W.rapi, W.gosok)) {
      // ---- menyapu daun ke karung ----
      const s = Math.sin((d - W.rapi) * 11);
      orang(asep, -0.62);
      asep.g.rotation.y += s * 0.18;
      orang(ujang, 0.62, 2.2);
      genggam(sapuAsep, 0.95, 0.15 + s * 0.3);
      tampil(karung, 0.52, -0.12, 3.5, 0.85);
      daun.slice(0, 16).forEach((g, i) => {
        const f = halus((d - W.rapi - i * 0.055) / 0.35);
        const x = -0.35 + Math.sin(i * 2.4) * 0.35;
        const z = 3.6 + Math.cos(i * 2.4) * 0.3;
        tampil(
          g,
          x + (0.52 + Math.sin(i * 2.4) * 0.14 - x) * f,
          0.04 + f * 0.36 + Math.sin(f * Math.PI) * 0.45,
          z + (3.5 - z) * f,
          1,
        );
        g.rotation.set(-1.3 + f, i, i * 2 + f * 5);
      });
    } else if (antara(W.gosok, W.sepi)) {
      // ---- menggosok lumut ----
      const s = Math.sin((d - W.gosok) * 24);
      orang(asep, -0.35);
      asep.g.rotation.x = 0.14;
      asep.lenganKa.rotation.x += s * 0.16;
      asep.lenganKi.rotation.x -= s * 0.16;
      const putih = d > W.gosok + 0.75;
      const batu = putih ? batuKinclong[0] : batuPegang;
      tampil(batu, -0.12, 0.12, 3.72, putih ? 0.95 : 1.15, 0.4);
      telapak(asep, true, v);
      tampil(sapuUdang, v.x, 0.42 + s * 0.02, 3.72 + s * 0.12, 0.42);
      sapuUdang.rotation.set(-0.5, 0, 0.1);
      if (putih)
        kilau
          .slice(0, 4)
          .forEach((k, i) =>
            tampil(
              k,
              -0.35 + i * 0.16,
              0.3 + (i % 2) * 0.12,
              4.05,
              0.22 + 0.12 * Math.sin(d * 16 + i * 2),
            ),
          );
      tampil(batuKinclong[1], 0.72, 0.02, 2.4, 1, 1);
      tampil(batuKinclong[2], -1.05, 0.02, 2, 1, 2);
    } else if (antara(W.sepi, W.bingung)) {
      // ---- udang terakhir pindah rumah ----
      const x = -1.25 + (d - W.sepi) * 0.62;
      const langkahan = Math.abs(Math.sin(d * 8));
      tampil(udang[0].g, x, langkahan * 0.045, 0.5, 0.8, 0.95);
      udang[0].kepala.rotation.x = 0.3;
      tampil(koper, x + 0.42, 0.1 + langkahan * 0.04, 0.68, 0.82, 0.3);
      koper.rotation.z = Math.sin(d * 8) * 0.08;
      kilau.forEach((s, i) =>
        tampil(
          s,
          [-1.5, 1.55, -2.3, 2.3, 0.3, -0.7, 0.95][i],
          [0.55, 0.55, 1.1, 1.2, 0.85, 0.2, 0.18][i],
          [0, -0.2, -1.6, -1.8, -2.9, 1.05, 1.12][i],
          0.13 + 0.09 * Math.sin(d * 5 + i * 1.7),
        ),
      );
    } else if (antara(W.bingung, W.rantai) || antara(W.nyambung, W.daun)) {
      orang(asep, -0.7);
      orang(ujang, 0.54);
      tampil(batuKinclong[0], -0.1, 0, 3.8, 0.75, 0.4);
    } else if (antara(W.rantai, W.nyambung) || antara(W.daun, W.pulang)) {
      // ---- bagan: tiap warga muncul dan pergi tepat saat namanya disebut ----
      udara.visible = true;
      const kembali = d >= W.daun;
      const lama = Selesai("r9u7") - T("r9u7");
      const datang = (i: number) =>
        kembali
          ? T("r9u7") + (lama * i) / 4
          : i === 0
            ? W.rantai
            : Frasa("r9u6", i - 1) + 0.55;
      const n = [0, 1, 2, 3].map((i) => muncul(d, datang(i), 0.3));
      const p = [0, 1, 2, 3].map((i) =>
        kembali ? 0 : halus((d - Frasa("r9u8", i) - 0.05) / 0.6),
      );
      const ada = (i: number, besar: number) =>
        p[i] < 0.99 ? besar * n[i] : 0;
      daun.slice(0, 3).forEach((g, i) => {
        // Daun tersapu ke kiri
        tampil(
          g,
          -0.92 + i * 0.2 - p[0] * 1.8,
          0.33 + Math.sin(p[0] * Math.PI) * 0.25,
          0.4 + (i % 2) * 0.05,
          ada(0, 1.9),
        );
        g.rotation.set(-0.15, 0, -0.6 + i * 0.6 + p[0] * 4);
      });
      const jalan =
        p[1] > 0 && p[1] < 1 ? Math.abs(Math.sin(d * 14)) * 0.06 : 0;
      tampil(
        udang[0].g,
        0.68 + p[1] * 1.6,
        jalan,
        0.3,
        ada(1, 0.86),
        p[1] > 0 ? 0.9 : -0.35,
      );
      tampil(
        ikan[1].g,
        -0.62 - p[2] * 2,
        1.5 + Math.sin(d * 3) * 0.03,
        0.3,
        ada(2, 0.7),
        p[2] > 0 ? Math.PI + 0.35 : -0.35,
      );
      tampil(
        burung.g,
        0.62 + p[3] * 1.5,
        2.5 + p[3] * 1.2,
        0.32,
        ada(3, 0.8),
        p[3] > 0 ? -0.3 : Math.PI + 0.3,
      );
      burung.terbang(p[3] > 0.02);
      // Panah dari yang dimakan ke yang memakan
      panah.forEach((s, i) => {
        tampil(
          s,
          [-0.02, 0.1, -0.02][i],
          [0.38, 0.98, 2.08][i],
          0.8,
          0.3 * ada(i, 1) * ada(i + 1, 1) * (1 - p[i]),
        );
        s.material.rotation = [-Math.PI / 2, 0.95, -0.95][i];
      });
    } else if (antara(W.pulang, W.kembali)) {
      // ---- batu dikembalikan, daun jatuh lagi ----
      const u = halus((d - W.pulang) / 0.6);
      orang(asep, -0.62);
      orang(ujang, 0.6, 2.6);
      asep.g.rotation.x = u * 0.12;
      telapak(asep, false, v);
      telapak(asep, true, v2);
      v.lerp(v2, 0.5);
      tampil(
        batuPegang,
        v.x,
        (v.y - 0.05) * (1 - u) + 0.02,
        v.z + 0.16,
        0.95,
        0.4,
      );
      daun.forEach((g, i) => {
        const f = ((d - W.pulang) * 0.55 + ((i * 0.618) % 1)) % 1;
        tampil(
          g,
          -1.6 + ((i * 0.7548) % 1) * 3.2 + Math.sin(f * 8 + i) * 0.15,
          3.1 * (1 - f),
          1.2 + (i % 5) * 0.55,
          1.1,
        );
        g.rotation.set(Math.sin(f * 7 + i) * 0.7, f * 5 + i, i);
      });
    } else if (antara(W.kembali, W.berapa)) {
      // ---- semua warga pulang ----
      const t = d - W.kembali;
      const masuk = (i: number) => halus((t - i * 0.12) / 0.6);
      ikan.forEach((k, i) => {
        const kiri = i !== 1;
        const f = masuk(i + 2);
        const x = [-0.52, 0.52, 0.1][i];
        tampil(
          k.g,
          x + (kiri ? -2.4 : 2.4) * (1 - f),
          [1.55, 1.2, 1.98][i] + Math.sin(d * 3 + i * 2) * 0.04,
          [-0.4, -0.2, -1][i],
          [0.72, 0.62, 0.58][i],
          kiri ? -0.4 : Math.PI + 0.4,
        );
      });
      [
        [-0.72, 0, 0.7, 0.66],
        [0.05, 0, 0.45, 0.72],
        [0.8, 0, 0.7, 0.62],
        [-1.2, 0, -0.2, 0.55],
        [1.25, 0.35, -0.6, 0.5],
      ].forEach(([x, y, z, s], i) => {
        const f = masuk(i);
        const lompat =
          f >= 1
            ? Math.abs(Math.sin(d * 7 + i * 1.3)) * 0.08
            : Math.abs(Math.sin(d * 10)) * 0.04;
        tampil(
          udang[i].g,
          x + (x < 0 ? -1.8 : 1.8) * (1 - f),
          y + lompat,
          z,
          s,
          -x * 0.5,
        );
        if (f >= 1)
          udang[i].tangan.forEach((h, n) =>
            h.rotation.set(-0.9 + Math.sin(d * 12 + i + n) * 0.3, 0, 0),
          );
      });
      tampil(nimfa.g, 0.42 + 1.6 * (1 - masuk(5)), 0, 1.2, 0.58, -0.4);
      tampil(
        siput[0].g,
        -0.3 - (1 - jepit(t / 2.4)) * 0.35,
        0,
        1.25,
        0.75,
        0.4,
      );
      tampil(siput[1].g, -1.55, 0.42, -0.4, 0.7, 0.5);
      daun.forEach((g, i) => {
        const f = (t * 0.32 + ((i * 0.618) % 1)) % 1;
        if (i < 9) {
          tampil(
            g,
            -1.4 + ((i * 0.618) % 1) * 2.8,
            0.045,
            0.95 + ((i * 0.37) % 1) * 0.5,
            0.85 * jepit(t),
          );
          g.rotation.set(-1.35, 0, i * 2.1);
        } else {
          tampil(
            g,
            -1.4 + ((i * 0.7548) % 1) * 2.8 + Math.sin(f * 7 + i) * 0.12,
            3.2 * (1 - f),
            -0.7 + (i % 4) * 0.3,
            1,
          );
          g.rotation.set(
            -0.35 + Math.sin(f * 9) * 0.4,
            Math.sin(i) * 0.5,
            i * 2.1 + f * 3,
          );
        }
      });
    } else {
      // ---- hitung ulang ----
      orang(asep, -0.62);
      orang(kades, 0.66);
      pegangAbsen();
      asep.g.updateMatrixWorld(true);
      asep.kepala.localToWorld(v.set(0, 0.4, 0));
      const lihat = d >= W.kepala;
      const goyang = Math.abs(Math.sin(d * 5)) * 0.012;
      const datang = halus((d - W.kurang - 0.1) / 0.5);
      if (d >= W.kurang + 0.1 || lihat) {
        tampil(sarang, v.x, v.y - 0.02, v.z, 1.1);
        sarang.scale.setScalar(1.1 * muncul(d, W.kurang + 0.35, 0.25) + 0.001);
        tampil(
          burung.g,
          v.x + (1 - datang) * 1.4,
          v.y + 0.05 + (1 - datang) * 1.3 + goyang,
          v.z,
          0.82,
          -0.45,
        );
        burung.terbang(datang < 0.98);
        burung.kepala.rotation.y = lihat ? Math.sin(d * 2.2) * 0.45 : 0;
      }
      const t = (d - W.hap2) / 0.62;
      if (t > 0 && t < 1) {
        // Seekor ikan melompat di belakang mereka: warga berkurang satu
        tampil(
          ikan[0].g,
          -0.2 + t * 0.4,
          Math.sin(Math.PI * t) * 1.75 - 0.3,
          1.6,
          0.46,
        );
        ikan[0].g.rotation.z = 1 - t * 2.1;
        ikan[0].mulut(1);
      }
      mengapung(16);
    }

    cipratan(d);
    sungai.tata(d + 2);
    tataLangit(d, CAHAYA_ALAMI[0], false);
    tataCahaya(CAHAYA_ALAMI[0]);
    kabut.color.setHex(diBawah ? 0x4fb3bb : CAHAYA_ALAMI[0].bawah);
    tataKamera(
      d,
      kamera,
      antara(W.hap + 0.3, W.hap + 0.5) || antara(W.byur + 0.45, W.byur + 0.65)
        ? 0.025
        : 0,
    );
  };
  return { scene, tata, kabut, lensa };
};
