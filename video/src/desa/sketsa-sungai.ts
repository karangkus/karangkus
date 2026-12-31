import * as THREE from "three";
import { CAHAYA_ALAMI } from "./alami";
import { buatCahaya, buatLangit } from "./alat";
import {
  bidik as b,
  buatCipratan,
  buatKamera,
  type Sudut,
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

/** Papan cerita No. S9: detik ke-n menampilkan panel ke-n. */
export const JUMLAH_PANEL = 12;

export const buatSketsaSungai = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { pendar, tataLangit } = buatLangit(scene, true);
  const sungai = buatLatarSungai(kit);
  const atas = new THREE.Group();
  atas.add(...scene.children);
  scene.add(atas);
  const bawah = buatBawahAir(kit);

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
      [5.62, 0.42, 3.1, 1.25],
      [5.8, 0.42, 3.1, 0.5],
    ],
    1.5,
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

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const ujang = pemain(kit, "ujang", 3.7);
  const kades = pemain(kit, "kades", 0.6);
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const catat: Pose = { kiri: [1.25, -0.1], kanan: [1.1, -0.15] };
  const gerakAsep: Gerak = [
    [0, { kiri: [1.35, 0.3], hadap: 0.4, kepala: [0, 0.15, 0.1], mata: 1.35 }],
    [
      1,
      {
        kiri: [0.7, 1.1],
        kanan: [0.7, 1.1],
        hadap: 0.15,
        kepala: [-0.05, 0.1, 0.14],
        mata: 0.8,
      },
    ],
    [
      6,
      {
        kiri: [2, -0.35],
        kanan: [2, -0.35],
        hadap: 0.5,
        kepala: [-0.1, 0.15, 0],
        mata: 1.65,
      },
    ],
    [
      7,
      {
        kiri: [0.85, 0],
        kanan: [0.8, 0.1],
        hadap: 0.35,
        kepala: [0.15, 0.1, 0.05],
        mata: 0.85,
      },
    ],
    [
      11,
      {
        ...PINGGANG,
        kanan: [0.8, 0.9],
        hadap: 0.2,
        kepala: [0, 0.05, 0],
        mata: 0.8,
      },
    ],
  ];
  const gerakKades: Gerak = [
    [
      0,
      {
        ...catat,
        kanan: [2.5, 0.3],
        hadap: -0.25,
        kepala: [0, -0.05, 0],
        mata: 1.15,
      },
    ],
    [11, { ...catat, hadap: -0.45, kepala: [-0.12, -0.15, 0.05], mata: 1.25 }],
  ];
  const gerakUjang: Gerak = [
    [
      0,
      {
        ...PINGGANG,
        kiri: [1.05, 0.35],
        hadap: -0.35,
        kepala: [0.12, -0.1, 0.05],
      },
    ],
    [7, { ...PINGGANG, hadap: -0.4, kepala: [0, -0.1, 0.08], mata: 0.6 }],
  ];

  const sudut: Sudut[] = [
    b(0, 1.3, 6.6),
    b(0, 1.25, 6.2),
    b(0, 0.85, 5.3, 0, 0.8),
    b(0, 0.62, 2.9, 0.4, 0.75),
    b(0, 0.5, 2.9, 0.4, 0.75),
    b(0.05, 0.85, 4.5, 0, 0.9),
    b(0.05, 1.35, 6.1),
    b(0, 1.25, 6.2),
    b(0, 0.7, 4, 0, 0.75),
    b(0, 1.75, 6.6, 0, 1.75),
    b(0, 0.85, 4.8, 0, 0.95),
    b(0, 1.45, 6),
  ].map((s, i) => ({ mulai: i, dari: s, ke: s }));
  const { lensa, tataKamera } = buatKamera(sudut, Z_TERJUN - 3, JUMLAH_PANEL);
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 210);
  const v = new THREE.Vector3();
  const tampil = (
    o: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    s = 1,
    ry = 0,
  ) => {
    o.visible = true;
    o.position.set(x, y, z);
    o.scale.setScalar(s);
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
    atap,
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
    asep.g,
    ujang.g,
    kades.g,
  ];

  /** Menata panel. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const n = Math.min(JUMLAH_PANEL - 1, Math.floor(d));
    const diBawah = [2, 3, 4, 5, 8, 9, 10].includes(n);
    semua.forEach((o) => (o.visible = false));
    atas.visible = !diBawah;
    bawah.g.visible = diBawah;
    bawah.tata(d + 3, n === 8);
    asep.pose(d + 0.7, gerakAsep, [0, 1, 6, 7, 11].includes(n) ? 0.6 : 0);
    ujang.pose(d + 0.7, gerakUjang, 0);
    kades.pose(d + 0.7, gerakKades, n === 0 ? 0.8 : 0);
    burung.terbang(n === 6);
    ikan.forEach((i) => i.mulut(0.15));
    const y = DASAR_SUNGAI;
    const berdaun = (
      jml: number,
      f: (i: number) => [number, number, number, number],
    ) =>
      daun.slice(0, jml).forEach((g, i) => {
        const [x, t, z, s] = f(i);
        tampil(g, x, t, z, s);
        g.rotation.set(
          -1.35 + Math.sin(i * 2) * 0.3,
          Math.sin(i) * 0.3,
          i * 2.1,
        );
      });
    const mengapung = (jml: number) =>
      berdaun(jml, (i) => [
        -1.9 + ((i * 0.618) % 1) * 3.8,
        0.03,
        -1.6 + ((i * 0.7548) % 1) * 3.6,
        1.1,
      ]);

    if (n === 0) {
      tampil(kades.g, 0.62, y, 3, 1.1, kades.g.rotation.y);
      tampil(asep.g, -0.64, y, 3, 1.1, asep.g.rotation.y);
      telapak(kades, false, v);
      tampil(absen, v.x + 0.1, v.y + 0.02, v.z + 0.06, 1, 0.3);
      absen.rotation.x = 0.6;
      mengapung(14);
    } else if (n === 1) {
      tampil(asep.g, -0.68, y, 3, 1.1, asep.g.rotation.y);
      tampil(ujang.g, 0.55, y, 3, 1.1, ujang.g.rotation.y);
      tampil(batuPegang, -0.05, -0.02, 3.6, 1.05, 0.4);
      mengapung(14);
    } else if (n === 2) {
      tampil(atap, 0, 1.35, 0, 1.1, 0.3);
      atap.rotation.z = 0.16;
      gelap.visible = true;
      gelap.position.set(0, 0.52, -0.35);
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
      intip.forEach((g, i) => tampil(g, TITIK[i][0], TITIK[i][1], 0.02, 1));
      tampil(udang[0].g, -0.52, 0, 0.75, 0.62, 0.35);
      tampil(siput[0].g, 0.6, 0, 0.85, 0.9, -0.4);
      tampil(nimfa.g, 0.06, 0, 0.72, 0.62, -0.1);
      berdaun(7, (i) => [-1.5 + i * 0.5, 0.05, 1 + (i % 3) * 0.2, 1]);
    } else if (n === 3) {
      tampil(udang[0].g, -0.1, 0, 0.4, 0.98, 0.28);
      udang[0].tangan[1].rotation.x = -0.35;
      tampil(sapuUdang, 0.26, 0.24, 0.78, 0.85);
      sapuUdang.rotation.z = -0.12;
      tampil(udang[1].g, -1.0, 0, -0.9, 0.7, 0.6);
      tampil(udang[2].g, 1.0, 0.36, -0.75, 0.6, -0.5);
      berdaun(9, (i) => [
        -0.75 + ((i * 0.618) % 1) * 1.7,
        0.04,
        0.85 + ((i * 0.37) % 1) * 0.5,
        0.95,
      ]);
    } else if (n === 4) {
      tampil(nimfa.g, 0, 0, 0.3, 0.95, 0.4);
      tampil(udang[3].g, -1.15, 0, -1.3, 0.6, 0.8);
      tampil(siput[1].g, 1.0, 0, -0.9, 0.85, -0.7);
      berdaun(5, (i) => [-0.9 + i * 0.45, 0.04, 1.05, 0.9]);
    } else if (n === 5) {
      tampil(ikan[1].g, -0.35, 1.3, 0.1, 1.08, -0.62);
      ikan[1].mulut(1);
      [
        [0.62, 1.0, 0.75, 0.5],
        [0.55, 0, 0.75, 0.55],
        [1.05, 0.1, 0.1, 0.55],
        [-0.2, 0, 0.95, 0.55],
      ].forEach(([x, t, z, s], i) => {
        tampil(udang[i].g, x, t, z, s, 0.5);
        if (!i) udang[i].g.rotation.set(-0.3, 0.6, -0.7);
      });
      berdaun(6, (i) => [-1.2 + i * 0.48, 0.04, 1.15, 0.9]);
    } else if (n === 6) {
      tampil(asep.g, -0.72, y, 3, 1.1, asep.g.rotation.y);
      tampil(burung.g, 0.38, 0.85, 3, 1.1, 0.25);
      burung.g.rotation.z = 0.42;
      tampil(ikan[1].g, 0, 0, 0, 0.36);
      burung.g.updateMatrixWorld(true);
      burung.kepala.localToWorld(v.set(0.52, -0.02, 0));
      ikan[1].g.position.copy(v);
      ikan[1].g.position.z += 0.06;
      ikan[1].g.rotation.set(0, 0, 1.25);
      ikan[1].mulut(0.7);
      mengapung(10);
    } else if (n === 7) {
      tampil(asep.g, -0.6, y, 3, 1.1, asep.g.rotation.y);
      tampil(ujang.g, 0.66, y, 2.3, 1.1, ujang.g.rotation.y);
      telapak(asep, true, v);
      tampil(sapuAsep, v.x + 0.02, v.y - 0.38, v.z + 0.05, 1.05);
      sapuAsep.rotation.z = -0.2;
      tampil(karung, 0.5, -0.12, 3.5, 0.85);
      berdaun(8, (i) => [
        0.5 + Math.sin(i * 2.4) * 0.17,
        0.38 + (i % 3) * 0.05,
        3.5 + Math.cos(i * 2.4) * 0.14,
        1,
      ]);
      batuKinclong.forEach((g, i) =>
        tampil(g, [-0.95, -0.25, 1.05][i], 0.02, [1.6, 3.95, 1.1][i], 1, i),
      );
    } else if (n === 8) {
      tampil(udang[0].g, 0.05, 0, 0.5, 0.92, 0.75);
      udang[0].kepala.rotation.x = 0.25;
      tampil(koper, 0.5, 0, 0.72, 1.05, 0.3);
      kilau.forEach((s, i) =>
        tampil(
          s,
          [-1.5, 1.55, -2.3, 2.3, 0.3, -0.7, 0.95][i],
          [0.55, 0.55, 1.1, 1.2, 0.85, 0.2, 0.18][i],
          [0, -0.2, -1.6, -1.8, -2.9, 1.05, 1.12][i],
          0.24,
        ),
      );
    } else if (n === 9) {
      berdaun(3, (i) => [-0.22 + i * 0.22, 0.32, 0.4 + (i % 2) * 0.05, 1.9]);
      daun
        .slice(0, 3)
        .forEach((g, i) => g.rotation.set(-0.15, 0, -0.6 + i * 0.6));
      tampil(udang[0].g, 0, 0.98, 0.3, 0.72, 0.5);
      tampil(ikan[0].g, 0.05, 2.2, 0.3, 0.72, -0.35);
      tampil(burung.g, -0.05, 2.95, 0.3, 0.9, -0.3);
      panah.forEach((s, i) => tampil(s, 0, [0.78, 1.78, 2.72][i], 0.8, 0.27));
    } else if (n === 10) {
      ikan.forEach((k, i) =>
        tampil(
          k.g,
          [-0.62, 0.6, 0.1][i],
          [1.55, 1.25, 2][i],
          [-0.4, -0.2, -1][i],
          [0.78, 0.66, 0.6][i],
          [-0.4, Math.PI + 0.4, -0.3][i],
        ),
      );
      [
        [-0.75, 0, 0.7, 0.68],
        [0.05, 0, 0.45, 0.72],
        [0.85, 0, 0.75, 0.62],
        [-1.2, 0, -0.2, 0.55],
        [1.25, 0.35, -0.6, 0.5],
      ].forEach(([x, t, z, s], i) => tampil(udang[i].g, x, t, z, s, -x * 0.5));
      tampil(nimfa.g, 0.45, 0, 1.25, 0.6, -0.4);
      tampil(siput[0].g, -0.3, 0, 1.3, 0.75, 0.4);
      tampil(siput[1].g, -1.55, 0.42, -0.4, 0.7, 0.5);
      berdaun(22, (i) =>
        i < 12
          ? [
              -1.5 + ((i * 0.618) % 1) * 3,
              0.04,
              0.9 + ((i * 0.37) % 1) * 0.6,
              0.85,
            ]
          : [
              -1.4 + ((i * 0.618) % 1) * 2.8,
              0.9 + ((i * 0.7548) % 1) * 2.2,
              -0.6 + (i % 4) * 0.3,
              1.1,
            ],
      );
    } else {
      tampil(asep.g, -0.6, y, 3, 1.1, asep.g.rotation.y);
      tampil(kades.g, 0.64, y, 3, 1.1, kades.g.rotation.y);
      telapak(kades, false, v);
      tampil(absen, v.x + 0.1, v.y + 0.02, v.z + 0.06, 1, 0.3);
      absen.rotation.x = 0.6;
      asep.g.updateMatrixWorld(true);
      asep.kepala.localToWorld(v.set(0, 0.4, 0));
      tampil(sarang, v.x, v.y - 0.02, v.z, 1.1);
      tampil(burung.g, v.x, v.y + 0.05, v.z, 0.82, -0.45);
      mengapung(16);
    }
    if (n === 10) {
      daun
        .slice(12, 22)
        .forEach((g, i) => g.rotation.set(-0.35, Math.sin(i) * 0.5, i * 2.1));
    }

    cipratan(d);
    sungai.tata(d + 2);
    tataLangit(4, CAHAYA_ALAMI[0], false);
    tataCahaya(CAHAYA_ALAMI[0]);
    kabut.color.setHex(diBawah ? 0x4fb3bb : CAHAYA_ALAMI[0].bawah);
    tataKamera(d, kamera);
  };
  return { scene, tata, kabut, lensa };
};
