import * as THREE from "three";
import { CAHAYA_ALAMI, poles } from "./alami";
import { halus, jepit, kanvas, muncul } from "./alat";
import {
  bidik as b,
  buatKamera,
  langkah,
  loncat,
  taruh,
  Z,
} from "./alat-adegan";
import {
  buatAsap,
  buatKeringat,
  duduk,
  type Gerak,
  pemain,
  telapak,
} from "./babak";
import { buatKit } from "./kit";
import { buatLatarKolam, Z_SAUNG } from "./latar-kolam";
import type { Pose } from "./tokoh";
import { EP6 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP6;

export const WAKTU_KURSI = {
  hantu: T("e6a1") - 0.12,
  seram: T("e6u2") - 0.12,
  hidup: T("e6a2") - 0.12,
  lihat: T("e6lihat") - 0.05,
  kades: T("e6lihat") + 0.4,
  jadi: Frasa("e6u3", 2),
  bujuk: T("e6k1") - 0.3,
  tolak: T("e6a3") - 0.1,
  kejar: T("e6k2") - 0.15,
  capek: T("e6p1") + 0.45,
  sodor: T("e6a4") + 0.35,
  duduk: T("e6duduk") + 0.05,
  selamat: T("e6k3") - 0.1,
};
const W = WAKTU_KURSI;

/** Mendung kehijauan selama kursinya masih dikira angker. */
const ANGKER = {
  ...CAHAYA_ALAMI[0],
  atas: 0x40566a,
  bawah: 0x9fb3ac,
  surya: 0xc4dcd2,
  kuat: 0.62,
  langit: 0xaec4c4,
  tanah: 0x5a6458,
  isi: 0.62,
};

export const buatKursiTerlarang = () => {
  const kit = buatKit();
  const { scene, M, MT, mesh } = kit;
  const { kabut, tataLatar } = buatLatarKolam(kit);

  // ---- kursi kayu berbantal merah dengan papan larangan ----
  const kursi = new THREE.Group();
  const kayu = MT(0x9a6236, "plank");
  const tua = M(0x6b3f1e);
  [
    [-0.25, -0.2],
    [0.25, -0.2],
    [-0.25, 0.22],
    [0.25, 0.22],
  ].forEach(([x, z]) =>
    mesh(
      new THREE.CylinderGeometry(0.035, 0.03, 0.46, 12),
      tua,
      x,
      0.23,
      z,
      kursi,
    ),
  );
  mesh(new THREE.BoxGeometry(0.62, 0.07, 0.56), kayu, 0, 0.47, 0, kursi);
  const bantal = mesh(
    new THREE.SphereGeometry(0.3, 28, 18),
    M(0xd23f4f),
    0,
    0.53,
    0.02,
    kursi,
  );
  bantal.scale.set(0.95, 0.24, 0.84);
  [-0.27, 0.27].forEach((x) => {
    mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.86, 12),
      tua,
      x,
      0.88,
      -0.24,
      kursi,
    );
    mesh(
      new THREE.SphereGeometry(0.055, 16, 12),
      M(0xf2c230),
      x,
      1.34,
      -0.24,
      kursi,
    );
  });
  const emas = kanvas(512, 320, (c) => {
    c.fillStyle = "#fff6df";
    c.fillRect(0, 0, 512, 320);
    c.strokeStyle = "#e5483b";
    c.lineWidth = 22;
    c.strokeRect(11, 11, 490, 298);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = '800 96px "Baloo 2"';
    c.fillStyle = "#e5483b";
    c.fillText("DILARANG", 256, 112);
    c.fillText("DUDUK!", 256, 222);
  });
  const sandaran = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.36, 0.05), [
    tua,
    tua,
    tua,
    tua,
    new THREE.MeshBasicMaterial({ map: emas }),
    tua,
  ]);
  sandaran.position.set(0, 1.08, -0.23);
  sandaran.castShadow = true;
  kursi.add(sandaran);
  scene.add(kursi);
  poles(kursi);
  sandaran.material[4] = new THREE.MeshBasicMaterial({ map: emas });

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const ujang = pemain(kit, "ujang", 3.7);
  const kades = pemain(kit, "kades", 0.6);
  // Peci yang pindah kepala
  const peciKades = kades.kepala.children.filter(
    (o) =>
      o instanceof THREE.Mesh &&
      o.geometry.type === "CylinderGeometry" &&
      Math.abs(o.geometry.parameters.radiusTop - 0.27) < 0.001,
  );
  const peci = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.29, 0.325, 0.2, 32),
    M(0x1c1a1e),
    0,
    0,
    0,
    peci,
  );
  scene.add(peci);
  poles(peci);
  const lap = mesh(
    new THREE.BoxGeometry(0.2, 0.02, 0.16),
    M(0xf4f0e4),
    0,
    0,
    0,
  );
  const keringat = buatKeringat(kit, 8);
  const kabutLantai = buatAsap(kit, 16, 0xdce8e4);
  const konfeti = Array.from({ length: 70 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(0.055, 0.085),
      new THREE.MeshBasicMaterial({
        color: [0xe5483b, 0xf2c230, 0x3f8fd8, 0x44a85b, 0xff9dbd][i % 5],
        side: THREE.DoubleSide,
      }),
    );
    scene.add(m);
    return m;
  });

  // ---- naskah gerak ----
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const angkat: Pose = { kiri: [2.9, 0.1], kanan: [2.9, 0.1], hadap: 0.9 };
  const lari: Pose = {
    kiri: [0.6, 1.4],
    kanan: [0.6, 1.4],
    hadap: 0.9,
    kepala: [-0.1, -0.5, 0],
    mata: 1.45,
  };
  const gerakAsep: Gerak = [
    [0, { hadap: -0.25, kiri: [0.5, 0.5], kepala: [0.2, -0.2, 0], mata: 0.9 }],
    [
      T("e6u1"),
      { hadap: -0.5, kiri: [0.5, 1.5], kanan: [0.5, 1.5], mata: 1.5 },
    ],
    [
      W.hantu,
      {
        hadap: -0.4,
        kiri: [1.1, 0.5],
        kanan: [0.2, 0.4],
        kepala: [0, -0.1, 0.1],
        mata: 1.2,
      },
    ],
    [
      Frasa("e6a1", 1),
      {
        hadap: -0.3,
        kiri: [1.9, -0.3],
        kanan: [1.9, -0.3],
        kepala: [0.05, 0.1, -0.08],
        mata: 1.35,
      },
    ],
    [
      W.hidup,
      {
        hadap: -0.1,
        kiri: [1.8, -0.35],
        kanan: [1.8, -0.35],
        kepala: [0.08, -0.15, 0.1],
        mata: 1.4,
      },
    ],
    [W.lihat, { hadap: 0, kepala: [0, -0.5, 0], mata: 1.2 }],
    [
      W.jadi,
      { hadap: 0, kiri: [0.4, 1.2], kepala: [-0.05, -0.35, 0], mata: 1.5 },
    ],
    [W.bujuk, { hadap: -0.45, kepala: [0, -0.1, 0], mata: 1.2 }],
    [
      W.tolak,
      {
        hadap: -0.25,
        kiri: [1.5, 0.35],
        kanan: [1.5, 0.35],
        kepala: [-0.08, 0, 0],
        mata: 1.4,
      },
    ],
    [W.kejar, lari],
    [
      W.capek,
      {
        hadap: 0.1,
        kiri: [0.7, 0.05],
        kanan: [0.7, 0.05],
        kepala: [0.35, 0, 0.1],
        mata: 0.65,
      },
    ],
    [
      Frasa("e6a4", 2),
      {
        hadap: 0,
        kiri: [0.2, 0.6],
        kanan: [2, -0.35],
        kepala: [-0.05, 0, 0.1],
        mata: 0.5,
      },
    ],
    [
      W.duduk,
      {
        kiri: [0.5, 0.35],
        kanan: [0.5, 0.35],
        kepala: [-0.12, 0, 0],
        mata: 0.4,
      },
    ],
    [
      W.duduk + 0.5,
      {
        kiri: [0.5, 0.35],
        kanan: [0.5, 0.35],
        kepala: [0.05, 0, 0],
        mata: 1.5,
      },
    ],
    [
      W.selamat + 0.5,
      {
        kiri: [0.5, 1.5],
        kanan: [0.5, 1.5],
        kepala: [-0.05, 0, 0],
        mata: 1.55,
      },
    ],
  ];
  const gerakUjang: Gerak = [
    [0, { hadap: 0.9, kiri: [1.5, 0.3], kanan: [1.5, 0.3], mata: 1.4 }],
    [
      Frasa("e6u1", 1),
      { hadap: 0.45, kanan: [1.3, 0.5], kiri: [0.2, 0.6], mata: 1.25 },
    ],
    [W.hantu, { hadap: 0.4, kepala: [0, 0.1, 0] }],
    [
      W.seram,
      {
        hadap: 0.1,
        kiri: [2.05, -0.4],
        kepala: [0.12, 0.05, -0.1],
        mata: 1.15,
      },
    ],
    [
      Frasa("e6u2", 1),
      {
        hadap: 0,
        kiri: [2.05, -0.4],
        kanan: [0.8, 0.8],
        kepala: [0.06, 0, 0.1],
        mata: 1.3,
      },
    ],
    [W.lihat, { hadap: 0, kepala: [0, 0.5, 0] }],
    [
      T("e6u3"),
      { hadap: 0.1, kanan: [1.3, 0.35], kepala: [0, 0.25, 0.05], mata: 0.9 },
    ],
    [
      W.jadi,
      { hadap: 0, kanan: [0.3, 1.5], kepala: [0.05, 0, -0.06], mata: 1.15 },
    ],
    [
      W.selamat,
      {
        hadap: 0.35,
        kiri: [0.4, 2.6],
        kanan: [0.4, 2.6],
        kepala: [-0.1, 0, 0],
      },
    ],
  ];
  const gerakKades: Gerak = [
    [0, {}],
    [
      W.lihat,
      {
        kanan: [0.3, 2.3],
        kiri: [0.1, 0.4],
        kepala: [0.02, 0, 0.12],
        mata: 1.1,
      },
    ],
    [
      W.bujuk,
      { hadap: 0.35, kanan: [0.9, 0.2], kepala: [0.15, 0.1, 0.12], mata: 0.8 },
    ],
    [
      Frasa("e6k1", 2),
      {
        hadap: 0.3,
        kiri: [0.8, 1.3],
        kanan: [0.8, 0.3],
        kepala: [0.05, 0.15, 0.16],
        mata: 0.8,
      },
    ],
    [W.kejar, { ...angkat, kepala: [-0.05, -0.3, 0], mata: 1.2 }],
    [
      W.capek,
      { hadap: -0.7, kiri: [1.2, 0.1], kepala: [0.1, 0, 0], mata: 0.8 },
    ],
    [
      W.selamat,
      {
        ...PINGGANG,
        hadap: -0.3,
        kiri: [0.4, 2.6],
        kanan: [0.4, 2.6],
        kepala: [-0.1, 0, 0],
        mata: 1.15,
      },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.6, 7.8), ke: b(0, 1.4, 5.9), lama: 1 },
      { mulai: W.hantu, dari: b(0, 1.4, 5.9), ke: b(0, 1.38, 5.5) },
      { mulai: W.seram, dari: b(-0.55, 1.35, 4.4), ke: b(-0.55, 1.35, 3.5) },
      { mulai: W.hidup, dari: b(0.55, 1.35, 4), ke: b(0.55, 1.35, 3.6) },
      { mulai: W.lihat, dari: b(0, 1.45, 6.2), ke: b(0, 1.45, 6.2), lama: 0.3 },
      {
        mulai: W.kades + 0.1,
        dari: b(0, 1.45, 6, 2.2),
        ke: b(0, 1.5, 4.2, 2.2),
        lama: 0.45,
      },
      { mulai: T("e6u3") - 0.05, dari: b(0, 1.42, 6.5), ke: b(0, 1.4, 6.2) },
      { mulai: W.bujuk, dari: b(0, 1.4, 5.9), ke: b(0, 1.36, 5.4) },
      { mulai: W.kejar, dari: b(0, 1.6, 7.6), ke: b(0, 1.6, 8) },
      { mulai: W.capek, dari: b(0, 1.45, 6.2), ke: b(0, 1.35, 5.4) },
      { mulai: W.duduk, dari: b(0, 1.2, 4.6), ke: b(0, 1.2, 3.8), lama: 0.6 },
      {
        mulai: W.selamat,
        dari: b(0, 1.35, 5.2),
        ke: b(0, 1.4, 6.4),
        lama: 0.7,
      },
    ],
    Z_SAUNG,
    TOTAL_DETIK,
  );
  const v = new THREE.Vector3();

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    [asep.g, ujang.g, kades.g].forEach((o) => {
      o.visible = false;
      o.rotation.z = 0;
    });
    peci.visible = lap.visible = false;
    kursi.visible = true;
    kursi.rotation.set(0, 0, 0);
    kursi.scale.setScalar(1.12);

    asep.pose(d, gerakAsep, mulutPada("asep", d));
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));
    kades.pose(d, gerakKades, mulutPada("kades", d));
    [asep, ujang, kades].forEach((t) => langkah(t, d, 0));
    peciKades.forEach((o) => (o.visible = d < W.selamat + 0.1));

    if (d < W.seram) {
      // Asep mundur mau duduk; Mang Ujang datang berlari
      const kaget = T("e6u1");
      const x = 0.56 + 0.16 * halus((d - kaget) / 0.35);
      taruh(asep.g, x, loncat(d, kaget, 0.22, 0.4), Z + 0.15);
      if (d < kaget) duduk(asep, 0.32 * halus(d / kaget));
      const datang = halus((d - kaget + 0.45) / 0.55);
      taruh(ujang.g, -2.6 + 1.95 * datang, 0, Z + 0.15);
      langkah(ujang, d * 1.5, datang > 0 && datang < 1 ? 1.2 : 0);
      taruh(kursi, 0, 0, 2.4);
    } else if (d < W.hidup) {
      taruh(ujang.g, -0.55, 0, Z);
      taruh(kursi, 0.35, 0, 1.9);
    } else if (d < W.lihat) {
      taruh(asep.g, 0.55, 0, Z);
      taruh(kursi, -0.35, 0, 1.9);
    } else if (d < W.bujuk) {
      taruh(asep.g, 0.84, loncat(d, W.jadi + 0.2, 0.1, 0.3), Z);
      taruh(ujang.g, -0.84, 0, Z);
      if (d >= W.kades) taruh(kades.g, 0.06, loncat(d, W.kades, 0.1, 0.3), 2.1);
      asep.g.visible = ujang.g.visible = !antara(
        W.kades + 0.1,
        T("e6u3") - 0.05,
      );
      kursi.visible = false;
    } else if (d < W.kejar) {
      taruh(kades.g, -0.72, 0, Z);
      taruh(asep.g, 0.72, loncat(d, W.tolak, 0.1, 0.3), Z);
      taruh(kursi, -0.05, 0, 2.7);
      // Mengelap bantalan kursi sambil tersenyum
      telapak(kades, true, v);
      taruh(
        lap,
        -0.05 + Math.sin(d * 13) * 0.13,
        0.69,
        2.95 + Math.cos(d * 13) * 0.05,
      );
      lap.visible = d < W.tolak;
    } else if (d < W.capek) {
      // Tiga kali lewat bolak-balik di dermaga
      const lama = 1.05;
      const u = d - W.kejar;
      const n = Math.floor(u / lama);
      const arah = n % 2 ? -1 : 1;
      const x = arah * (-2.5 + ((u % lama) / lama) * 6.2);
      const z = Z + (n % 2 ? -0.6 : 0.2);
      taruh(asep.g, x, Math.abs(Math.sin(d * 12)) * 0.08, z);
      taruh(kades.g, x - arah * 1.35, Math.abs(Math.sin(d * 12 + 1)) * 0.08, z);
      asep.g.rotation.y = arah * 0.95;
      kades.g.rotation.y = arah * 0.95;
      if (arah < 0) asep.kepala.rotation.y *= -1;
      langkah(asep, d * 1.9, 1.6);
      langkah(kades, d * 1.9, 1.6);
      taruh(kursi, kades.g.position.x, 1.86 + kades.g.position.y, z);
      kursi.rotation.set(0, arah * 0.5, Math.sin(d * 12) * 0.06);
      kursi.scale.setScalar(0.95);
    } else {
      const u = halus((d - W.sodor) / 0.9);
      const jatuh = halus((d - W.duduk + 0.12) / 0.22);
      const memantul = d >= W.duduk ? loncat(d, W.duduk + 0.1, 0.06, 0.25) : 0;
      taruh(kursi, 2.1 * (1 - u), 0, Z - 0.35);
      taruh(asep.g, 0, 0.2 * jatuh + memantul, Z - 0.14 * jatuh);
      duduk(asep, jatuh);
      // Kades mengendap dari kanan mendorong kursi
      const intip = d < W.duduk ? 2.85 - 1.55 * u : 1.3;
      if (d < W.duduk || d >= W.selamat)
        taruh(
          kades.g,
          d >= W.selamat ? 0.92 : intip,
          d >= W.selamat ? Math.abs(Math.sin((d - W.selamat) * 7)) * 0.12 : 0,
          d >= W.selamat ? 2.75 : 2.5,
        );
      langkah(kades, d, u > 0 && u < 1 ? 0.7 : 0);
      if (d >= W.selamat) {
        taruh(
          ujang.g,
          -0.92,
          Math.abs(Math.sin((d - W.selamat) * 7 + 1)) * 0.12,
          2.75,
        );
        // Peci meloncat dari kepala Pak Kades ke kepala Asep
        const k = jepit((d - W.selamat - 0.1) / 0.45);
        asep.g.updateMatrixWorld(true);
        asep.kepala.localToWorld(v.set(0, 0.36, -0.02));
        taruh(
          peci,
          0.92 + (v.x - 0.92) * k,
          1.75 + (v.y - 1.75) * k + Math.sin(Math.PI * k) * 0.7,
          2.75 + (v.z - 2.75) * k,
        );
        peci.visible = k > 0;
        peci.rotation.set(0, 0, -k * Math.PI * 2);
        peci.scale.setScalar(1.12);
      }
    }

    keringat(
      d,
      antara(W.capek, W.duduk) || d >= W.selamat + 0.6,
      asep.g.position.x,
      1.62 + asep.g.position.y - (d >= W.duduk ? 0.1 : 0),
      asep.g.position.z,
    );
    konfeti.forEach((m, i) => {
      const u = d - W.selamat - (i % 7) * 0.05;
      m.visible = u > 0;
      m.position.set(
        -1.5 + ((i * 0.618) % 1) * 3 + Math.sin(u * 3 + i) * 0.1,
        3.1 + ((i * 0.37) % 1) * 1.2 - u * (0.9 + (i % 5) * 0.12),
        2 + ((i * 0.7548) % 1) * 1.8,
      );
      m.rotation.set(u * 5 + i, u * 4, i);
    });

    // ---- kabut lantai dan cahaya angker sampai rahasianya terbuka ----
    const angker = 1 - halus((d - W.jadi) / 0.5);
    kabutLantai.forEach((s, i) => {
      s.visible = angker > 0.01;
      s.position.set(
        -2.4 + ((i * 0.618 + d * 0.03) % 1) * 4.8,
        0.12 + (i % 3) * 0.1,
        1.7 + ((i * 0.7548) % 1) * 1.8,
      );
      s.scale.set(1.9, 0.8, 1);
      s.material.opacity = 0.34 * angker;
    });
    tataLatar(d, false, angker > 0.5 ? ANGKER : CAHAYA_ALAMI[0]);
    tataKamera(
      d,
      kamera,
      antara(T("e6u1"), T("e6u1") + 0.35) ||
        antara(W.kades, W.kades + 0.3) ||
        antara(W.duduk + 0.1, W.duduk + 0.4)
        ? 0.03
        : 0,
    );
    bantal.scale.y =
      0.24 * (d >= W.duduk ? 0.6 : 1) * (0.9 + 0.1 * muncul(d, 0, 0.2));
    if (d >= Selesai("e6k3") + 0.3)
      asep.kepala.rotation.y = Math.sin(d * 9) * 0.25;
  };
  return { scene, tata, kabut, lensa };
};
