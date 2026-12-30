import * as THREE from "three";
import { CAHAYA_ALAMI, poles } from "./alami";
import { buatCahaya, buatLangit, jepit, kanvas } from "./alat";
import {
  bidik as b,
  buatCipratan,
  buatKamera,
  langkah,
  loncat,
  taruh,
  Z,
} from "./alat-adegan";
import { buatKit } from "./kit";
import { buatLatarSawah, type Rumpun, Z_SAUNG_SAWAH } from "./latar-sawah";
import { buatTokoh, type Pose, type Tokoh } from "./tokoh";
import { perhalus } from "./tokoh-alami";
import { EP9 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP9;

export const WAKTU_BONEKA = {
  asepTanya: T("e9a1") - 0.1,
  aturan: T("e9k2") - 0.1,
  sapa: T("e9a2") - 0.1,
  jawab: T("e9u1") - 0.45,
  beku: T("e9lari") - 0.1,
  teriak: T("e9a3") - 0.1,
  kabur: Selesai("e9a3") - 0.35,
  esok: T("e9p1") + 0.45,
  bukaGoni: T("e9buka"),
  galak: T("e9s2") - 0.05,
  bisik: T("e9a4") - 0.1,
  semua: T("e9s3") - 0.75,
  gemetar: Selesai("e9s3") + 0.1,
};
const W = WAKTU_BONEKA;

/** Pagi: cahaya keemasan rendah dari samping. */
const PAGI = {
  ...CAHAYA_ALAMI[0],
  atas: 0x5aa6dc,
  bawah: 0xf6e6c4,
  surya: 0xffe2ae,
  kuat: 1,
  arah: [8, 7, 6],
};

export const buatBonekaSawah = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { tataLangit } = buatLangit(scene, true);
  const latar = buatLatarSawah(kit);
  latar.orang.visible = false;
  latar.air.visible = false;
  latar.airJauh.color.setHex(0xb08a50);

  // ---- pematang lebar di depan tempat tokoh berdiri ----
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.repeat.set(12, 4);
  mesh(
    new THREE.PlaneGeometry(44, 14).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0xa3cc62, map: rumput }),
    0,
    0,
    8.6,
  );
  const jalan = kanvas(512, 512, (c) => {
    c.fillStyle = "#c69a63";
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 700; i++) {
      c.fillStyle = i % 3 ? "rgba(140,96,52,.25)" : "rgba(238,208,160,.35)";
      c.beginPath();
      c.ellipse(
        (i * 197.3) % 512,
        (i * 89.7 + (i % 13) * 31) % 512,
        2 + (i % 5) * 1.6,
        1 + (i % 4),
        i,
        0,
        7,
      );
      c.fill();
    }
  });
  jalan.wrapS = jalan.wrapT = THREE.RepeatWrapping;
  jalan.repeat.set(12, 1);
  mesh(
    new THREE.PlaneGeometry(44, 2.6).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: jalan }),
    0,
    0.006,
    3.55,
  );
  mesh(new THREE.BoxGeometry(44, 0.3, 0.5), M(0x8a6238), 0, -0.155, 1.66);
  // Rumpun rumput di tepi jalan
  for (let i = 0; i < 46; i++) {
    const g = kit.blendMesh("rumput", null);
    g.position.set(
      -9 + ((i * 0.618) % 1) * 18,
      0,
      i % 3 ? 1.95 + ((i * 7) % 4) * 0.06 : 5.05 + ((i * 5) % 6) * 0.3,
    );
    g.rotation.y = i * 2.4;
    g.scale.setScalar(0.8 + (i % 4) * 0.18);
    scene.add(g);
  }

  const padi: Rumpun[] = Array.from({ length: 46 * 13 }, (_, i) => ({
    x: -10.4 + (i % 46) * 0.46 + ((i * 7) % 5) * 0.03,
    z: 1.05 - Math.floor(i / 46) * 0.47,
    model: 2 as const,
    skala: 0.98 + ((i * 13) % 7) * 0.03,
    putar: i * 1.7,
  }));
  latar.ladang(padi);
  latar.tataJauh(2);

  // ---- kepala karung goni bermata kancing ----
  const goniTex = kanvas(256, 256, (c) => {
    c.fillStyle = "#cfa86a";
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 256; i += 6) {
      c.fillStyle = "rgba(110,76,34,.28)";
      c.fillRect(i, 0, 2, 256);
      c.fillStyle = "rgba(255,232,180,.22)";
      c.fillRect(0, i, 256, 2);
    }
  });
  goniTex.wrapS = goniTex.wrapT = THREE.RepeatWrapping;
  goniTex.repeat.set(3, 2);
  const goni = new THREE.MeshLambertMaterial({ map: goniTex });
  const jerami = M(0xe6c46c);
  const seberkas = (
    induk: THREE.Object3D,
    y: number,
    r: number,
    n: number,
    p: number,
  ) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const j = mesh(
        new THREE.ConeGeometry(0.014, p + ((i * 7) % 3) * 0.02, 5),
        jerami,
        Math.cos(a) * r,
        y,
        Math.sin(a) * r,
        induk,
      );
      j.rotation.set(Math.PI - Math.sin(a) * 0.45, 0, Math.cos(a) * 0.45);
    }
  };
  const topengGoni = () => {
    const g = new THREE.Group();
    const bola = mesh(
      new THREE.SphereGeometry(0.415, 36, 26),
      goni,
      0,
      -0.01,
      0,
      g,
    );
    bola.scale.set(1, 0.98, 0.97);
    [-1, 1].forEach((s) => {
      const k = mesh(
        new THREE.CylinderGeometry(0.066, 0.066, 0.03, 22),
        M(s < 0 ? 0x2b2320 : 0x7a2f28),
        s * 0.14,
        0.04,
        0.385,
        g,
      );
      k.rotation.set(Math.PI / 2 - 0.05, 0, -s * 0.32);
      [-0.018, 0.018].forEach((x) =>
        mesh(
          new THREE.SphereGeometry(0.008, 8, 6),
          M(0xf4e8cc),
          s * 0.147 + x,
          0.042,
          0.408,
          g,
        ),
      );
    });
    // Senyum jahitan
    for (let i = 0; i < 7; i++) {
      const u = (i / 6 - 0.5) * 2;
      const x = u * 0.15;
      const y = -0.17 + u * u * 0.05;
      const j = mesh(
        new THREE.CapsuleGeometry(0.008, 0.045, 4, 8),
        M(0x4a2d18),
        x,
        y,
        Math.sqrt(0.402 ** 2 - x * x - y * y) + 0.004,
        g,
      );
      j.rotation.z = u * 0.4;
    }
    const tambal = mesh(
      new THREE.BoxGeometry(0.13, 0.11, 0.012),
      M(0xb5543c),
      0.245,
      -0.13,
      0.295,
      g,
    );
    tambal.rotation.set(0.35, 0.7, 0.15);
    seberkas(g, -0.4, 0.17, 16, 0.12);
    return g;
  };

  /** Warga yang menyamar: baju tambalan, jerami di manset, dan tiang di punggung. */
  const boneka = (baju: number, benih: number) => {
    const spek = { ...kit.CHIBI.ujang, shirt: baju, towel: 0 };
    const t = buatTokoh(kit, spek, benih);
    perhalus(kit, t, spek, false);
    [t.lenganKi, t.lenganKa].forEach((l) => seberkas(l, -0.2, 0.06, 10, 0.12));
    seberkas(t.g, 0.36, 0.22, 18, 0.13);
    mesh(
      new THREE.BoxGeometry(0.12, 0.12, 0.02),
      M(0xd9a441),
      0.08,
      0.6,
      0.235,
      t.g,
    );
    const kayu = M(0x7a5a34);
    mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 1.05, 8),
      kayu,
      0,
      0.5,
      -0.27,
      t.g,
    );
    mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 1.5, 8).rotateZ(Math.PI / 2),
      kayu,
      0,
      0.78,
      -0.25,
      t.g,
    );
    const topeng = topengGoni();
    t.kepala.add(topeng);
    t.g.scale.setScalar(1.1);
    scene.add(t.g);
    poles(t.g);
    return { ...t, topeng };
  };
  const ujang = boneka(0x8f7a4c, 3.7);
  const lain = [0x7a5a6e, 0x5f7a86, 0x9a5b3c, 0x6f8450].map((w, i) =>
    boneka(w, 5 + i * 1.7),
  );
  // Saat topeng terpasang, muka di bawahnya disembunyikan supaya tidak menembus.
  const wajah = [ujang, ...lain].map((t) =>
    t.kepala.children.filter((o) => {
      if (o === t.topeng) return false;
      const ukuran = new THREE.Box3().setFromObject(o);
      return ukuran.max.x - ukuran.min.x < 1;
    }),
  );

  // ---- tokoh ----
  const asep = buatTokoh(kit, kit.CHIBI.asep, 1);
  const siti = buatTokoh(kit, kit.CHIBI.siti, 2.3);
  const kades = buatTokoh(kit, kit.CHIBI.kades, 0.6);
  (
    [
      [asep, kit.CHIBI.asep],
      [siti, kit.CHIBI.siti],
      [kades, kit.CHIBI.kades],
    ] as [Tokoh, object][]
  ).forEach(([t, spek]) => {
    t.g.scale.setScalar(1.1);
    scene.add(t.g);
    perhalus(kit, t, spek, false);
    poles(t.g);
  });
  const topengLepas = topengGoni();
  topengLepas.scale.setScalar(1.1);
  scene.add(topengLepas);

  const debu = buatCipratan(
    scene,
    new THREE.MeshBasicMaterial({ color: 0xe9d3a4 }),
    [[W.kabur + 0.05, -0.5, 3, 0.45]],
  );
  // Butir keringat boneka yang gemetar
  const keringat = Array.from({ length: 16 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.026, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xbfeaff }),
    );
    m.scale.y = 1.5;
    m.userData.i = i;
    scene.add(m);
    return m;
  });

  // ---- naskah gerak ----
  const rentang: Pose = { kiri: [0, 1.5], kanan: [0, 1.5] };
  const gerakUjang: [number, Pose][] = [
    [0, rentang],
    [W.jawab, { ...rentang, hadap: -0.28, kepala: [0.05, -0.55, 0.08] }],
    [W.esok, rentang],
    [
      T("e9u2") - 0.15,
      { ...rentang, hadap: -0.2, kepala: [0.04, -0.45, 0.08] },
    ],
    [
      Selesai("e9u2") + 0.12,
      { ...rentang, hadap: -0.05, kepala: [0, -0.1, 0] },
    ],
    [
      W.bukaGoni + 0.3,
      { ...rentang, hadap: -0.2, kepala: [-0.06, -0.1, 0], mata: 1.5 },
    ],
    [
      Frasa("e9s2", 1),
      { ...rentang, hadap: -0.15, kepala: [0.06, 0.35, 0.08], mata: 1.2 },
    ],
    [W.semua, { ...rentang, hadap: 0, kepala: [0.1, 0.35, 0.05], mata: 1.2 }],
  ];
  const gerakLain: [number, Pose][] = [
    [0, rentang],
    [W.gemetar, { ...rentang, kepala: [0.05, 0, 0] }],
  ];
  const gerakAsep: [number, Pose][] = [
    [0, { hadap: 0.5, kepala: [0, 0.1, 0.08] }],
    [
      T("e9a1"),
      { hadap: 0.3, kanan: [1.15, 0.4], kepala: [0, -0.2, 0.12], mata: 1.1 },
    ],
    [W.aturan, { hadap: 0.2, kepala: [0, -0.4, 0] }],
    [
      W.sapa,
      { hadap: 0.35, kiri: [0.1, 0.9], kepala: [0.12, 0.1, 0.12], mata: 0.85 },
    ],
    [
      Frasa("e9a2", 1),
      { hadap: 0.45, kanan: [0.5, 2.1], kepala: [0.05, 0.2, -0.1], mata: 0.8 },
    ],
    [Selesai("e9a2") + 0.1, { hadap: 0, kepala: [0, -0.25, 0] }],
    [Selesai("e9u1") - 0.3, { hadap: 0.1, kepala: [0, 0, 0], mata: 1.5 }],
    [W.beku + 0.15, { hadap: 0.45, kepala: [0, 0.25, 0], mata: 1.55 }],
    [
      W.teriak,
      { kiri: [0.3, 2.6], kanan: [0.3, 2.6], kepala: [-0.18, 0, 0], mata: 1.6 },
    ],
    [
      W.kabur,
      {
        kiri: [2.4, 0.3],
        kanan: [2.4, 0.3],
        hadap: -1.5,
        kepala: [-0.1, 0, 0],
      },
    ],
    [W.bisik, { hadap: 0.5, kiri: [0.2, 0.2], kepala: [0.05, 0.1, 0.1] }],
    [T("e9k3"), { hadap: 0.45, kepala: [0, 0.1, 0], mata: 1.1 }],
  ];
  const gerakKades: [number, Pose][] = [
    [0, { hadap: 0.55 }],
    [
      T("e9k1") - 0.2,
      { hadap: 0.55, kanan: [1.6, -0.55], kepala: [0.28, 0.05, 0] },
    ],
    [Selesai("e9k1") + 0.1, { hadap: 0.4, kepala: [0, -0.2, 0] }],
    [
      W.aturan,
      {
        hadap: -0.35,
        kiri: [0.9, 0.7],
        kanan: [0.1, 0.9],
        kepala: [0, -0.1, 0],
      },
    ],
    [W.bisik, { hadap: -0.4, kiri: [0.05, 0.9], kanan: [0.05, 0.9] }],
    [
      T("e9k3"),
      {
        hadap: -0.3,
        kanan: [1.1, 0.6],
        kiri: [0.05, 0.9],
        kepala: [0.08, 0, -0.06],
      },
    ],
  ];
  const gerakSiti: [number, Pose][] = [
    [0, {}],
    [
      T("e9s1") - 0.1,
      { hadap: 0.4, kanan: [0.6, 2.2], kepala: [0, 0.1, 0.14], mata: 0.95 },
    ],
    [T("e9u2"), { hadap: 0.45, kepala: [0, 0.1, -0.06], mata: 0.75 }],
    [W.bukaGoni, { hadap: 0.6, kanan: [1.9, 0.35], kepala: [-0.05, 0.1, 0] }],
    [
      W.galak,
      { hadap: 0.5, kanan: [0.3, 2.3], kiri: [0.1, 0.9], kepala: [0, 0.1, 0] },
    ],
    [
      Frasa("e9s2", 1),
      {
        hadap: 0.55,
        kanan: [1.5, 0.2],
        kiri: [0.1, 0.9],
        kepala: [0.08, 0.1, 0],
      },
    ],
    [W.semua, { hadap: 0, kiri: [0.1, 0.9], kanan: [0.1, 0.9] }],
    [
      T("e9s3") - 0.1,
      { kiri: [0.3, 2], kanan: [0.3, 2], kepala: [-0.06, 0, 0.06] },
    ],
    [
      W.gemetar + 0.35,
      {
        kiri: [0.1, 0.9],
        kanan: [0.1, 0.9],
        kepala: [0.08, 0, 0.1],
        mata: 0.75,
      },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.7, 8.4), ke: b(0, 1.45, 6), lama: 1.1 },
      { mulai: W.asepTanya, dari: b(0, 1.45, 6.4), ke: b(0, 1.42, 6) },
      { mulai: W.sapa, dari: b(0, 1.42, 6), ke: b(0, 1.38, 5.4) },
      {
        mulai: W.jawab,
        dari: b(0.42, 1.3, 4.9, 2.6),
        ke: b(0.42, 1.3, 4.2, 2.6),
      },
      { mulai: W.beku, dari: b(-0.5, 1.3, 4), ke: b(-0.5, 1.32, 3.1) },
      {
        mulai: W.teriak,
        dari: b(-0.5, 1.45, 4.3),
        ke: b(-0.2, 1.5, 6.2),
        lama: 0.9,
      },
      { mulai: W.esok, dari: b(0, 1.6, 7.4), ke: b(0, 1.42, 5.9), lama: 1.6 },
      {
        mulai: W.bukaGoni,
        dari: b(0, 1.42, 5.9),
        ke: b(0, 1.4, 5.5),
        lama: 0.5,
      },
      { mulai: W.bisik, dari: b(0, 1.4, 5.8), ke: b(0, 1.38, 5.2) },
      {
        mulai: W.semua,
        dari: b(0, 1.4, 5.8, 2.6),
        ke: b(0, 1.6, 9.6, 2.6),
        lama: 1.3,
      },
    ],
    Z_SAUNG_SAWAH,
    TOTAL_DETIK,
  );

  const tataCahaya = buatCahaya(scene);
  scene.traverse((o) => {
    if (o instanceof THREE.DirectionalLight) o.shadow.radius = 5;
  });
  const kabut = new THREE.Fog(PAGI.bawah, 18, 210);

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    [asep.g, siti.g, kades.g, ujang.g, ...lain.map((l) => l.g)].forEach(
      (o) => (o.visible = false),
    );
    topengLepas.visible = false;
    const ZB = 2.25;

    if (d < W.asepTanya) {
      taruh(kades.g, -0.6, 0, Z);
      taruh(ujang.g, 0.6, 0, ZB);
    } else if (d < W.sapa) {
      taruh(asep.g, -0.62, 0, Z);
      taruh(kades.g, 0.62, 0, Z);
    } else if (d < W.jawab) {
      taruh(asep.g, -0.6, 0, Z);
      taruh(ujang.g, 0.6, 0, ZB);
    } else if (d < W.beku) taruh(ujang.g, 0.42, 0, ZB);
    else if (d < W.esok) {
      const lari = Math.pow(jepit((d - W.kabur) / 0.7), 1.6);
      taruh(asep.g, -0.5 - lari * 4, loncat(d, W.teriak, 0.28, 0.45), Z);
      if (d >= W.teriak) taruh(ujang.g, 0.75, 0, ZB);
    } else if (d < W.bisik) {
      taruh(siti.g, -0.55, 0, Z);
      taruh(ujang.g, 0.58, 0, ZB);
    } else if (d < W.semua) {
      taruh(asep.g, -0.55, 0, Z);
      taruh(kades.g, 0.55, 0, Z);
    } else {
      taruh(siti.g, 0, 0, 3.7);
      taruh(ujang.g, 0.72, 0, 2.4);
      const gemetar = jepit((d - W.gemetar) / 0.2);
      lain.forEach((l, i) =>
        taruh(
          l.g,
          [-1.5, -0.72, 1.5, 0][i] + Math.sin(d * 62 + i * 2) * 0.016 * gemetar,
          i === 3 ? 0.85 : 0,
          [1.95, 2.4, 1.95, 1.2][i],
        ),
      );
    }

    asep.pose(d, gerakAsep, mulutPada("asep", d));
    kades.pose(d, gerakKades, mulutPada("kades", d));
    siti.pose(d, gerakSiti, mulutPada("siti", d), antara(W.galak, W.bisik));
    ujang.pose(d, gerakUjang, mulutPada("ujang", d), d >= W.bukaGoni);
    lain.forEach((l, i) => {
      l.pose(d, gerakLain, 0);
      if (d >= W.gemetar) l.kepala.rotation.z += Math.sin(d * 55 + i) * 0.03;
    });
    langkah(asep, d * 1.7, antara(W.kabur, W.esok) ? 1.5 : 0);

    // Topeng goni Ujang ditarik lalu terlempar ke atas.
    const lepas = d >= W.bukaGoni + 0.25;
    ujang.topeng.visible = !lepas;
    [ujang, ...lain].forEach((_, i) =>
      wajah[i].forEach((o) => {
        if (i || !lepas) o.visible = false;
        else o.visible = true;
      }),
    );
    if (lepas) ujang.pose(d, gerakUjang, mulutPada("ujang", d), true);
    const u = d - W.bukaGoni - 0.25;
    if (lepas && u < 0.9 && d < W.bisik) {
      taruh(
        topengLepas,
        0.58 + u * 1.5,
        1.33 + u * 4.4 - u * u * 5.2,
        ZB + 0.6,
      );
      topengLepas.rotation.set(u * 5, u * 3, -u * 6);
    }

    keringat.forEach((m) => {
      const { i } = m.userData;
      const t = lain[i % 4];
      const f = (d * 1.3 + i * 0.37) % 1;
      m.visible = d >= W.gemetar + 0.15;
      m.position.set(
        t.g.position.x + (i % 8 < 4 ? -1 : 1) * (0.42 + f * 0.2),
        1.55 + f * 0.5 - f * f * 0.9,
        t.g.position.z + 0.2,
      );
    });

    debu(d);
    latar.pantulan.tata(d, 0);
    tataLangit(d, PAGI, false);
    tataCahaya(PAGI);
    latar.angin.waktu.value = d;
    tataKamera(
      d,
      kamera,
      antara(W.teriak, W.teriak + 0.5) || antara(W.galak, W.galak + 0.25)
        ? 0.03
        : 0,
    );
  };
  return { scene, tata, kabut, lensa };
};
