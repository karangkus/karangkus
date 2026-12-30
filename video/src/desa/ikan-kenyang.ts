import * as THREE from "three";
import { halus, jepit, muncul } from "./alat";
import {
  bidik as b,
  buatCipratan,
  buatKamera,
  langkah,
  loncat,
  taruh,
  Z,
} from "./alat-adegan";
import { duduk, type Gerak, pemain, telapak } from "./babak";
import { buatKit } from "./kit";
import { buatLatarKolam, Z_SAUNG } from "./latar-kolam";
import type { Pose } from "./tokoh";
import { EP7 } from "../waktu";
import { CAHAYA_ALAMI } from "./alami";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP7;

export const WAKTU_KENYANG = {
  kasihan: T("e7a1") - 0.12,
  lapar: T("e7u2") - 0.12,
  tuang: T("e7tuang") - 0.1,
  pagi: T("e7p1") + 0.45,
  megap: T("e7u3") - 0.12,
  busuk: Frasa("e7u3", 1),
  celaka: T("e7a3") - 0.12,
  cukup: T("e7u4") - 0.12,
  makan: T("e7p2") + 0.45,
  nambah: T("e7a4") - 0.1,
  geleng: T("e7geleng") - 0.05,
  sindir: T("e7u5") - 0.1,
};
const W = WAKTU_KENYANG;

/** Pagi keruh: matahari pucat sesudah semalaman pakan membusuk. */
const PAGI_KERUH = {
  ...CAHAYA_ALAMI[0],
  atas: 0x7fa6b8,
  bawah: 0xe6e2c4,
  surya: 0xf6e4b4,
  kuat: 0.8,
};

