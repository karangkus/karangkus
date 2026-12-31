import * as THREE from "three";
import { CAHAYA_ALAMI, poles } from "./alami";
import { buatCahaya, buatLangit, halus, jepit, kanvas } from "./alat";
import { bidik as b, buatKamera, langkah, taruh } from "./alat-adegan";
import { buatBulan, duduk, type Gerak, pemain, telapak } from "./babak";
import { buatKit } from "./kit";
import { buatLatarKampung } from "./latar-kampung";
import { CAHAYA_MALAM } from "./latar-kolam";
import { buatBebek, buatZzz } from "./perlengkapan";
import type { Pose } from "./tokoh";
import { EP27 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP27;
export const WAKTU_RONDA = {
  aturan: T("e27k1") - 0.1,
  lebih: Frasa("e27k1", 1),
  siapa: T("e27a2") - 0.1,
  nanti: T("e27k2") - 0.15,
  malam: T("e27p1") + 0.45,
  maling: T("e27maling") - 0.05,
  uap: T("e27maling") + 1.25,
  lihat: T("e27maling") + 2.3,
  empuk: T("e27m1") - 0.1,
  tidur: T("e27tidur") - 0.05,
  pagi: T("e27p2") + 0.45,
  bangun: T("e27kokok") + 0.85,
  selamat: T("e27k3") - 0.1,
  buatDia: T("e27a3") - 0.1,
  kelima: T("e27k4") - 0.1,
  nambah: T("e27m2") - 0.15,
  akhir: Selesai("e27m2"),
};
const W = WAKTU_RONDA;
const Z_POS = 1.1;
const LANTAI = 0.46;

export const buatRondaBantal = () => {
  const kit = buatKit();
  const { scene, M, MT, mesh } = kit;
  const { pendar, tataLangit } = buatLangit(scene, true);
  const { angin, depan, jembatan } = buatLatarKampung(kit);
  depan.visible = jembatan.visible = false;
  const bulan = buatBulan(kit, pendar);

  // ---- halaman dan pos ronda ----
  const tanah = kanvas(512, 512, (c) => {
    c.fillStyle = "#d8b67c";
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 600; i++) {
      c.fillStyle = i % 3 ? "rgba(150,108,60,.24)" : "rgba(255,238,200,.36)";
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
  tanah.wrapS = tanah.wrapT = THREE.RepeatWrapping;
  tanah.repeat.set(9, 2);
  mesh(
    new THREE.PlaneGeometry(44, 9).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: tanah }),
    0,
    0.03,
    4,
  );
  const pos = new THREE.Group();
  pos.position.z = Z_POS;
  scene.add(pos);
  const bambu = M(0xc9a552);
  const kayu = MT(0xb5713c, "plank");
  mesh(new THREE.BoxGeometry(3, 0.1, 1.7), kayu, 0, LANTAI - 0.05, 0, pos);
  [-1.4, 1.4].forEach((x) =>
    [-0.78, 0.78].forEach((z) => {
      mesh(
        new THREE.CylinderGeometry(0.055, 0.062, 2.5, 14),
        bambu,
        x,
        1.25,
        z,
        pos,
      );
      [0.7, 1.3, 1.9].forEach((y) =>
        mesh(
          new THREE.TorusGeometry(0.06, 0.012, 8, 20).rotateX(Math.PI / 2),
          M(0xa88238),
          x,
          y,
          z,
          pos,
        ),
      );
    }),
  );
  const anyam = kanvas(512, 256, (c) => {
    for (let x = 0; x < 16; x++)
      for (let y = 0; y < 8; y++) {
        c.fillStyle = (x + y) % 2 ? "#c99a5c" : "#b38247";
        c.fillRect(x * 32, y * 32, 32, 32);
        c.fillStyle = "rgba(255,235,180,.22)";
        if ((x + y) % 2) c.fillRect(x * 32 + 4, y * 32, 6, 32);
        else c.fillRect(x * 32, y * 32 + 4, 32, 6);
      }
  });
  mesh(
    new THREE.BoxGeometry(2.8, 1.75, 0.05),
    new THREE.MeshLambertMaterial({ map: anyam }),
    0,
    LANTAI + 0.88,
    -0.8,
    pos,
  );
  const ijuk = kanvas(512, 256, (c) => {
    c.fillStyle = "#caa155";
    c.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 420; i++) {
      c.fillStyle = i % 2 ? "rgba(120,82,34,.3)" : "rgba(250,222,150,.32)";
      c.fillRect((i * 97.3) % 512, (i * 53) % 256, 3, 40 + ((i * 7) % 60));
    }
  });
  [-1, 1].forEach((s) => {
    const a = mesh(
      new THREE.BoxGeometry(3.6, 0.12, 1.45),
      new THREE.MeshLambertMaterial({ map: ijuk }),
      0,
      2.72,
      s * 0.58,
      pos,
    );
    a.rotation.x = s * 0.55;
  });
  mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 3.7, 16).rotateZ(Math.PI / 2),
    M(0x8a5a2c),
    0,
    3.08,
    0,
    pos,
  );
  kit.woodSign(pos, "POS RONDA", 0, 2.42, 1.22, 1.75, 0.42);
  // Kentongan dan lampu gantung
  const kentongan = mesh(
    new THREE.CapsuleGeometry(0.09, 0.42, 8, 20),
    M(0x8a5a2c),
    -1.12,
    1.78,
    0.86,
    pos,
  );
  kentongan.rotation.z = 0.05;
  mesh(
    new THREE.BoxGeometry(0.035, 0.32, 0.02),
    M(0x2a1a10),
    -1.12,
    1.78,
    0.955,
    pos,
  );
  const bohlam = mesh(
    new THREE.SphereGeometry(0.075, 18, 14),
    new THREE.MeshBasicMaterial({ color: 0xffe9a8 }),
    0,
    1.98,
    0.35,
    pos,
  );
  mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.5, 6),
    M(0x2a2420),
    0,
    2.28,
    0.35,
    pos,
  );
  const cahayaLampu = pendar(0xffc766, 2.2);
  cahayaLampu.position.copy(bohlam.position);
  pos.add(cahayaLampu);
  const lampu = new THREE.PointLight(0xffc878, 0, 9, 1.3);
  lampu.position.set(0, 2, Z_POS + 1.6);
  scene.add(lampu);
  const isiMuka = new THREE.PointLight(0xffe2c4, 0, 11, 1.4);
  isiMuka.position.set(0, 2.4, 6.6);
  scene.add(isiMuka);

  // ---- bantal, tikar, karung ----
  const buatBantal = (warna: number) => {
    const g = new THREE.Group();
    const m = mesh(new THREE.SphereGeometry(0.3, 28, 20), M(warna), 0, 0, 0, g);
    m.scale.set(1.15, 0.46, 0.8);
    [-1, 1].forEach((x) =>
      [-1, 1].forEach((z) => {
        const s = mesh(
          new THREE.SphereGeometry(0.075, 14, 10),
          M(warna),
          x * 0.255,
          0,
          z * 0.165,
          g,
        );
        s.scale.set(1.3, 0.55, 1);
      }),
    );
    for (let i = -1; i < 2; i++)
      mesh(
        new THREE.TorusGeometry(0.2, 0.008, 6, 30),
        M(0xffffff),
        i * 0.13,
        0,
        0,
        g,
      ).scale.set(1, 0.69, 1.17);
    [...g.children].slice(-3).forEach((o) => (o.rotation.y = Math.PI / 2));
    poles(g);
    scene.add(g);
    return g;
  };
  const bantal = [0x5fa8e0, 0xf2b63c, 0xf08a9c].map(buatBantal);
  const tikar = mesh(
    new THREE.BoxGeometry(2.3, 0.035, 0.95),
    MT(0x4f9a8a, "plank"),
    0.05,
    0.05,
    3.05,
  );
  const karung = new THREE.Group();
  mesh(
    new THREE.SphereGeometry(0.27, 24, 18),
    M(0x8d7a5c),
    0,
    0.24,
    0,
    karung,
  ).scale.set(1, 1.05, 0.9);
  mesh(
    new THREE.ConeGeometry(0.12, 0.2, 16).rotateX(Math.PI),
    M(0x8d7a5c),
    0,
    0.55,
    0,
    karung,
  );
  mesh(
    new THREE.TorusGeometry(0.06, 0.02, 8, 18).rotateX(Math.PI / 2),
    M(0xe6c78c),
    0,
    0.49,
    0,
    karung,
  );
  scene.add(karung);
  const kilap = pendar(0xfff3b0, 1.5);
  scene.add(kilap);

  // ---- ayam jantan di atap ----
  const ayam = buatBebek(kit, 0xb5532f, 2);
  const jengger = new THREE.Group();
  for (let i = 0; i < 4; i++)
    mesh(
      new THREE.SphereGeometry(0.036, 12, 10),
      M(0xe5262b),
      0,
      0.1 + Math.sin(i) * 0.012,
      0.05 - i * 0.042,
      jengger,
    );
  mesh(
    new THREE.SphereGeometry(0.03, 12, 10),
    M(0xe5262b),
    0,
    -0.075,
    0.1,
    jengger,
  ).scale.y = 1.5;
  ayam.kepala.add(jengger);
  for (let i = 0; i < 6; i++) {
    const e = mesh(
      new THREE.TorusGeometry(0.2, 0.026, 8, 18, 1.9),
      M([0x1f4f4a, 0x2f7a5a, 0x1c2b4a][i % 3]),
      (i - 2.5) * 0.03,
      0.26,
      -0.3,
      ayam.g,
    );
    e.rotation.set(0, Math.PI / 2, 0.2 + i * 0.06);
  }

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const kades = pemain(kit, "kades", 0.6);
  const siti = pemain(kit, "siti", 2.3);
  const ujang = pemain(kit, "ujang", 3.7);
  const maling = pemain(kit, "gelap", 2.9, { shades: 0, shirt: 0x4a4458 });
  // Kupluk dan topeng sarung di leher
  const kupluk = new THREE.Group();
  mesh(
    new THREE.SphereGeometry(0.385, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.47),
    M(0x2c2a38),
    0,
    0.03,
    -0.015,
    kupluk,
  );
  mesh(
    new THREE.TorusGeometry(0.368, 0.045, 12, 40).rotateX(Math.PI / 2),
    M(0x6a5fa0),
    0,
    0.075,
    -0.015,
    kupluk,
  );
  mesh(
    new THREE.SphereGeometry(0.075, 16, 12),
    M(0x6a5fa0),
    0,
    0.43,
    -0.015,
    kupluk,
  );
  maling.kepala.add(kupluk);
  poles(kupluk);
  const gelas = Array.from({ length: 4 }, () => {
    const g = new THREE.Group();
    mesh(
      new THREE.CylinderGeometry(0.062, 0.05, 0.13, 20),
      M(0xf7f2e6),
      0,
      0,
      0,
      g,
    );
    mesh(
      new THREE.CylinderGeometry(0.054, 0.054, 0.012, 20),
      M(0x3a1f10),
      0,
      0.062,
      0,
      g,
    );
    mesh(
      new THREE.TorusGeometry(0.035, 0.01, 8, 18),
      M(0xf7f2e6),
      0.07,
      0,
      0,
      g,
    );
    scene.add(g);
    return g;
  });
  const zzz = [buatZzz(kit, 3), buatZzz(kit, 3), buatZzz(kit, 3)];

  // ---- naskah gerak ----
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const peluk: Pose = { kiri: [1.25, -0.25], kanan: [1.25, -0.25] };
  const ngopi: Pose = { kanan: [1.35, -0.1], kiri: [0.1, 0.9] };
  const seruput: Pose = {
    kanan: [1.95, -0.35],
    kiri: [0.1, 0.9],
    kepala: [-0.08, 0, 0],
    mata: 0.6,
  };
  const gerakAsep: Gerak = [
    [0, { ...peluk, hadap: 0.4, kepala: [0, 0.15, 0.08], mata: 1.2 }],
    [
      Frasa("e27a1", 2),
      { ...peluk, hadap: 0.35, kepala: [0.18, 0.1, 0], mata: 1.15 },
    ],
    [W.aturan, { ...peluk, hadap: 0.4, kepala: [0, 0.15, 0] }],
    [
      W.siapa,
      {
        ...peluk,
        kiri: [0.7, 1.1],
        hadap: 0.35,
        kepala: [0, 0.1, 0.12],
        mata: 1.3,
      },
    ],
    [W.nanti, { ...peluk, hadap: 0.45, kepala: [0, 0.15, 0], mata: 1.4 }],
    [
      W.malam,
      {
        pejam: true,
        kiri: [0.6, 0.15],
        kanan: [0.6, 0.15],
        kepala: [0.12, 0, 0.36],
      },
    ],
    [W.pagi, { ...ngopi, hadap: 0.35, kepala: [0.22, 0.1, 0] }],
    [
      W.buatDia,
      {
        kiri: [1.5, 0.3],
        kanan: [1.25, -0.05],
        hadap: 0.3,
        kepala: [0.1, 0.1, 0.08],
        mata: 1.55,
      },
    ],
    [W.kelima, { ...ngopi, hadap: 0.5, kepala: [0, 0.2, 0], mata: 1.35 }],
    [W.nambah, { ...ngopi, hadap: 0.25, kepala: [0.2, 0, 0], mata: 1.15 }],
    [
      W.akhir + 0.25,
      {
        ...ngopi,
        kiri: [1.9, -0.45],
        hadap: 0.2,
        kepala: [0.2, 0, 0.1],
        mata: 0.4,
      },
    ],
  ];
  const gerakKades: Gerak = [
    [0, { ...PINGGANG, hadap: -0.35, kepala: [0, -0.1, 0] }],
    [
      W.aturan,
      {
        kiri: [1.9, 0.2],
        kanan: [0.1, 0.9],
        hadap: -0.3,
        kepala: [0, -0.1, 0.06],
      },
    ],
    [
      W.lebih,
      {
        kiri: [0.1, 0.9],
        kanan: [1.1, 0.6],
        hadap: -0.25,
        kepala: [0.12, -0.1, 0],
      },
    ],
    [W.siapa, { ...PINGGANG, hadap: -0.3, mata: 0.9 }],
    [
      W.nanti,
      { ...PINGGANG, hadap: 0.15, kepala: [0.05, 0.2, 0.08], mata: 0.62 },
    ],
    [
      W.malam,
      {
        pejam: true,
        kiri: [0.6, 0.15],
        kanan: [0.6, 0.15],
        kepala: [0.12, 0, -0.36],
      },
    ],
    [W.pagi, { ...ngopi, hadap: -0.15, kepala: [0.24, -0.05, 0] }],
    [W.selamat, { ...ngopi, hadap: -0.1, kepala: [0.18, 0, 0.08], mata: 0.9 }],
    [W.buatDia, { ...seruput, hadap: -0.2 }],
    [
      W.kelima,
      {
        ...ngopi,
        kiri: [0.9, 0.9],
        hadap: -0.35,
        kepala: [0, -0.1, 0.05],
        mata: 0.95,
      },
    ],
    [
      Frasa("e27k4", 2),
      {
        ...ngopi,
        kiri: [2.5, 0.3],
        hadap: -0.2,
        kepala: [0, -0.05, 0.05],
        mata: 1.05,
      },
    ],
    [W.nambah, { ...ngopi, hadap: -0.1, kepala: [0.24, 0, 0], mata: 1.15 }],
    [W.akhir + 0.35, { ...seruput, hadap: 0 }],
  ];
  const gerakWarga: Gerak = [
    [0, { ...ngopi, kepala: [0.24, 0, 0] }],
    [W.kelima, { ...seruput }],
    [W.nambah, { ...ngopi, kepala: [0.24, 0, 0], mata: 1.2 }],
  ];
  const gerakMaling: Gerak = [
    [
      0,
      {
        kiri: [1.2, 0.5],
        kanan: [1.2, 0.5],
        hadap: -0.75,
        kepala: [0.08, 0.2, 0],
        mata: 1.15,
      },
    ],
    [
      W.uap,
      {
        kiri: [0.3, 0.5],
        kanan: [1.95, -0.4],
        hadap: -0.3,
        kepala: [-0.28, 0, 0.1],
        mata: 0.3,
      },
    ],
    [
      W.uap + 0.75,
      {
        kiri: [0.2, 0.3],
        kanan: [0.2, 0.3],
        hadap: -0.3,
        kepala: [0.12, 0, 0.1],
        mata: 0.45,
      },
    ],
    [
      W.lihat,
      {
        kiri: [0.7, 0.8],
        kanan: [0.7, 0.8],
        hadap: -0.45,
        kepala: [0.3, -0.2, 0],
        mata: 1.5,
      },
    ],
    [W.empuk, { ...peluk, hadap: -0.25, kepala: [0.1, 0, 0.16], mata: 0.6 }],
    [W.tidur, { pejam: true, kiri: [0.5, 0.2], kanan: [0.9, 0.1] }],
    [W.bangun, { kiri: [0.5, 0.2], kanan: [0.9, 0.1], mata: 1.65 }],
    [
      W.selamat,
      {
        kiri: [0.6, 0.6],
        kanan: [0.6, 0.6],
        kepala: [-0.15, 0, 0],
        mata: 1.65,
      },
    ],
    [
      W.buatDia,
      { kiri: [0.6, 0.3], kanan: [0.6, 0.3], kepala: [0, -0.3, 0], mata: 1.35 },
    ],
    [
      W.kelima,
      {
        kiri: [0.6, 0.3],
        kanan: [0.6, 0.3],
        kepala: [0.2, 0.25, 0],
        mata: 0.8,
      },
    ],
    [
      W.nambah,
      {
        kanan: [2.85, 0.3],
        kiri: [0.6, 0.3],
        kepala: [-0.05, 0.1, 0.14],
        mata: 0.75,
      },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.6, 7.6), ke: b(0, 1.45, 6.2), lama: 1 },
      { mulai: W.lebih, dari: b(0, 1.4, 6.1), ke: b(0, 1.35, 5.7) },
      { mulai: W.nanti, dari: b(0, 1.42, 5.7), ke: b(0.05, 1.42, 5.2) },
      { mulai: W.malam, dari: b(0, 1.55, 7.6), ke: b(0, 1.4, 6.7) },
      { mulai: W.empuk, dari: b(0, 1.25, 5.6), ke: b(0, 1.15, 5) },
      { mulai: W.tidur, dari: b(0, 1.1, 5.6), ke: b(0, 1.2, 6.2) },
      { mulai: W.pagi, dari: b(0, 1.75, 8), ke: b(0, 1.5, 6.9), lama: 1.6 },
      {
        mulai: W.bangun - 0.1,
        dari: b(-0.3, 0.75, 4.4),
        ke: b(-0.35, 0.65, 3.6),
        lama: 0.7,
      },
      { mulai: W.selamat, dari: b(0, 1.4, 7.5), ke: b(0, 1.35, 7) },
      { mulai: W.nambah, dari: b(0, 1.3, 6.8), ke: b(0, 1.2, 6.2) },
      {
        mulai: W.akhir + 0.3,
        dari: b(0, 1.25, 6.4),
        ke: b(0, 1.45, 7.8),
        lama: 1.6,
      },
    ],
    -6,
    TOTAL_DETIK,
  );
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 210);
  const v = new THREE.Vector3();

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    const gelap = d < W.pagi;
    const semua = [asep, kades, siti, ujang, maling];
    asep.pose(d, gerakAsep, mulutPada("asep", d));
    kades.pose(d, gerakKades, mulutPada("kades", d));
    siti.pose(d, gerakWarga, 0);
    ujang.pose(d, gerakWarga, 0);
    maling.pose(
      d,
      gerakMaling,
      Math.max(
        mulutPada("maling", d),
        antara(W.uap + 0.1, W.uap + 0.65) ? 0.9 : 0,
      ),
    );
    semua.forEach((t) => {
      t.g.visible = false;
      t.g.rotation.x = t.g.rotation.z = 0;
      langkah(t, d, 0);
    });
    tikar.visible = d >= W.malam;
    karung.visible = d >= W.maling;

    // ---- warga ----
    if (d < W.malam) {
      taruh(asep.g, -0.64, 0, 3);
      taruh(kades.g, 0.64, 0, 3);
    } else if (gelap) {
      [asep, kades].forEach((t, i) => {
        const napas = Math.sin(d * 3.7 + i * Math.PI);
        taruh(
          t.g,
          i ? 0.92 : -0.92,
          LANTAI - 0.33 + napas * 0.012,
          Z_POS + 0.62,
        );
        duduk(t, 1);
        t.kepala.rotation.x += napas * 0.05;
      });
    } else {
      taruh(asep.g, -0.74, 0, 2.3);
      taruh(kades.g, 0.74, 0, 2.3);
      taruh(siti.g, 1.42, 0, 1.65);
      siti.g.rotation.y = -0.4;
      taruh(ujang.g, -1.42, 0, 1.65);
      ujang.g.rotation.y = 0.4;
    }

    // ---- maling ----
    if (antara(W.maling, W.tidur)) {
      const u = halus((d - W.maling) / 1.2);
      const dekat = halus((d - W.lihat - 0.35) / 0.5);
      taruh(maling.g, 2.6 - u * 1.75 - dekat * 0.55, 0, 3.05);
      const jalan = u < 1 || (dekat > 0 && dekat < 1);
      langkah(maling, d * 0.62, jalan ? 0.75 : 0);
      maling.g.position.y = jalan ? Math.abs(Math.sin(d * 6.8)) * 0.05 : 0;
      taruh(karung, maling.g.position.x + 0.5, dekat > 0.5 ? 0 : 0.42, 2.85);
    } else if (d >= W.tidur) {
      taruh(karung, 1.18, 0.04, 2.95);
      if (d < W.selamat) {
        const napas = Math.sin(d * 3.7 + 1);
        taruh(maling.g, 0.82, 0.29 + napas * 0.01, 3.08);
        maling.g.rotation.set(0, 0, Math.PI / 2);
        maling.kepala.rotation.z += -0.1;
      } else {
        // Duduk bersila di tikar
        const k = halus((d - W.selamat) / 0.25);
        taruh(maling.g, 0, -0.3 + (1 - k) * 0.1, 2.95);
        maling.kaki.forEach((x, i) => {
          x.rotation.set(-1.45, 0, (i ? 1 : -1) * 0.5);
          const lutut = x.children.find((o) => o instanceof THREE.Group);
          if (lutut) lutut.rotation.x = 0.75;
        });
      }
    }

    // ---- bantal: Asep, Pak Kades, dan satu lagi ----
    bantal.forEach((g) => {
      g.visible = true;
      g.rotation.set(0, 0, 0);
      g.scale.setScalar(1);
    });
    if (d < W.malam) {
      telapak(asep, true, v);
      bantal[0].position.set(v.x - 0.12, v.y - 0.06, v.z + 0.08);
      bantal[0].scale.setScalar(0.82);
      bantal[0].rotation.set(1.2, 0, 0);
      bantal[1].position.set(0.5, LANTAI + 0.13, Z_POS + 0.45);
      const loncat = antara(W.lebih, W.lebih + 0.5)
        ? Math.sin(((d - W.lebih) / 0.5) * Math.PI) * 0.18
        : 0;
      bantal[2].position.set(0.42, LANTAI + 0.39 + loncat, Z_POS + 0.45);
      bantal[2].rotation.y = 0.15;
    } else {
      if (gelap) {
        bantal[0].position.set(-1.22, LANTAI + 0.68, Z_POS + 0.62);
        bantal[0].rotation.set(1.35, 0, -0.5);
        bantal[1].position.set(1.22, LANTAI + 0.68, Z_POS + 0.62);
        bantal[1].rotation.set(1.35, 0, 0.5);
      } else {
        bantal[0].position.set(-0.55, LANTAI + 0.13, Z_POS + 0.2);
        bantal[1].position.set(0.5, LANTAI + 0.13, Z_POS + 0.2);
      }
      bantal[2].position.set(-0.62, 0.19, 3.05);
      if (antara(W.empuk, W.tidur)) {
        telapak(maling, true, v);
        bantal[2].position.set(v.x - 0.08, v.y + 0.02, v.z + 0.08);
        bantal[2].rotation.set(1.2, 0, 0);
      }
      if (d >= W.selamat) {
        bantal[2].position.set(0.02, 0.5, 3.34);
        bantal[2].rotation.set(1.05, 0, 0);
      }
    }
    kilap.visible = antara(W.lihat - 0.1, W.empuk);
    kilap.position.set(-0.62, 0.35, 3.2);
    kilap.scale.setScalar(1.5 + Math.sin(d * 9) * 0.25);

    // ---- ayam, kopi, dan dengkur ----
    ayam.g.visible = d >= W.pagi;
    ayam.g.position.set(0.95, 3.12, Z_POS);
    ayam.g.rotation.y = -0.5;
    ayam.g.scale.setScalar(1.15);
    const kokok = antara(T("e27kokok") + 0.02, T("e27kokok") + 1.45);
    ayam.tata(d, 0, 0, kokok ? 1 : 0);
    if (kokok) ayam.leher.rotation.x = -0.35;
    [asep, kades, siti, ujang].forEach((t, i) => {
      gelas[i].visible = !gelap;
      telapak(t, true, v);
      gelas[i].position.set(v.x, v.y + 0.07, v.z + 0.07);
    });
    const lelap = antara(W.malam, W.pagi);
    zzz[0](d, lelap, -0.8, 1.75, 2.1, -1);
    zzz[1](d + 0.4, lelap, 0.8, 1.75, 2.1, 1);
    zzz[2](d + 0.8, antara(W.tidur + 0.25, W.bangun), -0.55, 0.75, 3.3, 1);

    // ---- cahaya ----
    const w = gelap ? CAHAYA_MALAM : CAHAYA_ALAMI[0];
    bulan.visible = gelap;
    cahayaLampu.visible = gelap;
    cahayaLampu.material.opacity = 0.85 + 0.1 * Math.sin(d * 5);
    lampu.intensity = gelap ? 7 : 0;
    isiMuka.intensity = gelap ? 8 : 0;
    tataLangit(d, w, false);
    tataCahaya(w);
    kabut.color.setHex(w.bawah);
    angin.waktu.value = d;
    tataKamera(
      d,
      kamera,
      antara(W.selamat, W.selamat + 0.2) ? 0.015 * jepit(1) : 0,
    );
  };
  return { scene, tata, kabut, lensa };
};
