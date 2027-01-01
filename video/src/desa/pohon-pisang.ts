import * as THREE from "three";
import { CAHAYA_ALAMI } from "./alami";
import { buatCahaya, buatLangit, halus, jepit } from "./alat";
import { bidik as b, buatKamera, langkah, loncat, taruh } from "./alat-adegan";
import { type Gerak, pemain, telapak } from "./babak";
import { buatKit } from "./kit";
import {
  buatLatarSawah,
  buatPematangLebar,
  type Rumpun,
  Z_SAUNG_SAWAH,
} from "./latar-sawah";
import { buatPohonPisang, buatTandan } from "./perlengkapan";
import type { Pose } from "./tokoh";
import { EP29 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP29;
export const WAKTU_PISANG = {
  tugas: T("e29u1") - 0.1,
  tega: T("e29a2") - 0.1,
  sekali: T("e29u2") - 0.1,
  mati: Frasa("e29u2", 1),
  kaki: T("e29u3") - 0.2,
  tunas: T("e29tunas") - 0.05,
  anak: T("e29a3") - 0.05,
  tempat: T("e29u4") - 0.1,
  pamit: T("e29a4") - 0.35,
  tebang: T("e29tebang") - 0.05,
  bulan: T("e29p1") + 0.55,
  bangga: T("e29a5") - 0.15,
  goreng: T("e29s1") - 0.15,
  bimbang: Selesai("e29s1") + 0.1,
  mau: T("e29a6") - 0.1,
  akhir: Selesai("e29a6"),
};
const W = WAKTU_PISANG;
const X_ANAK = 0.3;

export const buatPohonPisangAdegan = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { putih, pendar, tataLangit } = buatLangit(scene, true);
  const latar = buatLatarSawah(kit);
  buatPematangLebar(kit, latar);
  latar.tataJauh(1);
  latar.ladang(
    Array.from(
      { length: 46 * 6 },
      (_, i): Rumpun => ({
        x: -10.4 + (i % 46) * 0.46 + ((i * 7) % 5) * 0.03,
        z: 0.7 - Math.floor(i / 46) * 0.55,
        model: 1,
        skala: 0.95 + ((i * 13) % 7) * 0.03,
        putar: i * 1.7,
      }),
    ),
  );

  // ---- pohon tua, tunas, dan pohon baru ----
  const tua = buatPohonPisang(kit, 1, 0.4);
  const muda = buatPohonPisang(kit, 0, 1.9);
  const tandan = buatTandan(kit);
  tandan.position.set(0.12, 2.02, 0.2);
  tandan.rotation.set(-0.12, 0, 0.14);
  tandan.scale.setScalar(1.08);
  muda.g.add(tandan);
  const tunggul = mesh(
    new THREE.CylinderGeometry(0.17, 0.2, 0.24, 24),
    M(0xa9a058),
    0,
    0.12,
    2.35,
  );
  const irisan = mesh(
    new THREE.CylinderGeometry(0.155, 0.155, 0.012, 24),
    M(0xf0ecc8),
    0,
    0.245,
    2.35,
  );
  const gundukan = mesh(
    new THREE.SphereGeometry(0.62, 30, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    M(0x8a5f38),
    0.16,
    0,
    2.35,
  );
  gundukan.scale.set(1.25, 0.16, 0.8);
  // Keranjang berisi pisang yang baru dipanen
  const keranjang = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.3, 0.22, 0.28, 28),
    M(0xc08a4e),
    0,
    0.14,
    0,
    keranjang,
  );
  mesh(
    new THREE.TorusGeometry(0.3, 0.025, 10, 32).rotateX(Math.PI / 2),
    M(0x8a5a30),
    0,
    0.28,
    0,
    keranjang,
  );
  const panen = buatTandan(kit);
  panen.scale.setScalar(0.62);
  panen.rotation.z = 1.35;
  panen.position.set(-0.22, 0.34, 0);
  keranjang.add(panen);
  keranjang.scale.setScalar(0.82);
  scene.add(keranjang);

  // ---- golok, piring pisang goreng, hati, dan debu ----
  const golok = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.026, 0.03, 0.17, 12),
    M(0x6b4423),
    0,
    0,
    0,
    golok,
  );
  const bilah = mesh(
    new THREE.BoxGeometry(0.095, 0.46, 0.016),
    M(0xd5dbe0),
    0.012,
    0.31,
    0,
    golok,
  );
  bilah.rotation.z = -0.05;
  mesh(
    new THREE.BoxGeometry(0.014, 0.44, 0.018),
    M(0xffffff),
    0.058,
    0.31,
    0,
    golok,
  ).rotation.z = -0.05;
  scene.add(golok);
  const piring = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.21, 0.13, 0.045, 30),
    putih,
    0,
    0,
    0,
    piring,
  );
  for (let i = 0; i < 7; i++) {
    const p = mesh(
      new THREE.CapsuleGeometry(0.042, 0.13, 8, 14),
      M(i % 2 ? 0xd9963a : 0xc9822c),
      Math.sin(i * 2.4) * 0.085,
      0.055 + (i > 4 ? 0.06 : 0),
      Math.cos(i * 2.4) * 0.07,
      piring,
    );
    p.rotation.set(Math.PI / 2, 0, i * 0.9);
  }
  scene.add(piring);
  const uap = Array.from({ length: 5 }, () => {
    const s = pendar(0xffffff, 0.2);
    scene.add(s);
    return s;
  });
  const bentukHati = new THREE.Shape();
  bentukHati.moveTo(0, -0.1);
  bentukHati.bezierCurveTo(-0.17, 0.03, -0.09, 0.14, 0, 0.06);
  bentukHati.bezierCurveTo(0.09, 0.14, 0.17, 0.03, 0, -0.1);
  const hati = Array.from({ length: 6 }, () => {
    const m = mesh(
      new THREE.ShapeGeometry(bentukHati, 12),
      new THREE.MeshBasicMaterial({ color: 0xff5d7e, side: THREE.DoubleSide }),
      0,
      0,
      0,
    );
    m.castShadow = false;
    return m;
  });
  const sorot = new THREE.Mesh(
    new THREE.ConeGeometry(0.75, 4.6, 40, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xfff0b8,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    }),
  );
  sorot.position.set(X_ANAK + 0.5, 2.25, 2.5);
  sorot.rotation.z = -0.22;
  scene.add(sorot);
  const binar = pendar(0xfff2b0, 1.3);
  scene.add(binar);
  const air = Array.from({ length: 6 }, () => {
    const m = mesh(
      new THREE.SphereGeometry(0.028, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xbfeaff }),
      0,
      0,
      0,
    );
    m.castShadow = false;
    return m;
  });

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const ujang = pemain(kit, "ujang", 3.7);
  const siti = pemain(kit, "siti", 2.3);
  const peluk: Pose = { kiri: [1.5, -0.1], kanan: [1.5, -0.1], hadap: 0.75 };
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const gerakAsep: Gerak = [
    [0, { ...peluk, kepala: [0, 0.15, 0.1], mata: 1.45 }],
    [W.tugas, { ...peluk, kepala: [0, 0.2, 0], mata: 1.3 }],
    [W.tega, { ...peluk, kepala: [-0.05, 0.15, 0.1], mata: 1.35 }],
    [W.sekali, { ...peluk, kepala: [0, 0.2, 0.05], mata: 1.05 }],
    [W.mati, { ...peluk, kepala: [0.18, -0.15, 0.2], mata: 0.6 }],
    [W.kaki, { ...peluk, kepala: [0.35, 0.05, 0.05], mata: 1.05 }],
    [
      W.anak,
      {
        kiri: [1.8, -0.4],
        kanan: [0.9, 0.1],
        hadap: 0.55,
        kepala: [0.4, 0.1, 0.08],
        mata: 1.4,
      },
    ],
    [W.tempat, { hadap: 0.6, kepala: [0.05, 0.2, 0], mata: 1.1 }],
    [W.pamit, { ...peluk, kepala: [0.08, 0.05, 0.22], mata: 0.45 }],
    [
      W.tebang,
      {
        kiri: [1.6, -0.35],
        kanan: [1.6, -0.35],
        hadap: 0.35,
        kepala: [0.05, 0.15, 0.08],
        mata: 0.8,
      },
    ],
    [W.bulan, { hadap: 0.6, kepala: [-0.25, 0.1, 0], mata: 1.2 }],
    [
      W.bangga,
      {
        kanan: [1.45, 0.05],
        kiri: [1.5, -0.1],
        hadap: 0.7,
        kepala: [-0.05, 0.1, 0.14],
        mata: 0.7,
      },
    ],
    [W.goreng, { hadap: 0.55, kepala: [0, 0.3, 0], mata: 1.3 }],
    [W.bimbang, { hadap: 0.35, kepala: [-0.22, 0, 0.05], mata: 1 }],
    [W.bimbang + 0.42, { hadap: 0.5, kepala: [0.12, 0.3, 0], mata: 1.25 }],
    [
      W.mau,
      {
        kanan: [1.2, 0.05],
        kiri: [1.45, 0.1],
        hadap: 0.55,
        kepala: [0.08, 0.2, 0.14],
        mata: 0.8,
      },
    ],
    [
      W.akhir + 0.4,
      {
        kanan: [0.3, 0.3],
        kiri: [1.95, -0.4],
        hadap: 0.3,
        kepala: [0, 0, 0.12],
        mata: 0.5,
      },
    ],
  ];
  const angkat: Pose = { kiri: [2.6, 0.35], kanan: [0.4, 0.5] };
  const gerakUjang: Gerak = [
    [0, { ...angkat, hadap: -0.6, kepala: [0, -0.1, 0], mata: 1.05 }],
    [
      W.tugas,
      {
        kiri: [0.3, 0.35],
        kanan: [0.7, 0.7],
        hadap: -0.45,
        kepala: [0, -0.1, 0],
      },
    ],
    [
      W.tega,
      {
        kiri: [0.2, 0.3],
        hadap: -0.45,
        kepala: [0.05, -0.1, 0.06],
        mata: 0.85,
      },
    ],
    [
      W.sekali,
      {
        kiri: [0.2, 0.3],
        kanan: [1.9, 0.1],
        hadap: -0.35,
        kepala: [0, -0.05, 0],
      },
    ],
    [
      W.mati,
      {
        kiri: [0.2, 0.3],
        kanan: [0.8, 0.9],
        hadap: -0.35,
        kepala: [0.08, -0.1, 0.06],
        mata: 0.85,
      },
    ],
    [
      W.kaki,
      {
        kiri: [0.2, 0.3],
        kanan: [0.95, 0.25],
        hadap: -0.4,
        kepala: [0.3, -0.1, 0],
      },
    ],
    [
      W.tempat,
      {
        kiri: [0.2, 0.3],
        kanan: [0.9, 0.7],
        hadap: -0.4,
        kepala: [0.03, -0.1, 0.05],
        mata: 0.9,
      },
    ],
    [
      W.pamit,
      { kiri: [0.1, 0.25], hadap: -0.4, kepala: [0.15, -0.1, 0.06], mata: 0.7 },
    ],
    [
      W.tebang,
      { kiri: [2.3, 0.7], kanan: [0.4, 0.5], hadap: -0.7, kepala: [0.1, 0, 0] },
    ],
    [
      W.tebang + 0.32,
      {
        kiri: [0.75, -0.2],
        kanan: [0.4, 0.5],
        hadap: -0.95,
        kepala: [0.25, 0, 0],
      },
    ],
    [
      W.tebang + 1,
      { kiri: [0.2, 0.3], hadap: -0.35, kepala: [0.12, -0.1, 0], mata: 0.8 },
    ],
  ];
  const gerakSiti: Gerak = [
    [
      0,
      {
        kiri: [0.95, 0],
        kanan: [0.95, 0],
        hadap: -0.4,
        kepala: [0, -0.1, 0.06],
      },
    ],
    [
      W.bimbang,
      {
        kiri: [0.95, 0],
        kanan: [0.95, 0],
        hadap: -0.4,
        kepala: [0.05, -0.1, 0.12],
        mata: 1.1,
      },
    ],
    [
      W.mau,
      {
        ...PINGGANG,
        kanan: [0.95, 0],
        hadap: -0.4,
        kepala: [0, -0.1, 0.08],
        mata: 0.85,
      },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.75, 8), ke: b(0, 1.6, 7), lama: 1 },
      { mulai: W.tega, dari: b(-0.15, 1.45, 5.3), ke: b(-0.18, 1.42, 4.9) },
      { mulai: W.sekali, dari: b(0, 1.6, 7), ke: b(0, 1.55, 6.6) },
      { mulai: W.kaki, dari: b(0, 1.5, 6.7), ke: b(0, 1.4, 6.4) },
      {
        mulai: W.tunas,
        dari: b(0.25, 0.8, 4.2, 2.6, 1.2),
        ke: b(0.36, 0.32, 2.5, 2.6, 0.85),
        lama: 1,
      },
      { mulai: W.anak + 0.05, dari: b(0, 1.45, 6.6), ke: b(0, 1.45, 6.4) },
      { mulai: W.tempat, dari: b(0, 1.55, 6.8), ke: b(0, 1.5, 6.5) },
      { mulai: W.pamit, dari: b(-0.15, 1.42, 5.2), ke: b(-0.18, 1.4, 4.6) },
      { mulai: W.tebang, dari: b(0, 1.6, 7.1), ke: b(0, 1.6, 7.1), lama: 1 },
      {
        mulai: W.tebang + 1.15,
        dari: b(0.15, 0.95, 5),
        ke: b(0.34, 0.55, 3.4),
        lama: 1,
      },
      { mulai: W.bulan, dari: b(0.1, 2.3, 6), ke: b(0, 1.6, 6.6), lama: 1.2 },
      { mulai: W.bangga, dari: b(-0.05, 1.45, 5.2), ke: b(-0.05, 1.45, 4.8) },
      { mulai: W.goreng, dari: b(0, 1.5, 6.5), ke: b(0, 1.45, 6.1) },
      { mulai: W.bimbang, dari: b(-0.35, 1.45, 4.3), ke: b(-0.38, 1.45, 4) },
      { mulai: W.mau, dari: b(0, 1.45, 6.1), ke: b(0, 1.6, 7.1), lama: 2 },
    ],
    Z_SAUNG_SAWAH,
    TOTAL_DETIK,
  );
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 210);
  const v = new THREE.Vector3();

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    const baru = d >= W.bulan;
    const sedih = d < W.anak || antara(W.pamit, W.bulan);
    asep.pose(d, gerakAsep, mulutPada("asep", d), sedih);
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));
    siti.pose(d, gerakSiti, mulutPada("siti", d));
    const lepas =
      halus((d - W.tempat) / 0.4) -
      halus((d - W.pamit) / 0.35) +
      halus((d - W.tebang + 0.15) / 0.3);
    if (!baru) {
      taruh(asep.g, -0.46 - lepas * 0.3, 0, 2.75);
      langkah(asep, d, lepas > 0.02 && lepas < 0.98 ? 0.5 : 0);
      taruh(ujang.g, 0.82, loncat(d, W.tebang + 0.3, 0.06, 0.25), 2.75);
      const tunasDekat =
        antara(W.tunas, W.anak + 0.05) || antara(W.tebang + 1.15, W.bulan);
      asep.g.visible = !tunasDekat;
      ujang.g.visible =
        !tunasDekat && !antara(W.tega, W.sekali) && !antara(W.pamit, W.tebang);
    } else {
      taruh(asep.g, -0.52 - halus((d - W.goreng) / 0.4) * 0.12, 0, 2.85);
      langkah(asep, d, 0);
      ujang.g.visible = false;
      asep.g.visible = true;
    }
    langkah(ujang, d, 0);
    const datang = halus((d - W.goreng + 0.1) / 0.5);
    siti.g.visible = d >= W.goreng - 0.1;
    siti.g.position.set(1.9 - datang * 1.15, 0, 3.05);
    langkah(siti, d, datang < 1 ? 0.6 : 0);

    // ---- pohon ----
    const rebah = Math.pow(jepit((d - W.tebang - 0.5) / 0.75), 2);
    const goyang = antara(W.tebang + 0.32, W.tebang + 0.5)
      ? Math.sin(d * 60) * 0.02
      : 0;
    tua.g.visible = !baru;
    tua.g.position.set(0, 0.03 + (rebah > 0 ? 0.22 : 0), 2.35);
    tua.g.rotation.set(-rebah * 1.5, 0, goyang + rebah * 0.25);
    tua.g.scale.y = 1.3;
    tua.tata(d);
    tunggul.visible = irisan.visible = antara(W.tebang + 0.5, W.bulan);
    muda.g.visible = true;
    const tumbuh = baru ? 1 : 0.24;
    muda.g.position.set(baru ? 0.2 : X_ANAK, 0.03, baru ? 2.35 : 3.05);
    muda.g.scale.setScalar(tumbuh * (baru ? 0.98 : 1));
    if (!baru) {
      const senang = halus((d - W.tebang - 1.3) / 0.6);
      muda.g.scale.multiplyScalar(1 + senang * 0.22);
      muda.g.rotation.z = Math.sin(d * 5) * 0.05 * senang;
    } else muda.g.rotation.z = 0;
    muda.tata(d);
    tandan.visible = baru;
    keranjang.visible = d < W.tebang && ujang.g.visible;
    keranjang.position.set(0.8, 0, 3.5);

    // ---- cahaya di tunas ----
    const terang = baru
      ? 0
      : 0.55 * halus((d - W.tunas) / 0.4) * (1 - halus((d - W.anak) / 0.3)) +
        halus((d - W.tebang - 1.15) / 0.5);
    sorot.material.opacity = terang * 0.24;
    binar.visible = terang > 0.02;
    binar.position.set(X_ANAK, 0.4, 2.75);
    binar.scale.setScalar(1.1 + Math.sin(d * 4) * 0.08);
    binar.material.opacity = terang * 0.5;

    // ---- golok menempel di tangan kiri Mang Ujang (sisi pohon) ----
    golok.visible = ujang.g.visible;
    telapak(ujang, false, v);
    golok.position.copy(v);
    const naik = d < W.tugas || antara(W.tebang, W.tebang + 0.3);
    const tebas = antara(W.tebang + 0.3, W.tebang + 1);
    golok.rotation.set(0, 0, naik ? 0.45 : tebas ? 1.45 : 2.75);

    // ---- piring, uap, hati, air mata ----
    piring.visible = siti.g.visible;
    telapak(siti, true, v);
    const kanan = v.clone();
    telapak(siti, false, v);
    kanan.lerp(v, d < W.mau ? 0.5 : 0);
    piring.position.set(kanan.x, kanan.y + 0.07, kanan.z + 0.12);
    uap.forEach((s, i) => {
      const f = (d * 0.6 + i / 5) % 1;
      s.visible = piring.visible;
      s.position.set(
        piring.position.x + Math.sin(f * 6 + i) * 0.05,
        piring.position.y + 0.12 + f * 0.4,
        piring.position.z,
      );
      s.material.opacity = Math.sin(Math.PI * f) * 0.4;
      s.scale.setScalar(0.15 + f * 0.18);
    });
    hati.forEach((m, i) => {
      const f = (d * 0.5 + i / 6) % 1;
      m.visible =
        antara(W.bangga + 0.3, W.goreng) ||
        antara(W.tebang + 1.4, W.bulan - 0.5);
      const x0 = baru ? 0.1 : X_ANAK;
      m.position.set(
        x0 + Math.sin(f * 6 + i * 2) * 0.16,
        (baru ? 1.5 : 0.5) + f * 0.75,
        3,
      );
      m.scale.setScalar(0.95 * Math.sin(Math.PI * f) + 0.001);
    });
    air.forEach((m, i) => {
      const f = (d * 1.3 + i * 0.17) % 1;
      m.visible =
        antara(W.mati, W.kaki) || antara(W.pamit + 0.3, W.tebang + 0.2);
      const s = i % 2 ? 1 : -1;
      asep.kepala.localToWorld(
        v.set(s * (0.17 + f * 0.1), -0.05 - f * 0.05, 0.33),
      );
      m.position.set(v.x, v.y + f * 0.12 - f * f * 0.75, v.z + 0.03);
      m.scale.set(1, 1.4, 1);
    });

    latar.airTex.offset.set(d * 0.004, d * 0.003);
    latar.pantulan.tata(d, 0.6);
    tataLangit(d, CAHAYA_ALAMI[0], false);
    tataCahaya(CAHAYA_ALAMI[0]);
    latar.angin.waktu.value = d;
    tataKamera(d, kamera, antara(W.tebang + 1.15, W.tebang + 1.35) ? 0.02 : 0);
  };
  return { scene, tata, kabut, lensa };
};