export const buatIkanKenyang = () => {
  const kit = buatKit();
  const { scene, M, MT, mesh } = kit;
  const { putih, kabut, tataLatar } = buatLatarKolam(kit);

  // Tiang dermaga di tengah menutupi ikan
  scene.children.forEach((o) => {
    if (Math.abs(o.position.x) < 0.01 && Math.abs(o.position.z - 1.48) < 0.01)
      o.visible = false;
  });

  // ---- ikan ----
  const buatIkan = (warna: number, perut: number) => {
    const g = new THREE.Group();
    const badan = mesh(
      new THREE.SphereGeometry(0.2, 30, 22),
      M(warna),
      0,
      0,
      0,
      g,
    );
    badan.scale.set(0.82, 1.5, 0.9);
    const p = mesh(
      new THREE.SphereGeometry(0.19, 26, 18),
      M(perut),
      0,
      -0.02,
      0.028,
      g,
    );
    p.scale.set(0.74, 1.38, 0.85);
    [-1, 1].forEach((s) => {
      const sirip = mesh(
        new THREE.SphereGeometry(0.1, 16, 12),
        M(warna),
        s * 0.2,
        -0.06,
        0.02,
        g,
      );
      sirip.scale.set(1, 0.6, 0.22);
      sirip.rotation.z = -s * 0.6;
    });
    const punggung = mesh(
      new THREE.SphereGeometry(0.12, 16, 12),
      M(warna),
      0,
      0.02,
      -0.17,
      g,
    );
    punggung.scale.set(0.18, 1.3, 0.9);
    const mata = [-1, 1].map((s) => {
      const m = new THREE.Group();
      m.position.set(s * 0.1, 0.14, 0.125);
      m.rotation.y = s * 0.5;
      g.add(m);
      const a = mesh(
        new THREE.SphereGeometry(0.058, 20, 14),
        putih,
        0,
        0,
        0,
        m,
      );
      a.castShadow = false;
      const h = mesh(
        new THREE.SphereGeometry(0.034, 16, 12),
        new THREE.MeshBasicMaterial({ color: 0x15100c }),
        0,
        0.004,
        0.034,
        m,
      );
      h.castShadow = false;
      return m;
    });
    const bibir = mesh(
      new THREE.TorusGeometry(0.052, 0.02, 12, 28),
      M(0xf6b48a),
      0,
      0.035,
      0.192,
      g,
    );
    const rongga = mesh(
      new THREE.CircleGeometry(0.05, 24),
      new THREE.MeshBasicMaterial({ color: 0x5a1f1c }),
      0,
      0.035,
      0.2,
      g,
    );
    rongga.castShadow = false;
    scene.add(g);
    return { g, mata, bibir, rongga };
  };
  const LETAK = [
    [-0.95, 0.75, 1],
    [0.02, 0.95, 1.05],
    [0.98, 0.7, 1],
    [-0.48, 0.25, 1.05],
    [0.52, 0.3, 1.1],
    [-1.4, -0.1, 1.1],
    [1.45, -0.05, 1.05],
    [0, -0.35, 1.15],
    [-0.85, -0.7, 1.15],
    [0.88, -0.75, 1.15],
    [-1.7, -1.1, 1.2],
    [1.75, -1.2, 1.2],
    [0.1, -1.5, 1.2],
  ];
  const ikan = LETAK.map((_, i) =>
    buatIkan(
      [0xf08a3c, 0xe8603a, 0xf2b63c, 0xd9d2c4][i % 4],
      [0xffe2b8, 0xffd9c0, 0xfff0c8, 0xf8f4ea][i % 4],
    ),
  );

  // ---- karung pakan dan butirnya ----
  const karung = new THREE.Group();
  const goni = M(0xd9b679);
  const isi = mesh(
    new THREE.SphereGeometry(0.3, 28, 20),
    goni,
    0,
    0.3,
    0,
    karung,
  );
  isi.scale.set(0.9, 1.2, 0.72);
  mesh(
    new THREE.CylinderGeometry(0.2, 0.17, 0.12, 24, 1, true),
    goni,
    0,
    0.66,
    0,
    karung,
  ).scale.z = 0.8;
  const cap = mesh(
    new THREE.CylinderGeometry(0.276, 0.276, 0.2, 24, 1, true, -0.7, 1.4),
    new THREE.MeshBasicMaterial({
      map: (() => {
        const c = document.createElement("canvas");
        c.width = 512;
        c.height = 256;
        const x = c.getContext("2d")!;
        x.fillStyle = "#e5483b";
        x.fillRect(0, 0, 512, 256);
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.font = '800 150px "Baloo 2"';
        x.fillStyle = "#fff";
        x.fillText("PAKAN", 256, 142);
        return new THREE.CanvasTexture(c);
      })(),
    }),
    0,
    0.3,
    0.02,
    karung,
  );
  cap.scale.z = 0.76;
  scene.add(karung);
  const pakanM = M(0x8a5a2c);
  const butirGeo = new THREE.SphereGeometry(0.04, 8, 6);
  const tumpah = Array.from({ length: 130 }, () =>
    mesh(butirGeo, pakanM, 0, 0, 0),
  );
  const apungM = M(0x6f5a30);
  const sisa = Array.from({ length: 120 }, (_, i) => {
    const m = mesh(
      butirGeo,
      apungM,
      -2.1 + ((i * 0.618) % 1) * 4.2,
      -0.1,
      1.25 - ((i * 0.7548) % 1) * 3.6,
    );
    m.scale.set(1.3, 0.6, 1.3);
    return m;
  });
  const keruhM = new THREE.MeshLambertMaterial({
    color: 0x7c7a3a,
    transparent: true,
    opacity: 0.86,
  });
  const keruh = mesh(
    new THREE.PlaneGeometry(44, 11).rotateX(-Math.PI / 2),
    keruhM,
    0,
    -0.104,
    -0.4,
  );
  keruh.castShadow = false;
  const gelembung = Array.from({ length: 24 }, (_, i) => {
    const m = mesh(
      new THREE.SphereGeometry(0.045 + (i % 3) * 0.015, 14, 10),
      new THREE.MeshBasicMaterial({
        color: 0xd6d9a0,
        transparent: true,
        opacity: 0.7,
      }),
      -1.9 + ((i * 0.618) % 1) * 3.8,
      -0.08,
      1.2 - ((i * 0.5698) % 1) * 3,
    );
    m.castShadow = false;
    return m;
  });

  // ---- meja makan siang ----
  const meja = new THREE.Group();
  mesh(
    new THREE.BoxGeometry(1.15, 0.07, 0.6),
    MT(0xc08a4e, "plank"),
    0,
    0.6,
    0,
    meja,
  );
  [-0.48, 0.48].forEach((x) =>
    mesh(new THREE.BoxGeometry(0.08, 0.6, 0.44), M(0x8a5a30), x, 0.3, 0, meja),
  );
  const piring = mesh(
    new THREE.CylinderGeometry(0.25, 0.17, 0.05, 32),
    putih,
    -0.1,
    0.66,
    0.02,
    meja,
  );
  piring.castShadow = false;
  const nasi = mesh(
    new THREE.SphereGeometry(0.2, 26, 18, 0, Math.PI * 2, 0, Math.PI / 2),
    M(0xfffaf0),
    -0.1,
    0.67,
    0.02,
    meja,
  );
  const lauk = mesh(
    new THREE.SphereGeometry(0.06, 16, 12),
    M(0xb5652c),
    0.04,
    0.72,
    0.14,
    meja,
  );
  lauk.scale.set(1.3, 0.8, 1);
  scene.add(meja);
  const bakul = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.19, 0.14, 0.2, 26),
    M(0xc99a55),
    0,
    0,
    0,
    bakul,
  );
  mesh(
    new THREE.SphereGeometry(0.17, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    M(0xfffaf0),
    0,
    0.09,
    0,
    bakul,
  );
  scene.add(bakul);
  const bangku = mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.4, 24),
    M(0x9a6236),
    0,
    0.2,
    0,
  );

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const ujang = pemain(kit, "ujang", 3.7);
  const siti = pemain(kit, "siti", 2.3);
  const cipratan = buatCipratan(
    scene,
    new THREE.MeshBasicMaterial({ color: 0xe4f8ff }),
    [
      [W.tuang + 0.6, 0.1, 0.9, 0.55],
      [W.geleng + 0.05, 0, 0.2, 0.6],
    ],
    0.6,
  );

  // ---- naskah gerak ----
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const peluk: Pose = { kiri: [1.25, -0.12], kanan: [1.25, -0.12] };
  const panik: Pose = { kiri: [0.3, 2.3], kanan: [0.3, 2.3], mata: 1.5 };
  const gerakAsep: Gerak = [
    [0, { ...peluk, hadap: 0.2, kepala: [0.1, 0.2, 0.08] }],
    [
      W.kasihan,
      {
        ...peluk,
        hadap: 0.25,
        kepala: [0.08, 0.15, 0.16],
        mata: 1.25,
      },
    ],
    [W.lapar, { ...peluk, hadap: 0.3, kepala: [0, 0.2, 0], mata: 1.1 }],
    [
      W.tuang,
      {
        kiri: [1.9, -0.1],
        kanan: [1.9, -0.1],
        hadap: 0.6,
        kepala: [0.1, 0, 0],
      },
    ],
    [
      W.pagi,
      {
        hadap: -0.1,
        kiri: [0.5, 1.6],
        kanan: [1.3, 0.8],
        kepala: [-0.05, -0.1, 0.12],
        mata: 1.15,
      },
    ],
    [
      Frasa("e7a2", 1),
      {
        hadap: 0,
        kiri: [0.4, 1.9],
        kanan: [0.4, 1.9],
        kepala: [-0.1, 0, -0.14],
        mata: 0.9,
      },
    ],
    [W.megap, { hadap: 0.3, kepala: [0.05, 0.1, 0], mata: 1.35 }],
    [
      W.celaka,
      {
        hadap: 0.1,
        kiri: [1.7, -0.35],
        kanan: [1.7, -0.35],
        kepala: [0.14, 0.1, 0.12],
        mata: 1.3,
      },
    ],
    [W.cukup, { hadap: 0.3, kepala: [0.12, 0.1, 0] }],
    [
      W.makan,
      {
        kiri: [0.8, 0.1],
        kanan: [1.5, -0.25],
        kepala: [0.15, 0, 0],
        mata: 0.8,
      },
    ],
    [
      T("e7s1") - 0.1,
      { kiri: [0.8, 0.1], kanan: [0.9, 0.1], kepala: [0, 0.35, 0], mata: 1.15 },
    ],
    [
      W.nambah,
      {
        kiri: [0.8, 0.1],
        kanan: [0.5, 2.5],
        kepala: [-0.1, 0.2, 0.1],
        mata: 1.2,
      },
    ],
    [
      W.geleng + 0.35,
      { kiri: [0.8, 0.2], kanan: [0.8, 0.2], kepala: [0, -0.3, 0], mata: 1.5 },
    ],
    [
      W.sindir,
      { kiri: [0.8, 0.2], kanan: [0.8, 0.2], kepala: [0.1, -0.35, 0] },
    ],
  ];
  const gerakUjang: Gerak = [
    [0, { ...panik, hadap: -0.8 }],
    [
      Frasa("e7u1", 1),
      { hadap: -0.4, kiri: [1.3, 0.5], kanan: [0.2, 0.9], mata: 1.25 },
    ],
    [W.kasihan, { hadap: -0.4, kepala: [0, -0.1, 0] }],
    [
      W.lapar,
      {
        ...PINGGANG,
        kiri: [0.9, 1],
        hadap: -0.35,
        kepala: [0.05, -0.1, -0.1],
        mata: 1.1,
      },
    ],
    [W.tuang, { ...panik, hadap: -0.4 }],
    [W.pagi, { hadap: -0.5, kepala: [0, -0.1, 0] }],
    [W.megap, { ...panik, hadap: -0.2, kiri: [0.4, 1.9] }],
    [
      W.busuk,
      {
        hadap: -0.25,
        kiri: [1, 0.8],
        kanan: [0.4, 1.2],
        kepala: [0.05, -0.1, 0],
        mata: 1.15,
      },
    ],
    [W.celaka, { hadap: -0.35, kepala: [0.08, -0.1, 0] }],
    [
      W.cukup,
      {
        hadap: -0.25,
        kiri: [1.9, 0.15],
        kanan: [0.1, 0.9],
        kepala: [0, -0.05, 0.08],
        mata: 0.95,
      },
    ],
    [
      Frasa("e7u4", 1),
      { hadap: -0.2, kiri: [1.4, 0.4], kepala: [0.08, 0, -0.06], mata: 0.9 },
    ],
    [
      W.sindir,
      { ...PINGGANG, hadap: 0.35, kepala: [0.05, 0.1, 0.1], mata: 0.7 },
    ],
  ];
  const gerakSiti: Gerak = [
    [0, { ...peluk, hadap: -0.4, kepala: [0.05, -0.1, 0.12] }],
    [W.nambah, { ...peluk, hadap: -0.35, kepala: [0, -0.1, 0.05], mata: 1.05 }],
    [W.geleng + 0.35, { ...peluk, hadap: 0, kepala: [0, 0.2, 0], mata: 1.4 }],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.6, 8), ke: b(0, 1.4, 6.1), lama: 1.1 },
      { mulai: W.kasihan, dari: b(0, 1.4, 6), ke: b(0, 1.38, 5.6) },
      {
        mulai: W.tuang,
        dari: b(0, 1.2, 6.4, 2.6, 2.1),
        ke: b(0, 1, 6.2, 2.4, 2.3),
      },
      {
        mulai: W.pagi,
        dari: b(0, 1.4, 6.2, 2.6, 1.9),
        ke: b(0, 1.2, 5.9, 2.4, 2.1),
      },
      {
        mulai: W.megap,
        dari: b(0, 0.2, 3.5, -0.1, 1.45),
        ke: b(0, 0.15, 2.9, -0.1, 1.3),
      },
      { mulai: W.celaka, dari: b(0, 1.42, 5.7), ke: b(0, 1.4, 5.3) },
      { mulai: W.cukup, dari: b(0, 1.4, 5.5), ke: b(0, 1.38, 5.1) },
      { mulai: W.makan, dari: b(0, 1.45, 6.2), ke: b(0, 1.35, 5.6), lama: 2 },
      {
        mulai: W.geleng,
        dari: b(0, 0.25, 3.6, -0.1, 1.2),
        ke: b(0, 0.2, 3, -0.1, 1.1),
      },
      { mulai: W.sindir, dari: b(0, 1.35, 6), ke: b(0, 1.35, 6.4) },
    ],
    Z_SAUNG,
    TOTAL_DETIK,
  );
  const v = new THREE.Vector3();

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    [asep.g, ujang.g, siti.g, karung, meja, bakul, bangku].forEach(
      (o) => (o.visible = false),
    );
    const pagi = antara(W.pagi, W.makan);
    const siang = d >= W.makan;
    asep.pose(d, gerakAsep, mulutPada("asep", d));
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));
    siti.pose(d, gerakSiti, mulutPada("siti", d));
    [asep, ujang].forEach((t) => langkah(t, d, 0));

    // Saat menyorot ikan, tokoh tidak menghalangi kamera
    const dekatIkan = antara(W.megap, W.celaka) || antara(W.geleng, W.sindir);
    if (d < W.pagi) {
      taruh(asep.g, -0.62, 0, d < W.tuang ? Z : 2.35);
      const lari = halus(d / T("e7u1"));
      taruh(
        ujang.g,
        2.7 - (d < W.tuang ? 2 : 1.75) * lari,
        loncat(d, W.tuang + 0.3, 0.2, 0.4),
        Z + 0.05,
      );
      langkah(ujang, d * 0.9, lari < 1 ? 1.3 : 0);
      asep.g.updateMatrixWorld(true);
      if (d < W.tuang) {
        telapak(asep, true, v);
        taruh(karung, asep.g.position.x + 0.1, 0.42, Z + 0.42);
        karung.rotation.set(0, 0.15, Math.sin(d * 3) * 0.02);
        karung.scale.setScalar(0.92);
      } else {
        const k = halus((d - W.tuang) / 0.35);
        taruh(karung, -0.42 + 0.1 * k, 0.45 + 0.95 * k, 2.6);
        karung.rotation.set(-0.35 * k, 0, -2 * k);
        karung.scale.setScalar(0.95);
      }
    } else if (dekatIkan) {
      if (pagi) {
        taruh(ujang.g, 0, 0, -0.2);
        ujang.g.visible = false;
      }
    } else if (pagi) {
      taruh(asep.g, -0.62, 0, Z);
      taruh(ujang.g, 0.62, 0, Z);
    } else {
      taruh(meja, -0.42, 0, 3.35);
      taruh(asep.g, -0.45, 0.12, 2.75);
      taruh(bangku, -0.45, 0, 2.72);
      duduk(asep);
      const suap = d < T("e7s1") ? Math.max(0, Math.sin(d * 8)) : 0;
      asep.lenganKa.rotation.x -= suap * 0.5;
      if (d < W.geleng) {
        taruh(siti.g, 0.72, 0, 3);
        telapak(siti, true, v);
        taruh(bakul, siti.g.position.x - 0.12, v.y - 0.12, v.z + 0.06);
      } else taruh(ujang.g, 0.72, 0, 3);
    }
    // Nasi menggunung, habis dimakan
    const habis = jepit((d - W.makan) / (T("e7s1") - W.makan + 0.6));
    nasi.scale.set(1, Math.max(0.15, 1.25 - habis * 1.05), 1);
    lauk.visible = habis < 0.7;

    // ---- butir pakan ----
    tumpah.forEach((m, i) => {
      const u = d - W.tuang - 0.32 - (i / 130) * 1.0;
      m.visible = u > 0 && u < 0.75 && d < W.pagi;
      m.position.set(
        0.22 + ((i * 0.618) % 1) * 0.3 + u * (0.1 + ((i * 7) % 5) * 0.13),
        1.22 - 2.6 * u * u,
        2.6 - u * 1.7 + (((i * 0.37) % 1) - 0.5) * 0.3,
      );
    });
    sisa.forEach((m, i) => {
      m.visible = d >= W.tuang + 0.9 + (i % 9) * 0.06 && d < W.makan;
      m.position.y = -0.09 + Math.sin(d * 2 + i) * 0.008;
    });
    keruh.visible = pagi;
    gelembung.forEach((m, i) => {
      const f = (d * 0.7 + i * 0.13) % 1;
      m.visible = pagi;
      m.scale.setScalar(Math.max(0.01, f < 0.85 ? f / 0.85 : 0.01));
    });

    // ---- ikan: minta makan, megap-megap, lalu menggeleng serempak ----
    ikan.forEach(({ g, mata, bibir, rongga }, i) => {
      const [x, z, s] = LETAK[i];
      let y = -0.1;
      let buka = 0.4;
      g.rotation.set(-0.3, -x * 0.12, 0);
      if (d < W.pagi) {
        // Berebut: melonjak bergantian
        const f = Math.abs(Math.sin(d * 3.2 + i * 1.3));
        y = -0.2 + f * 0.28 + (d >= W.tuang ? 0.06 : 0);
        buka = 0.5 + 0.5 * Math.abs(Math.sin(d * 7 + i));
        g.rotation.z = Math.sin(d * 5 + i) * 0.15;
      } else if (pagi) {
        // Megap-megap lemas
        y = -0.14 + Math.sin(d * 1.6 + i) * 0.03;
        buka =
          0.25 + 0.95 * Math.pow(Math.abs(Math.sin(d * 3.4 + i * 0.7)), 0.6);
        g.rotation.x = -0.55;
        g.rotation.z = Math.sin(d * 1.3 + i) * 0.08;
      } else {
        const k = muncul(d, W.geleng + 0.05 + (i % 5) * 0.03, 0.3);
        y = -0.75 + 0.75 * k;
        buka = 0.2;
        const geleng = d >= W.geleng + 0.4 ? 1 : 0;
        g.rotation.y = geleng * Math.sin((d - W.geleng) * 13) * 0.6;
      }
      g.visible = y > -0.6;
      g.position.set(x, y, z);
      g.scale.setScalar(s * 1.15);
      bibir.scale.set(0.75 + buka * 0.35, 0.5 + buka * 0.85, 1);
      rongga.scale.set(0.7 + buka * 0.35, 0.35 + buka * 0.95, 1);
      // Mata setengah terpejam: lemas di pagi hari, menyindir di siang hari
      const lemas = pagi ? 0.5 : siang ? 0.62 : 1;
      mata.forEach((m) => (m.scale.y = lemas));
    });

    cipratan(d);
    tataLatar(d, false, pagi ? PAGI_KERUH : CAHAYA_ALAMI[0]);
    tataKamera(d, kamera, antara(W.tuang + 0.4, W.tuang + 1) ? 0.015 : 0);
    if (d >= Selesai("e7u5") + 0.2 && asep.g.visible)
      asep.kepala.rotation.x += 0.18;
  };
  return { scene, tata, kabut, lensa };
};
