import * as THREE from "three";
import { CAHAYA_ALAMI, poles } from "./alami";
import { buatCahaya, buatLangit, halus, jepit, muncul } from "./alat";
import {
  bidik as b,
  buatCipratan,
  buatKamera,
  buatPapan,
  langkah,
  loncat,
  taruh,
  tulis,
  Z,
} from "./alat-adegan";
import { type Gerak, pemain, telapak } from "./babak";
import { buatKerbau } from "./kerbau";
import { buatKit } from "./kit";
import {
  buatLatarSawah,
  buatPematangLebar,
  type Rumpun,
  Z_SAUNG_SAWAH,
} from "./latar-sawah";
import type { Pose } from "./tokoh";
import { EP13 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP13;

export const WAKTU_KERBAU = {
  bangga: T("e13a1") - 0.1,
  lirik: T("e13lirik") - 0.05,
  toleh: T("e13lirik") + 0.45,
  lari: T("e13a2") - 0.15,
  jelas: T("e13u1") - 0.2,
  lumpur: Frasa("e13u1", 2),
  tameng: T("e13u2") - 0.05,
  lompat: T("e13byur") - 0.1,
  byur: T("e13byur") + 0.5,
  enak: T("e13a3") - 0.15,
  spa: T("e13p1") + 0.45,
  bayar: T("e13s2") - 0.35,
};
const W = WAKTU_KERBAU;
const MUDA = 0.5;

export const buatMandiKerbau = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { putih, pendar, tataLangit } = buatLangit(scene, true);
  const latar = buatLatarSawah(kit);
  latar.orang.visible = false;
  latar.pantulan.mesh.visible = false;
  latar.airM.map = latar.lumpurTex;
  latar.airM.needsUpdate = true;
  latar.air.position.y = -0.05;
  buatPematangLebar(kit);
  // Padi hanya di belakang kubangan
  latar.ladang(
    Array.from(
      { length: 46 * 7 },
      (_, i): Rumpun => ({
        x: -10.4 + (i % 46) * 0.46 + ((i * 7) % 5) * 0.03,
        z: -1.7 - Math.floor(i / 46) * 0.47,
        model: 0,
        skala: 1 + ((i * 13) % 7) * 0.03,
        putar: i * 1.7,
        warna: 0x62b23c,
      }),
    ),
  );
  latar.tataJauh(1);

  // ---- kerbau: bersih berpita, lalu berlumpur ----
  const { kerbau, kaki } = buatKerbau(kit, putih, false);
  const kepala = kerbau.userData.kepala as THREE.Group;
  const pita = new THREE.Group();
  [-1, 1].forEach((s) => {
    const k = mesh(
      new THREE.ConeGeometry(0.1, 0.2, 18),
      M(0xe5483b),
      0,
      0,
      s * 0.1,
      pita,
    );
    k.rotation.x = -s * (Math.PI / 2);
  });
  mesh(new THREE.SphereGeometry(0.045, 14, 10), M(0xf2c230), 0.02, 0, 0, pita);
  pita.position.set(0.18, -0.3, 0);
  kepala.add(pita);
  const senyum = mesh(
    new THREE.TorusGeometry(0.075, 0.013, 8, 22, Math.PI),
    M(0x3f3a47),
    0.435,
    -0.13,
    0,
    kepala,
  );
  senyum.rotation.set(0, Math.PI / 2, Math.PI);
  poles(kerbau);

  /** Dua setel bahan: bersih dan berlumpur. */
  const kotori = (g: THREE.Object3D, kecuali: THREE.Object3D[] = []) => {
    const isi: [THREE.Mesh, THREE.Material, THREE.Material][] = [];
    const lumpur = new THREE.Color(0x6e4727);
    const cache = new Map<THREE.Material, THREE.Material>();
    g.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || Array.isArray(o.material)) return;
      if (o.userData.garis || o.userData.bersih || kecuali.includes(o)) return;
      const asal = o.material as THREE.MeshStandardMaterial;
      if (!asal.color || asal instanceof THREE.MeshBasicMaterial) return;
      if (asal.color.r + asal.color.g + asal.color.b > 2.7) return;
      let kotor = cache.get(asal);
      if (!kotor) {
        const k = asal.clone();
        k.onBeforeCompile = asal.onBeforeCompile;
        k.customProgramCacheKey = asal.customProgramCacheKey;
        k.color.lerp(lumpur, 0.72);
        cache.set(asal, k);
        kotor = k;
      }
      isi.push([o, asal, kotor]);
    });
    return (ya: boolean) =>
      isi.forEach(([o, bersih, kotor]) => (o.material = ya ? kotor : bersih));
  };

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const siti = pemain(kit, "siti", 2.3);
  const ujang = pemain(kit, "ujang", 3.7);
  const kades = pemain(kit, "kades", 0.6);
  const lumpurKerbau = kotori(kerbau, pita.children);
  const lumpurAsep = kotori(asep.g, asep.mata);
  const timun = [kades, asep].map((t) => {
    const g = new THREE.Group();
    [-1, 1].forEach((s) => {
      const a = mesh(
        new THREE.CylinderGeometry(0.095, 0.095, 0.025, 26),
        M(0x3f8f3a),
        s * 0.125,
        0.01,
        0.335,
        g,
      );
      a.rotation.set(Math.PI / 2, 0, -s * 0.3);
      const c = mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.03, 26),
        M(0xcfe89a),
        s * 0.127,
        0.01,
        0.339,
        g,
      );
      c.rotation.copy(a.rotation);
      for (let i = 0; i < 6; i++) {
        const r = (i / 6) * Math.PI * 2;
        mesh(
          new THREE.SphereGeometry(0.009, 8, 6),
          M(0xf6f4c8),
          s * 0.133 + Math.cos(r) * 0.042,
          0.01 + Math.sin(r) * 0.042,
          0.354,
          g,
        );
      }
    });
    t.kepala.add(g);
    return g;
  });

  // ---- sikat, ember, tali, dan papan spa ----
  const sikat = new THREE.Group();
  mesh(new THREE.BoxGeometry(0.1, 0.07, 0.3), M(0xc08a4e), 0, 0, 0, sikat);
  mesh(new THREE.BoxGeometry(0.09, 0.07, 0.26), M(0xfff6df), 0, 0.07, 0, sikat);
  scene.add(sikat);
  const ember = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.2, 0.15, 0.3, 24),
    M(0x3f8fd8),
    0,
    0.15,
    0,
    ember,
  );
  mesh(
    new THREE.CylinderGeometry(0.185, 0.185, 0.02, 24),
    M(0xe4f8ff),
    0,
    0.295,
    0,
    ember,
  );
  for (let i = 0; i < 9; i++)
    mesh(
      new THREE.SphereGeometry(0.05 + (i % 3) * 0.018, 12, 10),
      putih,
      Math.cos(i * 2.4) * 0.12,
      0.32,
      Math.sin(i * 2.4) * 0.12,
      ember,
    );
  scene.add(ember);
  const tali = new THREE.Mesh(new THREE.BufferGeometry(), M(0xe6c78c));
  scene.add(tali);
  const papan = buatPapan(kit, (c) => {
    c.fillStyle = "#8a4b9c";
    c.fillRect(0, 0, 1024, 270);
    tulis(c, "SPA KERBAU", 152, 150, "#fff");
    tulis(c, "LUMPUR ASLI", 390, 118, "#2a1408");
    tulis(c, "BUKA TIAP HARI", 560, 104, "#8a4b9c");
  });

  const kilau = Array.from({ length: 7 }, (_, i) => {
    const g = new THREE.Group();
    [0, Math.PI / 2].forEach((r) => {
      const m = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.07, 0),
        new THREE.MeshBasicMaterial({ color: 0xffffff }),
      );
      m.scale.set(0.22, 1.5, 0.22);
      m.rotation.z = r;
      g.add(m);
    });
    g.add(pendar(0xffffff, 0.35));
    g.userData.i = i;
    scene.add(g);
    return g;
  });
  const lalat = Array.from({ length: 7 }, () => {
    const m = mesh(
      new THREE.SphereGeometry(0.022, 10, 8),
      M(0x18140f),
      0,
      0,
      0,
    );
    return m;
  });
  const lumpurM = new THREE.MeshBasicMaterial({ color: 0x7a4f2b });
  const cipratan = buatCipratan(
    scene,
    lumpurM,
    [
      [W.lari + 0.1, -0.2, 2.6, 0.4],
      [W.byur, 0.2, 0.9, 1.35],
      [W.byur + 0.22, -0.4, 1.1, 1.2],
    ],
    1.7,
  );

  // ---- naskah gerak ----
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const seret: Pose = {
    kiri: [2.9, 0.15],
    kanan: [2.9, 0.15],
    hadap: 1.2,
    kepala: [-0.5, 0, 0],
    mata: 1.5,
  };
  const santai: Pose = {
    kiri: [0.4, 1.35],
    kanan: [0.4, 1.35],
    kepala: [-0.18, 0, 0.05],
  };
  const gerakAsep: Gerak = [
    [0, { hadap: 0.35, kanan: [1.5, 0.5], kepala: [0, 0.15, 0.08] }],
    [
      W.bangga,
      {
        hadap: 0.25,
        kanan: [0.5, 2.4],
        kiri: [0.1, 0.9],
        kepala: [-0.1, 0.1, 0.1],
      },
    ],
    [W.toleh, { ...PINGGANG, hadap: 0.6, kepala: [0, 0.3, 0], mata: 1.35 }],
    [W.lari, seret],
    [W.byur, { kiri: [0.3, 2.3], kanan: [0.3, 2.3], mata: 1.5 }],
    [W.enak, { ...santai, mata: 0.75, kepala: [-0.08, 0.1, 0.14] }],
    [W.spa, santai],
    [W.bayar, { ...santai, kepala: [-0.05, 0.35, 0] }],
  ];
  const gerakSiti: Gerak = [
    [
      0,
      {
        hadap: -0.4,
        kiri: [1.3, 0.6],
        kanan: [0.3, 1.6],
        kepala: [0, -0.1, 0],
        mata: 1.45,
      },
    ],
    [
      Frasa("e13s1", 2),
      {
        ...PINGGANG,
        kiri: [1.5, 0.2],
        hadap: -0.4,
        kepala: [0.08, -0.05, 0],
        mata: 1.1,
      },
    ],
    [W.bangga, { ...PINGGANG, hadap: -0.4, kepala: [0.05, -0.1, 0.1] }],
    [
      W.bayar,
      {
        hadap: -0.25,
        kiri: [1.45, 0.35],
        kanan: [0.1, 0.9],
        kepala: [0.05, -0.1, 0],
        mata: 1.05,
      },
    ],
    [
      Frasa("e13s2", 1),
      {
        hadap: -0.15,
        kiri: [0.6, 2.3],
        kanan: [0.1, 0.9],
        kepala: [0, -0.05, 0.1],
      },
    ],
  ];
  const gerakUjang: Gerak = [
    [0, { hadap: 0.25, kanan: [0.9, 0.9], kepala: [0, 0.1, 0.06], mata: 1.05 }],
    [
      Frasa("e13u1", 1),
      {
        hadap: 0.15,
        kiri: [2.1, -0.2],
        kanan: [0.1, 0.9],
        kepala: [0.05, 0, -0.08],
      },
    ],
    [W.lumpur, { hadap: 0.2, kanan: [0.8, 1.2], kepala: [0, 0.1, 0.1] }],
    [
      W.tameng,
      {
        hadap: 0.05,
        kiri: [1.5, -0.3],
        kanan: [1.5, -0.3],
        kepala: [0.05, 0, 0],
        mata: 1.15,
      },
    ],
  ];
  const gerakKades: Gerak = [[0, { ...santai, kepala: [-0.2, 0, -0.05] }]];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.6, 8), ke: b(0, 1.4, 5.9), lama: 1.1 },
      { mulai: W.bangga, dari: b(0, 1.4, 5.9), ke: b(0, 1.38, 5.6) },
      { mulai: W.lirik, dari: b(-0.12, 1.35, 5), ke: b(-0.12, 1.35, 3.9) },
      {
        mulai: W.lari,
        dari: b(-1.5, 1.5, 10.2),
        ke: b(2.73, 1.5, 10.2),
        lama: 1.8,
      },
      { mulai: W.jelas, dari: b(-0.05, 1.42, 5.6), ke: b(-0.05, 1.38, 5) },
      { mulai: W.lompat, dari: b(0, 1.2, 6.2, 2), ke: b(0, 1.1, 6, 2) },
      {
        mulai: W.enak,
        dari: b(-0.05, 0.95, 5.2, 1.2),
        ke: b(-0.05, 0.9, 4.4, 1.2),
      },
      {
        mulai: W.spa,
        dari: b(0, 1.05, 6.4, 1.4),
        ke: b(0, 1, 5.7, 1.4),
        lama: 2,
      },
      {
        mulai: W.bayar,
        dari: b(0.05, 1.1, 6.3, 1.8),
        ke: b(0, 1.15, 7.3, 1.8),
        lama: 0.6,
      },
    ],
    Z_SAUNG_SAWAH,
    TOTAL_DETIK,
  );
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 210);
  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    [asep, siti, ujang, kades].forEach((t) => {
      t.g.visible = false;
      t.g.rotation.set(0, 0, 0);
    });
    [sikat, ember, tali, papan].forEach((o) => (o.visible = false));
    asep.pose(d, gerakAsep, mulutPada("asep", d));
    siti.pose(d, gerakSiti, mulutPada("siti", d), d < W.lirik);
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));
    kades.pose(d, gerakKades, mulutPada("kades", d));
    langkah(asep, d, 0);

    // ---- kerbau ----
    kerbau.visible = true;
    kerbau.scale.setScalar(1.12);
    kerbau.rotation.set(0, -Math.PI / 2, 0);
    kepala.rotation.set(0, 0, Math.sin(d * 2) * 0.04);
    kaki.forEach((k) => (k.rotation.z = 0));
    const kotor = d >= W.byur;
    lumpurKerbau(kotor);
    lumpurAsep(antara(W.byur, W.spa));
    pita.visible = !kotor;
    senyum.visible = kotor;
    const lari = (d: number) =>
      kaki.forEach((k, i) => {
        k.rotation.z = Math.sin(d * 21 + (i > 1 ? 1.2 : 4.2) + (i % 2) * 0.5);
      });
    const berlari = antara(W.lari, W.jelas) || antara(W.jelas, W.lompat);

    if (d < W.lari) {
      taruh(asep.g, -0.78, 0, Z);
      taruh(siti.g, 0.78, 0, Z);
      siti.g.visible = d < W.lirik;
      taruh(kerbau, 0.02, 0, 1.75);
      if (d >= W.toleh) {
        // Menoleh pelan ke Asep
        const k = halus((d - W.toleh) / 0.45);
        kepala.rotation.set(0, -0.62 * k, 0.06 * k);
      }
      telapak(asep, true, v1);
      taruh(sikat, v1.x, v1.y + 0.03, v1.z + 0.08);
      sikat.rotation.set(0.5, 0.3, d < W.bangga ? Math.sin(d * 14) * 0.3 : 0);
      sikat.visible = d < W.toleh;
      taruh(ember, -0.2, 0, 3.35);
      ember.visible = d < W.lirik;
    } else if (berlari) {
      // Lewat kiri-kanan sambil menyeret Asep, lalu lewat lagi di belakang Mang Ujang
      const kedua = d >= W.jelas;
      const u = d - (kedua ? W.jelas + 0.7 : W.lari);
      const arah = kedua ? -1 : 1;
      const x = kedua ? 3.6 - u * 2.3 : -0.6 + u * 2.35;
      const z = kedua ? 0.2 : 2.7;
      taruh(
        kerbau,
        x,
        Math.abs(Math.sin(d * 10.5)) * 0.14 - (kedua ? 0.08 : 0),
        z,
      );
      kerbau.rotation.set(
        0,
        kedua ? Math.PI : 0,
        Math.sin(d * 21) * 0.05 * arah,
      );
      kepala.rotation.set(0, kedua ? 0.5 : -0.5, 0.1);
      lari(d);
      taruh(
        asep.g,
        x - arah * 2.35,
        0.42 + Math.abs(Math.sin(d * 9)) * 0.16,
        z + 0.1,
      );
      asep.g.rotation.set(0, arah * 0.35, -arah * 1.12);
      langkah(asep, d * 1.6, 1.3);
      kepala.getWorldPosition(v1);
      telapak(asep, true, v2);
      const tengah = v1.clone().lerp(v2, 0.5);
      tengah.y += 0.06 + Math.sin(d * 30) * 0.04;
      tali.geometry.dispose();
      tali.geometry = new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([v1.clone(), tengah, v2.clone()]),
        16,
        0.018,
        8,
      );
      tali.visible = true;
      if (kedua) taruh(ujang.g, -0.42, 0, Z);
    } else if (d < W.spa) {
      const u = jepit((d - W.lompat) / (W.byur - W.lompat));
      const masuk = d - W.byur;
      const apung = Math.sin(d * 2.2) * 0.02;
      if (masuk < 0) {
        taruh(
          kerbau,
          2.6 - u * 2.1,
          Math.sin(Math.PI * u) * 1.05 - 0.1 * u,
          0.7,
        );
        kerbau.rotation.set(0, Math.PI, -0.35 + u * 0.75);
        lari(d);
        taruh(
          asep.g,
          3.8 - u * 4.4,
          Math.sin(Math.PI * jepit(u * 0.95)) * 1.3 + 0.2,
          1.3,
        );
        asep.g.rotation.set(0, -0.3, 0.9);
      } else {
        const tenggelam = -0.62 - 0.25 * Math.exp(-masuk * 4);
        taruh(kerbau, 0.62, tenggelam + apung, 0.35);
        kerbau.rotation.set(0, -Math.PI / 2 - 0.32, 0);
        kepala.rotation.set(0, -0.1, 0.1 + Math.sin(d * 2) * 0.05);
        taruh(
          asep.g,
          -0.52,
          -0.68 - 0.4 * Math.exp(-masuk * 3.5) + apung,
          1.05,
        );
      }
    } else {
      const apung = Math.sin(d * 1.8) * 0.02;
      taruh(kerbau, d >= W.bayar ? -0.42 : 0, -0.55 + apung, -0.05);
      kepala.rotation.set(0, Math.sin(d * 0.9) * 0.15, 0.08);
      taruh(asep.g, d >= W.bayar ? -0.9 : -0.78, -0.66 - apung, 0.95);
      taruh(kades.g, d >= W.bayar ? 0.08 : 0.78, -0.66 + apung, 0.95);
      taruh(papan, 0, 1.05, -1.3);
      if (d >= W.bayar)
        taruh(
          siti.g,
          2.2 - 1.3 * halus((d - W.bayar) / 0.35),
          loncat(d, W.bayar + 0.3, 0.08, 0.25),
          2.55,
        );
    }
    timun.forEach(
      (g, i) => (g.visible = d >= W.spa && (i === 0 || d < W.bayar)),
    );

    kilau.forEach((g) => {
      const { i } = g.userData;
      const f = (d * 0.9 + i * 0.29) % 1;
      g.visible = d < W.lirik;
      g.position.set(
        [-0.38, 0.42, 0.05, -0.2, 0.3, -0.45, 0.5][i],
        [1.25, 1.35, 1.62, 0.85, 0.7, 1.6, 1][i],
        2.75,
      );
      g.scale.setScalar(Math.max(0.001, Math.sin(Math.PI * f) * 1.2));
      g.rotation.z = f * 1.2;
    });
    lalat.forEach((m, i) => {
      m.visible = antara(W.bangga + 0.4, W.lari);
      const s = d * (3 + i * 0.4) + i * 1.9;
      const dekat = muncul(d, W.bangga + 0.4, 0.8);
      m.position.set(
        Math.cos(s) * (1.5 - 0.95 * dekat),
        1.45 + Math.sin(d * 4 + i * 2) * 0.28,
        2.75 + Math.sin(s) * 0.3,
      );
    });

    cipratan(d);
    latar.lumpurTex.offset.set(d * MUDA * 0.004, 0);
    tataLangit(d, CAHAYA_ALAMI[0], false);
    tataCahaya(CAHAYA_ALAMI[0]);
    latar.angin.waktu.value = d;
    tataKamera(
      d,
      kamera,
      antara(W.byur, W.byur + 0.5) || antara(W.lari, W.lari + 0.4) ? 0.03 : 0,
    );
    // Kamera menyertai kerbau yang berlari supaya kepala kerbau dan kaki Asep utuh
    if (d >= W.lari && d < W.jelas) {
      const x = kerbau.position.x - 0.45;
      const y = kamera.position.y;
      kamera.position.set(x * 1.6, y, 2.7 + 11);
      kamera.lookAt(x, 1.5, 2.7);
    }
    if (d >= Selesai("e13s2") + 0.4)
      kepala.rotation.z += Math.sin(d * 12) * 0.05;
  };
  return { scene, tata, kabut, lensa };
};
