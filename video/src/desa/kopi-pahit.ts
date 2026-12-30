import * as THREE from "three";
import { CAHAYA_ALAMI, poles } from "./alami";
import { buatCahaya, buatLangit, halus, jepit, kanvas, muncul } from "./alat";
import {
  bidik as b,
  buatCipratan,
  buatKamera,
  loncat,
  taruh,
  Z,
} from "./alat-adegan";
import { buatKit } from "./kit";
import { buatLatarWarung, buatSandal, Z_PAPAN } from "./latar-warung";
import { buatTokoh, type Pose, type Tokoh } from "./tokoh";
import { perhalus } from "./tokoh-alami";
import { EP20 } from "../waktu";

const { T, Frasa, mulutPada, TOTAL_DETIK } = EP20;

export const WAKTU_PAHIT = {
  tanyaMandi: T("e20s6") - 0.1,
  minum: T("e20pahit") - 0.1,
  pahit: T("e20pahit") + 0.6,
  tuduh1: T("e20s7") - 0.1,
  tanya: T("e20s2") - 0.15,
  yakin: T("e20k1") - 0.1,
  teguk: T("e20sembur") - 0.1,
  sembur: T("e20sembur") + 0.55,
  tuduh2: T("e20s8") - 0.1,
  ngaku: T("e20a2") - 0.1,
  sandal: Frasa("e20a2", 2),
  dapur: T("e20p1") + 0.45,
  habis: T("e20s9") + 0.25,
  giliran: T("e20p2") + 0.45,
  yakinSiti: T("e20s10") - 0.1,
  teguk3: T("e20kena") - 0.1,
  kena: T("e20kena") + 0.65,
  nah: T("e20u3") - 0.1,
};
const W = WAKTU_PAHIT;

