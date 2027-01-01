import * as THREE from "three";
import { CAHAYA_ALAMI } from "./alami";
import { buatCahaya, buatLangit, halus, jepit, kanvas, muncul } from "./alat";
import {
  bidik as b,
  buatKamera,
  langkah,
  loncat,
  taruh,
  Z,
} from "./alat-adegan";
import { type Gerak, pemain, telapak } from "./babak";
import { buatKit } from "./kit";
import {
  buatLatarSawah,
  buatPematangLebar,
  LUMPUR,
  type Rumpun,
  Z_SAUNG_SAWAH,
} from "./latar-sawah";
import { buatBebek, buatZzz } from "./perlengkapan";
import type { Pose } from "./tokoh";
import { EP14 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP14;
export const WAKTU_BEBEK = {
  hadir: T("e14a1") - 0.1,
  bebek: T("e14k2") - 0.1,
  wek: T("e14wek") - 0.05,
  protes: T("e14a2") - 0.1,
  baru: T("e14k3") - 0.1,
  keong: T("e14u1") - 0.1,
  makan: Frasa("e14u1", 1),
  pupuk: T("e14u2") - 0.05,
  bisa: Frasa("e14u2", 1),
  mana: T("e14a3") - 0.2,
  kerja: T("e14kerja") - 0.05,
  upacara: T("e14p1") + 0.45,
  medali: T("e14medali") - 0.1,
  bos: T("e14k5") - 0.1,
  wek2: T("e14wek2") - 0.05,
  siap: T("e14a4") - 0.1,
  akhir: Selesai("e14a4"),
};
const W = WAKTU_BEBEK;

export const buatBebekPegawai = () => {
  const kit = buatKit();
  const { scene, M, MT, mesh } = kit;
  const { tataLangit } = buatLangit(scene, true);
  const latar = buatLatarSawah(kit);
  buatPematangLebar(kit, latar);
  latar.tataJauh(0);
  latar.airM.opacity = 0.55;
  // Padi muda berjajar, dengan lorong untuk bebek di depan
  latar.ladang(
    Array.from({ length: 46 * 7 }, (_, i): Rumpun => {
      const baris = Math.floor(i / 46);
      return {
        x: -10.4 + (i % 46) * 0.46 + ((i * 7) % 5) * 0.03,
        z: (baris ? -0.35 : 1.32) - Math.max(0, baris - 1) * 0.55,
        model: 0,
        skala: (baris ? 1 : 0.62) + ((i * 13) % 7) * 0.03,
        putar: i * 1.7,
        warna: 0x62b23c,
      };
    }),
  );

  // ---- bebek ----
  const bebek = Array.from({ length: 14 }, (_, i) =>
    buatBebek(kit, [0xfffaf0, 0xf3e3c4, 0xfffaf0, 0xd8b98a][i % 4], i),
  );
  const keong = Array.from({ length: 16 }, (_, i) => {
    const g = new THREE.Group();
    const c = mesh(
      new THREE.SphereGeometry(0.06, 16, 12),
      M(0x8a5a34),
      0,
      0.05,
      0,
      g,
    );
    c.scale.set(1, 0.9, 0.8);
    mesh(
      new THREE.TorusGeometry(0.03, 0.012, 8, 18),
      M(0xd9a869),
      0,
      0.055,
      0.045,
      g,
    );
    mesh(
      new THREE.SphereGeometry(0.03, 12, 8),
      M(0xe0c49a),
      0.06,
      0.015,
      0,
      g,
    ).scale.set(1.6, 0.6, 0.8);
    g.scale.setScalar(1.35);
    scene.add(g);
    g.userData.i = i;
    return g;
  });
  const gulma = Array.from({ length: 12 }, (_, i) => {
    const g = kit.blendMesh("rumput", null);
    g.scale.setScalar(0.62);
    g.rotation.y = i * 2.4;
    scene.add(g);
    return g;
  });

  // ---- panggung upacara, medali, papan absen ----
  const podium = new THREE.Group();
  mesh(
    new THREE.BoxGeometry(0.62, 0.5, 0.5),
    MT(0xc08a4e, "plank"),
    0,
    0.25,
    0,
    podium,
  );
  mesh(
    new THREE.BoxGeometry(0.68, 0.06, 0.56),
    M(0xe5483b),
    0,
    0.52,
    0,
    podium,
  );
  const satu = mesh(
    new THREE.PlaneGeometry(0.34, 0.34),
    new THREE.MeshBasicMaterial({
      transparent: true,
      map: kanvas(128, 128, (c) => {
        c.font = '800 128px "Baloo 2"';
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillStyle = "#fff6df";
        c.fillText("1", 64, 72);
      }),
    }),
    0,
    0.26,
    0.256,
    podium,
  );
  satu.castShadow = false;
  scene.add(podium);
  const medali = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.022, 30).rotateX(Math.PI / 2),
    M(0xf2c230),
    0,
    -0.17,
    0.01,
    medali,
  );
  mesh(
    new THREE.TorusGeometry(0.05, 0.008, 8, 24),
    M(0xffe99a),
    0,
    -0.17,
    0.022,
    medali,
  );
  [-1, 1].forEach((s) => {
    const p = mesh(
      new THREE.BoxGeometry(0.03, 0.19, 0.01),
      M(0xd9342b),
      s * 0.045,
      -0.06,
      0,
      medali,
    );
    p.rotation.z = s * 0.5;
  });
  scene.add(medali);
  const absen = new THREE.Group();
  mesh(new THREE.BoxGeometry(0.3, 0.4, 0.02), M(0x9a6236), 0, 0, 0, absen);
  mesh(
    new THREE.BoxGeometry(0.26, 0.34, 0.012),
    M(0xfffaf0),
    0,
    -0.01,
    0.012,
    absen,
  );
  mesh(
    new THREE.BoxGeometry(0.1, 0.04, 0.03),
    M(0xb9bfc6),
    0,
    0.19,
    0.012,
    absen,
  );
  scene.add(absen);
  const tikar = mesh(
    new THREE.BoxGeometry(2, 0.03, 0.8),
    MT(0xd9b86a, "plank"),
    0,
    0.02,
    2.6,
  );
  const zzz = buatZzz(kit);

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const ujang = pemain(kit, "ujang", 3.7);
  const kades = pemain(kit, "kades", 0.6);
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const hormat: Pose = { kiri: [2.35, 0.12], kanan: [0, 0.1] };
  const catat: Pose = { kiri: [1.25, -0.1], kanan: [1.1, -0.15] };
  const gerakAsep: Gerak = [
    [0, { hadap: -0.25, kepala: [0, -0.1, 0] }],
    [W.hadir, { kanan: [2.9, 0.25], hadap: -0.25, mata: 1.2 }],
    [W.bebek, { hadap: -0.15, kepala: [0, -0.1, 0], mata: 1.15 }],
    [
      W.protes,
      {
        kiri: [0.7, 1.1],
        kanan: [0.7, 1.1],
        hadap: -0.4,
        kepala: [0, -0.1, 0.08],
        mata: 1.3,
      },
    ],
    [W.baru, { ...PINGGANG, hadap: -0.4, kepala: [0, -0.1, 0.1], mata: 0.95 }],
    [W.keong, { ...PINGGANG, hadap: 0.35, kepala: [0, 0.1, 0], mata: 1 }],
    [W.pupuk, { hadap: 0.35, kepala: [0.05, 0.1, 0], mata: 1.2 }],
    [
      W.mana,
      {
        kanan: [1.9, -0.35],
        hadap: 0.25,
        kepala: [0.12, 0.05, 0.14],
        mata: 1.15,
      },
    ],
    [W.kerja, { pejam: true, kiri: [0.3, 0.3], kanan: [0.5, 0.2] }],
    [W.upacara, { hadap: 0.35, kiri: [1.1, -0.1], kanan: [1.1, -0.1] }],
    [
      W.medali,
      { hadap: 0.45, kepala: [0.35, 0, 0], mata: 0.6, kiri: [0, 0.12] },
    ],
    [
      W.medali + 0.95,
      { hadap: 0.6, kepala: [0, 0.35, 0], mata: 1.6, kiri: [0.3, 0.6] },
    ],
    [W.bos, { hadap: 0.45, kepala: [0, 0.2, 0], mata: 1.35 }],
    [W.siap, { ...hormat, hadap: 0.7, kepala: [0.06, 0.1, 0], mata: 0.95 }],
  ];
  const gerakKades: Gerak = [
    [0, { ...catat, hadap: 0.4, kepala: [0.12, 0.1, 0] }],
    [W.bebek, { ...catat, hadap: 0.45, kepala: [0.1, 0.15, 0], mata: 1.05 }],
    [W.protes, { ...catat, hadap: 0.4, kepala: [0, 0.1, 0], mata: 0.9 }],
    [
      W.baru,
      {
        kiri: [1.25, -0.1],
        kanan: [0.8, 1.2],
        hadap: 0.3,
        kepala: [-0.05, 0.1, 0.06],
      },
    ],
    [
      W.upacara,
      {
        kiri: [1.35, 0.1],
        kanan: [1.35, 0.1],
        hadap: 0,
        kepala: [-0.05, 0, 0],
      },
    ],
    [
      W.medali,
      { kiri: [1.35, 0.1], kanan: [1.35, 0.1], hadap: -0.35, mata: 1 },
    ],
    [
      W.medali + 0.5,
      {
        kiri: [1.2, 0.4],
        kanan: [1.2, 0.4],
        hadap: 0.6,
        kepala: [0.12, 0.1, 0],
      },
    ],
    [W.bos, { ...PINGGANG, kiri: [0.9, 0.9], hadap: -0.3, mata: 0.95 }],
    [W.siap, { ...PINGGANG, hadap: 0, kepala: [0.05, 0, 0.06] }],
  ];
  const gerakUjang: Gerak = [
    [0, { hadap: -0.35 }],
    [
      W.keong,
      {
        kiri: [1.1, 0.7],
        kanan: [0.1, 0.9],
        hadap: -0.3,
        kepala: [0, -0.1, 0.06],
      },
    ],
    [
      W.makan,
      {
        kiri: [0.1, 0.9],
        kanan: [0.8, 1.1],
        hadap: -0.15,
        kepala: [0.05, 0, 0],
        mata: 1.05,
      },
    ],
    [
      W.bisa,
      {
        ...PINGGANG,
        kiri: [1.4, 0.3],
        hadap: -0.4,
        kepala: [0, -0.1, -0.1],
        mata: 1.15,
      },
    ],
    [
      W.mana,
      { ...PINGGANG, hadap: -0.35, kepala: [0.05, -0.1, 0], mata: 0.65 },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.5, 7.4), ke: b(0, 1.3, 6), lama: 1 },
      {
        mulai: W.wek - 0.15,
        dari: b(0, 0.55, 4.6, 2.6, 1.1),
        ke: b(0, 0.5, 4, 2.6, 0.95),
        lama: 0.5,
      },
      { mulai: W.protes, dari: b(0, 1.35, 6.1), ke: b(0, 1.32, 5.7) },
      { mulai: W.keong, dari: b(0, 1.35, 6.2), ke: b(0, 1.3, 5.7) },
      { mulai: W.mana, dari: b(-0.3, 1.4, 4.7), ke: b(-0.35, 1.4, 4.2) },
      {
        mulai: W.kerja,
        dari: b(-0.12, 0.95, 5.6, 2.2, 1.9),
        ke: b(0.12, 0.85, 5.1, 2.2, 1.8),
      },
      {
        mulai: W.upacara,
        dari: b(0, 1.5, 6.9),
        ke: b(0, 1.35, 6.1),
        lama: 1.6,
      },
      {
        mulai: W.medali + 0.45,
        dari: b(0, 1.3, 6),
        ke: b(0.06, 1.25, 5.6),
        lama: 0.9,
      },
      { mulai: W.bos, dari: b(0, 1.35, 6), ke: b(0, 1.33, 5.7) },
      {
        mulai: W.wek2,
        dari: b(0.6, 0.95, 3.2),
        ke: b(0.62, 0.95, 2.8),
        lama: 0.6,
      },
      { mulai: W.siap, dari: b(0, 1.32, 5.7), ke: b(0, 1.36, 6.4), lama: 2.4 },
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
    [asep.g, ujang.g, kades.g, podium, medali, absen, tikar].forEach(
      (x) => (x.visible = false),
    );
    asep.pose(d, gerakAsep, mulutPada("asep", d));
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));
    kades.pose(d, gerakKades, mulutPada("kades", d));
    [asep, ujang, kades].forEach((t) => {
      t.g.rotation.x = t.g.rotation.z = 0;
      langkah(t, d, 0);
    });
    const dekat = antara(W.wek - 0.15, W.protes);
    const kerja = antara(W.kerja, W.upacara);
    const upacara = d >= W.upacara;
    zzz(d, kerja, -0.55, 0.75, 2.75, 1);

    if (d < W.wek - 0.15 || antara(W.protes, W.keong)) {
      taruh(kades.g, -0.72, 0, 3.1);
      taruh(asep.g, 0.42, loncat(d, W.hadir, 0.1, 0.3), 2.85);
      telapak(kades, false, v);
      taruh(absen, v.x + 0.12, v.y - 0.1, v.z + 0.06);
      absen.rotation.set(0.7, Math.PI + 0.3, 0);
    } else if (antara(W.keong, W.kerja)) {
      taruh(asep.g, -0.7, 0, Z);
      taruh(ujang.g, 0.52, 0, Z);
      ujang.g.visible = d < W.mana;
    } else if (kerja) {
      tikar.visible = true;
      taruh(asep.g, 0.7, 0.24, 2.6);
      asep.g.rotation.set(0, 0, Math.PI / 2);
      asep.kepala.rotation.z = 0.12;
    } else if (upacara) {
      const maju =
        halus((d - W.medali) / 0.45) - halus((d - W.medali - 1) / 0.4) * 0.5;
      taruh(kades.g, 0.05, 0, 2.55);
      taruh(asep.g, -0.95 + maju * 0.28, 0, 3.05);
      langkah(asep, d, antara(W.medali, W.medali + 0.45) ? 0.7 : 0);
      kades.g.visible = !antara(W.wek2, W.siap);
      taruh(podium, 0.86, 0, 2.95);
      medali.visible = true;
    }

    // ---- bebek ----
    bebek.forEach((k, i) => {
      const { g, tata: atur } = k;
      g.visible = true;
      g.scale.setScalar(1.12);
      if (dekat) {
        // Barisan rapi menghadap kamera
        const kol = i % 5;
        const brs = Math.floor(i / 5);
        g.position.set(
          (kol - (brs === 2 ? 1.5 : 2)) * 0.44,
          loncat(d, W.wek + 0.05 + brs * 0.03, 0.1, 0.25),
          3 - brs * 0.52,
        );
        g.rotation.y = 0;
        const s =
          antara(W.wek + 0.02, W.wek + 0.3) ||
          antara(W.wek + 0.4, W.wek + 0.68);
        atur(d, 0, 0, s ? 1 : 0);
      } else if (d < W.keong) {
        // Berbaris di samping dan di belakang Asep
        const depan = i < 3;
        g.position.set(
          depan ? 1.02 + i * 0.4 : -1.9 + (i - 3) * 0.4,
          depan ? 0 : 0.02,
          depan ? 3 : 2.02,
        );
        g.rotation.y = depan ? -0.55 : 0;
        atur(d, 0, 0, 0);
      } else if (upacara) {
        if (i === 0) {
          g.position.set(0.86, 0.55, 2.95);
          g.rotation.y = d >= W.siap - 0.1 ? -0.7 : -0.25;
          g.scale.setScalar(1.35);
          atur(d, 0, 0, antara(W.wek2 + 0.05, W.wek2 + 0.32) ? 1 : 0);
        } else {
          g.position.set(-2.3 + (i - 1) * 0.38, 0, 1.95 - (i % 2) * 0.12);
          g.rotation.y = 0.1;
          const sorak = antara(W.medali + 1, W.bos);
          g.position.y = sorak ? Math.abs(Math.sin(d * 11 + i)) * 0.12 : 0;
          atur(d, 0, 0, sorak && Math.sin(d * 14 + i) > 0 ? 1 : 0);
        }
      } else {
        // Bekerja di lorong padi sambil makan
        const arah = i % 2 ? 1 : -1;
        const laju = 0.32 + (i % 3) * 0.05;
        const lebar = 6.4;
        const x =
          ((((i * 0.91 + arah * (d - W.keong) * laju) % lebar) + lebar) %
            lebar) -
          lebar / 2;
        const f = (d * 0.55 + i * 0.29) % 1;
        const makan = halus(f / 0.15) - halus((f - 0.62) / 0.15);
        g.position.set(x, LUMPUR + 0.03, 0.18 + ((i * 0.37) % 1) * 0.85);
        g.rotation.y = arah * 1.35 - (makan > 0.5 ? arah * 0.5 : 0);
        atur(d, 1 - makan * 0.8, makan, 0);
      }
    });
    const habis = jepit((d - W.keong) / (W.upacara - W.keong));
    keong.forEach((g, i) => {
      g.visible = antara(W.keong, W.upacara) && i / keong.length > habis * 1.05;
      g.position.set(
        -1.7 + ((i * 0.618) % 1) * 3.4,
        LUMPUR + 0.04,
        0.3 + ((i * 0.7548) % 1) * 0.95,
      );
      g.rotation.y = i * 1.9;
    });
    gulma.forEach((g, i) => {
      g.visible = antara(W.keong, W.upacara) && i / gulma.length > habis * 1.05;
      g.position.set(
        -1.8 + ((i * 0.7548) % 1) * 3.6,
        LUMPUR,
        0.25 + ((i * 0.5698) % 1) * 0.9,
      );
    });

    // ---- medali: dari tangan Pak Kades ke leher bebek ----
    if (upacara) {
      telapak(kades, false, v);
      const kiri = v.clone();
      telapak(kades, true, v);
      kiri.lerp(v, 0.5);
      const k = halus((d - W.medali - 0.55) / 0.45);
      const tujuan = new THREE.Vector3(0.86, 0.55 + 0.63, 2.95 + 0.33);
      medali.position.lerpVectors(kiri, tujuan, k);
      medali.position.y += Math.sin(Math.PI * k) * 0.25;
      medali.scale.setScalar(1.25 + muncul(d, W.medali + 1, 0.3) * 0.15);
      medali.rotation.y = -0.25 * k;
    }

    latar.airTex.offset.set(d * 0.004, d * 0.003);
    latar.pantulan.tata(d, 0.6);
    tataLangit(d, CAHAYA_ALAMI[0], false);
    tataCahaya(CAHAYA_ALAMI[0]);
    latar.angin.waktu.value = d;
    tataKamera(d, kamera, antara(W.wek, W.wek + 0.6) ? 0.012 : 0);
  };
  return { scene, tata, kabut, lensa };
};