export const buatKopiPahit = () => {
  const kit = buatKit();
  const { scene, M, MT, mesh } = kit;
  const { pendar, tataLangit } = buatLangit(scene, true);
  const luar = new Set(scene.children);
  const { papanBaru, tataWarung } = buatLatarWarung(kit, pendar, true);
  papanBaru.visible = false;
  const warung = scene.children.filter((o) => !luar.has(o));

  // ---- dapur di balik warung ----
  const dapur = new THREE.Group();
  scene.add(dapur);
  const anyam = kanvas(256, 256, (c) => {
    c.fillStyle = "#b98a4e";
    c.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++) {
        const tegak = (x + y) % 2;
        for (let k = 0; k < 4; k++) {
          c.fillStyle = ["#c99a5c", "#bd8d50", "#d3a667", "#b38247"][
            (k + x * 3 + y) % 4
          ];
          if (tegak) c.fillRect(x * 32 + k * 8, y * 32, 7, 31);
          else c.fillRect(x * 32, y * 32 + k * 8, 31, 7);
        }
      }
  });
  anyam.wrapS = anyam.wrapT = THREE.RepeatWrapping;
  anyam.repeat.set(9, 5.6);
  mesh(
    new THREE.PlaneGeometry(14, 8.7),
    new THREE.MeshLambertMaterial({ map: anyam }),
    0,
    4.2,
    1.1,
    dapur,
  );
  mesh(
    new THREE.PlaneGeometry(14, 12).rotateX(-Math.PI / 2),
    MT(0x9a7248, "plank"),
    0,
    0.03,
    6.5,
    dapur,
  );
  const kayu = M(0x6b4423);
  [-2.1, 2.1].forEach((x) =>
    mesh(new THREE.BoxGeometry(0.16, 8, 0.14), kayu, x, 4, 1.16, dapur),
  );
  mesh(new THREE.BoxGeometry(14, 0.16, 0.16), kayu, 0, 3.95, 1.17, dapur);
  // Meja dapur, tungku, dan ceret
  mesh(
    new THREE.BoxGeometry(5.4, 0.1, 0.75),
    MT(0xc08a4e, "plank"),
    0,
    0.82,
    1.5,
    dapur,
  );
  mesh(new THREE.BoxGeometry(5.2, 0.8, 0.6), M(0x8a5a30), 0, 0.4, 1.45, dapur);
  const ceret = new THREE.Group();
  ceret.position.set(0, 0.87, 1.6);
  dapur.add(ceret);
  mesh(
    new THREE.CylinderGeometry(0.2, 0.23, 0.12, 24),
    M(0x3a3430),
    0,
    0.06,
    0,
    ceret,
  );
  const perut = mesh(
    new THREE.SphereGeometry(0.2, 28, 20),
    M(0x4f8fae),
    0,
    0.27,
    0,
    ceret,
  );
  perut.scale.y = 0.85;
  mesh(new THREE.SphereGeometry(0.035, 12, 10), M(0x2b2320), 0, 0.47, 0, ceret);
  const cerat = mesh(
    new THREE.CylinderGeometry(0.022, 0.04, 0.2, 12),
    M(0x4f8fae),
    0.22,
    0.33,
    0,
    ceret,
  );
  cerat.rotation.z = -0.8;
  const gagang = mesh(
    new THREE.TorusGeometry(0.15, 0.016, 10, 28, Math.PI),
    M(0x2b2320),
    0,
    0.4,
    0,
    ceret,
  );
  gagang.rotation.y = 0;
  // Rak berisi stoples
  const stoples = (warna: number, tutup: number) => {
    const g = new THREE.Group();
    mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.24, 20),
      M(warna),
      0,
      0.12,
      0,
      g,
    );
    mesh(
      new THREE.CylinderGeometry(0.118, 0.118, 0.05, 20),
      M(tutup),
      0,
      0.265,
      0,
      g,
    );
    return g;
  };
  [2.12, 2.82].forEach((y, r) => {
    mesh(
      new THREE.BoxGeometry(3.6, 0.06, 0.34),
      MT(0xb88a52, "plank"),
      0,
      y,
      1.3,
      dapur,
    );
    for (let i = 0; i < 11; i++) {
      const s = stoples(
        [0x7a4a2a, 0xe8d9b8, 0x9a3a2a, 0x5f8a4a, 0xd9a441][(i * 3 + r) % 5],
        [0xe5483b, 0x3f8fd8, 0xf2c230][(i + r) % 3],
      );
      s.position.set(-1.6 + i * 0.32, y + 0.03, 1.32);
      s.scale.setScalar(0.92 + ((i * 7) % 4) * 0.06);
      dapur.add(s);
    }
  });
  // Wajan dan sendok sayur yang tergantung
  [-1.35, -0.75, 0.8, 1.4].forEach((x, i) => {
    const g = new THREE.Group();
    g.position.set(x, 3.62, 1.3);
    dapur.add(g);
    mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8),
      M(0x3a3430),
      0,
      0,
      0,
      g,
    );
    const p = mesh(
      new THREE.CylinderGeometry(
        0.17 + (i % 2) * 0.05,
        0.14 + (i % 2) * 0.05,
        0.05,
        24,
      ),
      M(i % 2 ? 0x3a3430 : 0x9aa3a8),
      0,
      -0.32,
      0,
      g,
    );
    p.rotation.x = Math.PI / 2;
  });
  const bohlam = pendar(0xffb347, 2.4);
  bohlam.position.set(0, 3.45, 2);
  dapur.add(bohlam);
  mesh(
    new THREE.SphereGeometry(0.08, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xffe9b8 }),
    0,
    3.45,
    2,
    dapur,
  );

  // ---- latar komik untuk rasa pahit ----
  const komik = (dasar: string, warna: [string, string]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.MeshBasicMaterial({
        fog: false,
        map: kanvas(1024, 1024, (c) => {
          c.fillStyle = dasar;
          c.fillRect(0, 0, 1024, 1024);
          for (let i = 0; i < 36; i++) {
            const a = (i / 36) * Math.PI * 2;
            c.fillStyle = warna[i % 2];
            c.beginPath();
            c.moveTo(512, 512);
            c.lineTo(
              512 + Math.cos(a - 0.05) * 800,
              512 + Math.sin(a - 0.05) * 800,
            );
            c.lineTo(
              512 + Math.cos(a + 0.05) * 800,
              512 + Math.sin(a + 0.05) * 800,
            );
            c.fill();
          }
        }),
      }),
    );
    m.position.set(0, 1.35, 1.75);
    scene.add(m);
    return m;
  };
  const komikPahit = komik("#6f9a3c", ["#86b24a", "#5b8430"]);

  // ---- tokoh ----
  const siapkan = (spek: object, benih: number) => {
    const t = buatTokoh(kit, spek as typeof kit.CHIBI.asep, benih);
    t.g.scale.setScalar(1.1);
    scene.add(t.g);
    perhalus(kit, t, spek, false);
    // Lidah menjulur saat kepahitan
    const lidah = mesh(
      new THREE.SphereGeometry(0.052, 20, 14),
      M(0xe8606e),
      0,
      -0.205,
      0.335,
      t.kepala,
    );
    lidah.scale.set(0.85, 1.25, 0.4);
    poles(t.g);
    return Object.assign(t, { lidah });
  };
  const asep = siapkan(kit.CHIBI.asep, 1);
  const siti = siapkan(kit.CHIBI.siti, 2.3);
  const ujang = siapkan(kit.CHIBI.ujang, 3.7);
  const kades = siapkan(kit.CHIBI.kades, 0.6);
  const semua = [asep, siti, ujang, kades];

  // ---- cangkir yang selalu tegak di tangan ----
  const cangkir = Array.from({ length: 2 }, () => {
    const g = new THREE.Group();
    const c = new THREE.Group();
    g.add(c);
    mesh(
      new THREE.CylinderGeometry(0.085, 0.062, 0.14, 24),
      M(0xfbf6ea),
      0,
      0,
      0,
      c,
    );
    mesh(
      new THREE.TorusGeometry(0.086, 0.008, 8, 28).rotateX(Math.PI / 2),
      M(0xd23f4f),
      0,
      0.066,
      0,
      c,
    );
    mesh(
      new THREE.CylinderGeometry(0.076, 0.076, 0.006, 24),
      M(0x2e170b),
      0,
      0.071,
      0,
      c,
    );
    const uap = Array.from({ length: 4 }, (_, i) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 12, 10),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          depthWrite: false,
        }),
      );
      m.userData.f = i / 4;
      g.add(m);
      return m;
    });
    scene.add(g);
    return { g, c, uap };
  });
  const titik = new THREE.Vector3();
  /** Menempelkan cangkir ke tangan; `tuang` 0..1 memiringkannya ke mulut. */
  const pegang = (
    n: number,
    t: Tokoh,
    kanan: boolean,
    d: number,
    tuang = 0,
  ) => {
    const { g, c, uap } = cangkir[n];
    t.g.updateMatrixWorld(true);
    const lengan = kanan ? t.lenganKa : t.lenganKi;
    const hasta = lengan.children.find((o) => o instanceof THREE.Group)!;
    const tangan = hasta.children.find((o) => o instanceof THREE.Group)!;
    tangan.getWorldPosition(titik);
    taruh(g, titik.x, titik.y + 0.03, titik.z + 0.07);
    c.rotation.x = -tuang * 0.95;
    uap.forEach((m) => {
      const f = (d * 0.6 + m.userData.f) % 1;
      m.position.set(
        Math.sin(f * 7 + m.userData.f * 9) * 0.03,
        0.12 + f * 0.42,
        0,
      );
      m.scale.setScalar(0.5 + f);
      m.material.opacity = Math.sin(Math.PI * f) * 0.45 * (1 - tuang);
    });
  };

  // ---- stoples gula yang kosong ----
  const gula = new THREE.Group();
  const kaca = new THREE.MeshBasicMaterial({
    color: 0xd8f0f4,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.34, 28), kaca, 0, 0, 0, gula);
  mesh(
    new THREE.TorusGeometry(0.152, 0.012, 10, 30).rotateX(Math.PI / 2),
    M(0xe5483b),
    0,
    0.17,
    0,
    gula,
  );
  const label = mesh(
    new THREE.CylinderGeometry(0.154, 0.154, 0.17, 28, 1, true, -0.85, 1.7),
    new THREE.MeshBasicMaterial({
      map: kanvas(512, 256, (c) => {
        c.fillStyle = "#fff6df";
        c.fillRect(0, 0, 512, 256);
        c.strokeStyle = "#d23f4f";
        c.lineWidth = 18;
        c.strokeRect(9, 9, 494, 238);
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.font = '800 170px "Baloo 2"';
        c.fillStyle = "#2a1408";
        c.fillText("GULA", 256, 142);
      }),
    }),
    0,
    0,
    0,
    gula,
  );
  label.castShadow = false;
  scene.add(gula);
  const butir = Array.from({ length: 3 }, (_, i) => {
    const m = mesh(
      new THREE.BoxGeometry(0.022, 0.022, 0.022),
      M(0xffffff),
      0,
      0,
      0,
    );
    m.userData.i = i;
    return m;
  });

  const sandal = buatSandal(kit, 0xe5483b);
  sandal.scale.setScalar(2.1);
  scene.add(sandal);

  // Lalat di sekitar Asep: jawabannya tentang mandi memang bohong.
  const lalat = Array.from({ length: 4 }, () =>
    mesh(new THREE.SphereGeometry(0.02, 10, 8), M(0x18140f), 0, 0, 0),
  );
  const keringat = Array.from({ length: 6 }, (_, i) => {
    const m = mesh(
      new THREE.SphereGeometry(0.03, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xbfeaff }),
      0,
      0,
      0,
    );
    m.scale.y = 1.5;
    m.userData.i = i;
    return m;
  });
  const cipratan = buatCipratan(
    scene,
    new THREE.MeshBasicMaterial({ color: 0x5a3018 }),
    [
      [W.pahit + 0.02, 0, 3.42, 0.45, 1.13],
      [W.sembur, 0, 3.42, 1, 1.13],
      [W.kena, 0, 3.42, 0.8, 1.13],
    ],
    0.42,
  );

  // ---- naskah gerak ----
  const pegangKa: Pose = { kanan: [1.15, 0.1] };
  const teguk: Pose = { kanan: [2.15, -0.5], hadap: 0, kepala: [-0.16, 0, 0] };
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const KETAWA: Pose = { kiri: [1.2, -0.2], kanan: [1.2, -0.2], mata: 0.3 };
  const gerakAsep: [number, Pose][] = [
    [0, { hadap: 0.45, kepala: [0, 0.1, 0.08] }],
    [W.tanyaMandi, { hadap: 0.4, kepala: [0, 0.1, 0], mata: 1.3 }],
    [
      T("e20a1") - 0.1,
      {
        hadap: 0.2,
        kanan: [0.2, 0.9],
        kiri: [0.2, 0.9],
        kepala: [-0.15, 0, 0],
      },
    ],
    [W.minum, teguk],
    [
      W.pahit,
      {
        kanan: [1, 0.9],
        kiri: [0.3, 1.7],
        hadap: 0,
        kepala: [0.1, 0, 0],
        mata: 0.6,
      },
    ],
    [
      W.tuduh1,
      {
        kanan: [0.9, 0.5],
        kiri: [0.3, 0.8],
        hadap: 0.2,
        kepala: [0.15, 0.1, 0.1],
      },
    ],
    [
      W.ngaku,
      {
        kiri: [0.3, 2.3],
        kanan: [0.3, 2.3],
        hadap: 0,
        kepala: [-0.1, 0, 0],
        mata: 1.4,
      },
    ],
    [
      W.sandal,
      {
        kiri: [0.3, 2.75],
        kanan: [0.3, 2.75],
        hadap: 0,
        kepala: [0.1, 0, 0.06],
        mata: 1.2,
      },
    ],
    [W.nah, { ...KETAWA, hadap: 0.35, kepala: [-0.1, 0, 0.1] }],
  ];
  const gerakSiti: [number, Pose][] = [
    [
      0,
      { ...pegangKa, kanan: [1.45, 0.15], hadap: -0.1, kepala: [0, 0, 0.05] },
    ],
    [
      W.tanyaMandi,
      {
        kanan: [1.3, 0.2],
        kiri: [0.1, 0.9],
        hadap: -0.5,
        kepala: [0.12, -0.1, 0.12],
        mata: 0.8,
      },
    ],
    [
      W.tuduh1,
      {
        kiri: [1.55, 0.2],
        kanan: [0.1, 0.9],
        hadap: -0.5,
        kepala: [0.05, -0.05, 0],
      },
    ],
    [
      W.tanya,
      { ...PINGGANG, hadap: 0.5, kepala: [0.05, 0.1, 0.1], mata: 0.85 },
    ],
    [W.yakin, { ...PINGGANG, hadap: 0.5, mata: 0.75 }],
    [
      W.tuduh2,
      {
        kiri: [0.1, 0.9],
        kanan: [1.55, 0.2],
        hadap: 0.5,
        kepala: [0.05, 0.05, 0],
      },
    ],
    [
      W.dapur,
      { hadap: 0, kiri: [1.35, 0], kanan: [0.3, 1.75], kepala: [0.1, 0, 0] },
    ],
    [
      Frasa("e20s9", 1),
      {
        hadap: 0,
        kiri: [2, -0.35],
        kanan: [0.3, 1.75],
        kepala: [0, 0, 0.12],
        mata: 0.9,
      },
    ],
    [W.giliran, { ...PINGGANG, hadap: -0.4, kepala: [0, -0.1, 0] }],
    [
      W.yakinSiti,
      {
        kiri: [0.3, 1.2],
        kanan: [1.15, 0.1],
        hadap: -0.2,
        kepala: [-0.15, 0, 0.06],
        mata: 0.9,
      },
    ],
    [W.teguk3, teguk],
    [
      W.kena,
      {
        kanan: [0.9, 1],
        kiri: [0.3, 1.8],
        hadap: 0,
        kepala: [0.12, 0, 0],
        mata: 0.6,
      },
    ],
    [
      W.nah,
      {
        kanan: [1, 0.4],
        kiri: [1.9, -0.35],
        hadap: -0.1,
        kepala: [0.25, 0.25, 0.1],
        mata: 1.2,
      },
    ],
  ];
  const gerakKades: [number, Pose][] = [
    [0, { hadap: -0.4 }],
    [W.tanya, { ...pegangKa, hadap: -0.4, kepala: [0, -0.1, 0] }],
    [
      W.yakin,
      {
        ...pegangKa,
        kiri: [0.3, 1.3],
        hadap: -0.2,
        kepala: [-0.15, 0, 0.05],
        mata: 0.9,
      },
    ],
    [W.teguk, teguk],
    [
      W.sembur,
      {
        kanan: [0.9, 1.1],
        kiri: [0.3, 1.9],
        hadap: 0,
        kepala: [0.16, 0, 0],
        mata: 1.5,
      },
    ],
    [
      W.tuduh2,
      {
        kanan: [0.9, 0.5],
        kiri: [0.3, 0.8],
        hadap: -0.2,
        kepala: [0.15, -0.1, -0.1],
      },
    ],
    [W.nah, { ...KETAWA, hadap: -0.35, kepala: [-0.1, 0, -0.1] }],
  ];
  const gerakUjang: [number, Pose][] = [
    [0, { hadap: 0.4 }],
    [
      W.giliran,
      { kanan: [1.1, 0.4], hadap: 0.4, kepala: [0, 0.1, 0.1], mata: 1.1 },
    ],
    [W.yakinSiti, { hadap: 0.45, kepala: [0.05, 0.1, 0], mata: 0.9 }],
    [
      W.nah,
      {
        kanan: [1.6, 0.2],
        kiri: [0.1, 0.9],
        hadap: 0.45,
        kepala: [-0.05, 0.05, 0],
        mata: 1.2,
      },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.7, 8), ke: b(0, 1.45, 6), lama: 1.1 },
      { mulai: W.tanyaMandi, dari: b(0, 1.42, 5.8), ke: b(0, 1.4, 5.4) },
      { mulai: W.minum, dari: b(0, 1.4, 4.6), ke: b(0, 1.38, 3.9) },
      { mulai: W.tuduh1, dari: b(0, 1.42, 5.8), ke: b(0, 1.4, 5.5) },
      { mulai: W.tanya, dari: b(0, 1.45, 6), ke: b(0, 1.42, 5.6) },
      { mulai: W.teguk, dari: b(0, 1.4, 4.6), ke: b(0, 1.38, 3.9) },
      { mulai: W.tuduh2, dari: b(0, 1.42, 5.8), ke: b(0, 1.4, 5.5) },
      { mulai: W.ngaku, dari: b(0, 1.45, 4.8), ke: b(0, 1.35, 4.2) },
      { mulai: W.dapur, dari: b(0, 1.5, 5.6), ke: b(0, 1.35, 4), lama: 2.6 },
      {
        mulai: W.giliran,
        dari: b(0, 1.5, 6.6),
        ke: b(0, 1.42, 5.7),
        lama: 1.6,
      },
      { mulai: W.teguk3, dari: b(0, 1.4, 4.6), ke: b(0, 1.38, 3.9) },
      { mulai: W.nah, dari: b(0, 1.42, 6.2), ke: b(0, 1.5, 8.4), lama: 0.9 },
    ],
    Z_PAPAN,
    TOTAL_DETIK,
  );

  const tataCahaya = buatCahaya(scene);
  scene.traverse((o) => {
    if (o instanceof THREE.DirectionalLight) o.shadow.radius = 5;
  });
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 210);
  const CAHAYA_DAPUR = {
    ...CAHAYA_ALAMI[0],
    surya: 0xffd9a0,
    langit: 0xf2dcc0,
    tanah: 0x8a6a4a,
    kuat: 0.75,
  };

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    const diDapur = antara(W.dapur, W.giliran);
    [
      ...semua.map((t) => t.g),
      ...cangkir.map((c) => c.g),
      gula,
      sandal,
    ].forEach((o) => (o.visible = false));
    dapur.visible = diDapur;
    warung.forEach((o) => {
      if (o !== papanBaru) o.visible = !diDapur;
    });

    const asepSiti = d < W.minum || antara(W.tuduh1, W.tanya);
    const sitiKades = antara(W.tanya, W.teguk) || antara(W.tuduh2, W.ngaku);
    if (asepSiti) {
      taruh(asep.g, -0.6, 0, Z);
      taruh(siti.g, 0.6, 0, Z);
    } else if (sitiKades) {
      taruh(siti.g, -0.6, 0, Z);
      taruh(kades.g, 0.6, 0, Z);
    } else if (d < W.tuduh1) taruh(asep.g, 0, 0, Z);
    else if (d < W.tuduh2) taruh(kades.g, 0, 0, Z);
    else if (d < W.dapur) taruh(asep.g, 0, loncat(d, W.ngaku, 0.12), Z);
    else if (diDapur || antara(W.teguk3, W.nah)) taruh(siti.g, 0, 0, Z);
    else {
      const x = d >= W.nah ? 0.42 : 0.6;
      taruh(ujang.g, -x, loncat(d, W.nah, 0.16, 0.35), Z);
      taruh(siti.g, x, 0, Z);
      if (d >= W.nah) {
        // Yang tadi kena ikut menertawakan dari belakang.
        const tawa = (n: number) => Math.abs(Math.sin(d * 9 + n)) * 0.05;
        taruh(asep.g, -1.2, tawa(0), 3.25);
        taruh(kades.g, 1.2, tawa(1), 3.25);
      }
    }

    asep.pose(d, gerakAsep, mulutPada("asep", d));
    siti.pose(d, gerakSiti, mulutPada("siti", d));
    kades.pose(d, gerakKades, mulutPada("kades", d));
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));

    // ---- muka kepahitan: mata terpejam, kepala menggeleng, lidah menjulur ----
    const pahit = (
      t: (typeof semua)[number],
      mulai: number,
      selesai: number,
    ) => {
      const ya = antara(mulai, selesai);
      t.lidah.visible = ya;
      if (!ya) return;
      const u = d - mulai;
      t.kepala.rotation.y += Math.sin(u * 30) * 0.24 * Math.exp(-u * 1.2);
      t.kepala.rotation.z += Math.sin(u * 23) * 0.06;
      t.lidah.scale.y = 1.25 * muncul(d, mulai, 0.2) + 0.08 * Math.sin(d * 18);
      t.g.position.x += Math.sin(u * 48) * 0.012;
    };
    pahit(asep, W.pahit, W.tanya);
    pahit(kades, W.sembur, W.ngaku);
    pahit(siti, W.kena, W.nah + 0.5);
    ujang.lidah.visible = false;

    // ---- benda di tangan ----
    const tuang = (a: number, z: number) =>
      halus((d - a - 0.12) / 0.2) * (1 - jepit((d - z) / 0.12));
    if (d < W.minum) pegang(0, siti, true, d);
    else if (d < W.tanya) pegang(0, asep, true, d, tuang(W.minum, W.pahit));
    else if (d < W.ngaku) pegang(0, kades, true, d, tuang(W.teguk, W.sembur));
    else if (d >= W.giliran) pegang(0, siti, true, d, tuang(W.teguk3, W.kena));
    if (antara(W.sandal, W.dapur)) {
      const k = muncul(d, W.sandal, 0.3);
      taruh(sandal, 0, 1.92 + 0.03 * Math.sin(d * 9), Z + 0.15);
      sandal.scale.setScalar(1.35 * Math.max(0.01, k));
      sandal.rotation.set(1.15, Math.sin(d * 5) * 0.12, 0);
    }
    const kosong = d - W.habis + 0.15;
    butir.forEach((m) => (m.visible = false));
    if (antara(W.habis - 0.15, W.giliran)) {
      // Stoples dibalik dan diguncang: hanya tiga butir yang jatuh.
      const balik = halus((kosong - 1.1) / 0.35);
      taruh(gula, 0.55, 1.23 + Math.sin(d * 26) * 0.02 * balik, Z + 0.5);
      gula.rotation.z = -Math.PI * 0.82 * balik;
      label.rotation.z = 0;
      butir.forEach((m) => {
        const u = kosong - 1.5 - m.userData.i * 0.22;
        m.visible = u > 0 && u < 0.45;
        m.position.set(0.6 + m.userData.i * 0.02, 1.12 - u * u * 4.2, Z + 0.52);
      });
    }

    lalat.forEach((m, i) => {
      m.visible = asep.g.visible && !antara(W.pahit, W.tuduh1);
      const s = d * (2.6 + i * 0.5) + i * 1.9;
      m.position.set(
        asep.g.position.x + Math.cos(s) * 0.5,
        1.66 + Math.sin(d * 3.1 + i * 2) * 0.2,
        asep.g.position.z + 0.12 + Math.sin(s) * 0.45,
      );
    });
    keringat.forEach((m) => {
      const { i } = m.userData;
      const f = (d * 1.1 + i * 0.17) % 1;
      m.visible = d >= W.nah + 0.4;
      m.position.set(
        siti.g.position.x + (i % 2 ? 1 : -1) * (0.42 + f * 0.12),
        1.62 + f * 0.25 - f * f * 0.8,
        Z + 0.25,
      );
    });

    komikPahit.visible =
      antara(W.pahit, W.tuduh1) ||
      antara(W.sembur, W.tuduh2) ||
      antara(W.kena, W.nah);
    komikPahit.rotation.z = d * 0.3;

    cipratan(d);
    const w = diDapur ? CAHAYA_DAPUR : CAHAYA_ALAMI[0];
    tataLangit(d, w, false);
    tataCahaya(w);
    if (!diDapur) tataWarung(d, w.lampu, false);
    tataKamera(
      d,
      kamera,
      antara(W.pahit, W.pahit + 0.3) ||
        antara(W.sembur, W.sembur + 0.4) ||
        antara(W.kena, W.kena + 0.4)
        ? 0.03
        : 0,
    );
  };
  return { scene, tata, kabut, lensa };
};
