import * as THREE from "three";
import { halus, jepit, kanvas } from "./alat";
import {
  bidik as b,
  buatCipratan,
  buatKamera,
  loncat,
  taruh,
  Z,
} from "./alat-adegan";
import { duduk, type Gerak, pemain, telapak } from "./babak";
import { buatIkanKolam } from "./ikan-kolam";
import { buatKit } from "./kit";
import { buatLatarKolam, Z_SAUNG } from "./latar-kolam";
import type { Pose } from "./tokoh";
import { EP4 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP4;
export const WAKTU_CURHAT = {
  stop: T("e4u1") - 0.12,
  heran: T("e4a2") - 0.1,
  satu: T("e4satu") - 0.05,
  stiker: T("e4a3") - 0.08,
  nangis: T("e4nangis") - 0.05,
  naik: T("e4u2") - 0.1,
  gerak: T("e4a4") - 0.15,
  byur: T("e4byur") - 0.05,
  atap: Selesai("e4byur"),
  sumur: T("e4u3") - 0.1,
  juga: T("e4a6") - 0.1,
  dalam: T("e4u4") - 0.35,
  akhir: Selesai("e4u4"),
};
const W = WAKTU_CURHAT;
const DASAR = -0.12;
const BANJIR = 1.45;

export const buatKolamCurhat = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { putih, kabut, tataLatar } = buatLatarKolam(kit);
  // Tiang dermaga di tengah menutupi ikan
  scene.children.forEach((o) => {
    if (Math.abs(o.position.x) < 0.01 && Math.abs(o.position.z - 1.48) < 0.01)
      o.visible = false;
  });

  // ---- air yang naik ----
  const riak = kanvas(1024, 1024, (c) => {
    c.fillStyle = "#4aa0ab";
    c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 300; i++) {
      c.strokeStyle = i % 3 ? "rgba(235,252,255,.2)" : "rgba(10,80,100,.16)";
      c.lineWidth = 3 + (i % 4);
      c.beginPath();
      c.ellipse(
        (i * 197.3) % 1024,
        (i * 331.7) % 1024,
        24 + ((i * 7) % 46),
        5 + (i % 6),
        0,
        0.2,
        2.7,
      );
      c.stroke();
    }
  });
  riak.wrapS = riak.wrapT = THREE.RepeatWrapping;
  riak.repeat.set(9, 9);
  const air = mesh(
    new THREE.PlaneGeometry(80, 70).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({
      map: riak,
      transparent: true,
      opacity: 0.84,
    }),
    0,
    0,
    -24,
  );
  air.castShadow = false;

  // ---- ikan menangis ----
  const buatIkan = buatIkanKolam(kit, putih);
  const LETAK = [
    [0, 1.0, 1.05],
    [-0.52, 0.55, 1.05],
    [0.55, 0.5, 1.05],
    [-1.05, 0.8, 1],
    [1.08, 0.75, 1],
    [0.02, 0.05, 1.15],
    [-0.8, -0.2, 1.15],
    [0.82, -0.25, 1.15],
    [-1.5, 0.1, 1.1],
    [1.55, 0.05, 1.1],
    [-0.4, -0.9, 1.25],
    [0.45, -0.95, 1.25],
  ];
  const kilap = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const ikan = LETAK.map((_, i) => {
    const k = buatIkan(
      [0xf08a3c, 0xe8603a, 0xf2b63c, 0xd9d2c4][i % 4],
      [0xffe2b8, 0xffd9c0, 0xfff0c8, 0xf8f4ea][i % 4],
    );
    // Mata berkaca-kaca: pupil membesar, dua kilap, genangan di bawah
    const kaca = k.mata.map((m) => {
      const g = new THREE.Group();
      [
        [-0.013, 0.02, 0.013],
        [0.014, -0.012, 0.008],
      ].forEach(([x, y, r]) => {
        const o = mesh(
          new THREE.SphereGeometry(r, 10, 8),
          kilap,
          x,
          y,
          0.066,
          g,
        );
        o.castShadow = false;
      });
      const a = mesh(
        new THREE.SphereGeometry(0.03, 14, 10),
        new THREE.MeshBasicMaterial({
          color: 0x9fe0ff,
          transparent: true,
          opacity: 0.85,
        }),
        0,
        -0.045,
        0.042,
        g,
      );
      a.scale.set(1.25, 0.5, 0.6);
      a.castShadow = false;
      m.add(g);
      return g;
    });
    return { ...k, kaca };
  });
  const PER = 10;
  const tetes = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.03, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xbfeaff }),
    LETAK.length * PER,
  );
  tetes.frustumCulled = false;
  scene.add(tetes);
  const o = new THREE.Object3D();
  const cipratan = buatCipratan(
    scene,
    new THREE.MeshBasicMaterial({ color: 0xe4f8ff }),
    [
      [W.satu, 0, 1, 0.22],
      [W.nangis, -0.9, 0.3, 0.3],
      [W.byur, -0.5, 1.7, 1.5],
      [W.byur + 0.25, 0.5, 1.9, 1.5],
      [W.byur + 0.55, 0, 2.2, 1.6],
    ],
    1.9,
  );
  // Ombak besar yang menyapu dermaga
  const ombak = mesh(
    new THREE.CylinderGeometry(0.75, 0.75, 9, 40).rotateZ(Math.PI / 2),
    new THREE.MeshLambertMaterial({
      color: 0x74c4d0,
      transparent: true,
      opacity: 0.9,
    }),
    0,
    0,
    0,
  );
  const buih = Array.from({ length: 44 }, (_, i) =>
    mesh(
      new THREE.SphereGeometry(0.15 + (i % 4) * 0.045, 14, 10),
      putih,
      0,
      0,
      0,
    ),
  );

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const ujang = pemain(kit, "ujang", 3.7);
  const hp = new THREE.Group();
  mesh(new THREE.BoxGeometry(0.13, 0.24, 0.022), M(0x23262e), 0, 0, 0, hp);
  mesh(
    new THREE.PlaneGeometry(0.11, 0.2),
    new THREE.MeshBasicMaterial({ color: 0x9fe8c8 }),
    0,
    0,
    0.013,
    hp,
  );
  scene.add(hp);

  // Tinggi atap saung di titik duduk, diukur dari modelnya
  scene.updateMatrixWorld(true);
  const sinar = new THREE.Raycaster();
  const saung = scene.children.filter(
    (x) => Math.abs(x.position.z - Z_SAUNG) < 0.01 && x instanceof THREE.Mesh,
  );
  const X_ATAP = 0.62;
  const Z_ATAP = Z_SAUNG + 0.42;
  const tinggi = (x: number, z: number) => {
    sinar.set(new THREE.Vector3(x, 20, z), new THREE.Vector3(0, -1, 0));
    return sinar.intersectObjects(saung, false)[0]?.point.y ?? 2.2;
  };
  const Y_ATAP = tinggi(X_ATAP, Z_ATAP) - 0.3;

  // ---- naskah gerak ----
  const pegangHp: Pose = { kanan: [1.25, -0.1] };
  const gerakAsep: Gerak = [
    [0, { ...pegangHp, hadap: 0.25, kepala: [0.24, 0.05, 0.1], mata: 0.85 }],
    [W.stop, { ...pegangHp, hadap: 0.4, kepala: [0, 0.2, 0], mata: 1.3 }],
    [
      W.heran,
      {
        ...pegangHp,
        kiri: [0.6, 1.2],
        hadap: 0.35,
        kepala: [0, 0.15, 0.1],
        mata: 1,
      },
    ],
    [
      W.stiker,
      { ...pegangHp, hadap: 0.15, kepala: [0.24, 0, 0.14], mata: 0.8 },
    ],
    [W.nangis, { ...pegangHp, hadap: 0.1, kepala: [0.2, 0, 0.1], mata: 0.8 }],
    [
      W.gerak,
      {
        kiri: [1.2, 0.5],
        kanan: [1.45, 0.3],
        hadap: 0.1,
        kepala: [-0.12, 0, 0.14],
        mata: 0.9,
      },
    ],
    [W.byur, { kiri: [0.4, 2.3], kanan: [0.4, 2.3], mata: 1.6 }],
    [W.atap, { kiri: [0.5, 0.2], kanan: [0.5, 0.2], hadap: 0.2, mata: 1.25 }],
    [
      T("e4a5") - 0.05,
      {
        kiri: [0.7, 1.1],
        kanan: [0.7, 1.1],
        hadap: 0.35,
        kepala: [0, 0.1, 0.08],
        mata: 1.25,
      },
    ],
    [W.sumur, { kiri: [0.5, 0.2], kanan: [0.5, 0.2], hadap: 0.4, mata: 1.05 }],
    [
      W.juga,
      {
        kiri: [0.5, 0.2],
        kanan: [0.9, 0.6],
        hadap: 0.5,
        kepala: [0.05, 0.15, 0.14],
        mata: 1.15,
      },
    ],
    [
      W.akhir + 0.2,
      {
        kiri: [0.5, 0.2],
        kanan: [1.2, 0.75],
        hadap: 0.45,
        kepala: [0.08, 0.1, 0.1],
        mata: 0.85,
      },
    ],
  ];
  const gerakUjang: Gerak = [
    [0, { hadap: -0.3, kepala: [0.05, -0.1, 0] }],
    [
      W.stop,
      {
        kiri: [1.4, 0.5],
        kanan: [1.4, 0.5],
        hadap: -0.35,
        kepala: [0, -0.1, 0],
        mata: 1.5,
      },
    ],
    [W.heran, { hadap: -0.4, kiri: [1.9, -0.3], mata: 1.2 }],
    [
      W.stiker,
      { hadap: -0.35, kiri: [1.4, 0.5], kepala: [0, -0.1, 0], mata: 1.35 },
    ],
    [
      W.naik,
      {
        kiri: [1.5, 0.35],
        kanan: [0.5, 1.8],
        hadap: -0.35,
        kepala: [0, -0.1, 0],
        mata: 1.5,
      },
    ],
    [W.gerak, { kiri: [1.8, -0.35], kanan: [1.8, -0.35], mata: 1.5 }],
    [W.byur, { kiri: [0.4, 2.3], kanan: [0.4, 2.3], mata: 1.6 }],
    [W.atap, { kiri: [0.5, 0.2], kanan: [0.5, 0.2], hadap: -0.1, mata: 0.75 }],
    [
      W.sumur,
      {
        kiri: [0.5, 0.2],
        kanan: [0.8, 0.9],
        hadap: -0.25,
        kepala: [0.05, -0.1, 0],
        mata: 0.9,
      },
    ],
    [
      Frasa("e4u3", 2),
      {
        kiri: [0.8, 1],
        kanan: [0.8, 1],
        hadap: -0.1,
        kepala: [0, 0, 0.08],
        mata: 0.95,
      },
    ],
    [W.juga, { kiri: [0.5, 0.2], kanan: [0.5, 0.2], hadap: -0.1, mata: 1.2 }],
    [
      W.dalam,
      {
        kiri: [0.5, 0.2],
        kanan: [0.5, 0.2],
        hadap: 0.45,
        kepala: [0.2, 0.25, -0.12],
        mata: 0.7,
      },
    ],
  ];

  const zA = Z_ATAP;
  const yA = Y_ATAP + 1.05;
  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.6, 7.6), ke: b(0, 1.42, 6.1), lama: 1 },
      { mulai: W.stop, dari: b(0, 1.42, 6), ke: b(0, 1.4, 5.6), lama: 0.6 },
      {
        mulai: W.satu,
        dari: b(0, 0.55, 3.6, 1, 1),
        ke: b(0, 0.38, 2.7, 1, 0.8),
      },
      { mulai: W.stiker, dari: b(0, 1.42, 5.8), ke: b(0, 1.4, 5.5) },
      {
        mulai: W.nangis,
        dari: b(0, 0.5, 3.6, 0.7, 1.35),
        ke: b(0, 0.6, 4.6, 0.7, 1.55),
      },
      { mulai: W.naik, dari: b(0, 1.42, 6), ke: b(0, 1.42, 5.7) },
      { mulai: W.byur, dari: b(0, 1.45, 6), ke: b(0, 1.6, 7) },
      {
        mulai: W.atap,
        dari: b(0, yA + 0.35, 9, zA, yA + 0.9),
        ke: b(0, yA, 6.2, zA, yA + 0.35),
        lama: 2,
      },
      {
        mulai: W.dalam,
        dari: b(0.1, yA, 5.8, zA, yA + 0.3),
        ke: b(0.15, yA, 5.1, zA, yA + 0.25),
      },
      {
        mulai: W.akhir + 0.35,
        dari: b(0.1, yA, 5.3, zA, yA + 0.3),
        ke: b(0, yA - 0.1, 7.4, zA, yA + 0.7),
        lama: 1.4,
      },
    ],
    Z_SAUNG - 20,
    TOTAL_DETIK,
  );
  const v = new THREE.Vector3();
  const permukaan = (d: number) => {
    if (d >= W.atap) return BANJIR + Math.sin(d * 1.7) * 0.03;
    if (d >= W.byur) return 0.5 + 1.2 * halus((d - W.byur) / 0.9);
    if (d >= W.naik) return 0.3 + 0.2 * halus((d - W.naik) / 2.4);
    return DASAR + (0.3 - DASAR) * halus((d - W.nangis) / 1.8);
  };

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    const y = permukaan(d);
    const diAtap = d >= W.atap;
    tataLatar(d);
    air.visible = d >= W.nangis;
    air.position.y = y;
    riak.offset.set(d * 0.03, d * 0.02);

    asep.pose(d, gerakAsep, mulutPada("asep", d), d < W.byur && d !== W.stop);
    ujang.pose(d, gerakUjang, mulutPada("ujang", d), d >= W.dalam);
    if (diAtap) {
      [asep, ujang].forEach((t, i) => {
        taruh(t.g, i ? 0.54 : -0.68, Y_ATAP, Z_ATAP);
        duduk(t, 0.92);
      });
    } else {
      const apung = antara(W.byur, W.atap) ? jepit((d - W.byur) / 0.9) : 0;
      const kaget = loncat(d, W.stop, 0.14, 0.35);
      taruh(asep.g, -0.7, apung * 1.1, Z);
      taruh(ujang.g, 0.52, kaget + apung * 1.1, Z);
      [asep, ujang].forEach((t, i) => {
        t.g.rotation.z = apung * Math.sin(d * 9 + i * 2) * 0.3;
        t.kaki.forEach((k) => (k.rotation.x = 0));
      });
    }
    if (diAtap) [asep, ujang].forEach((t) => (t.g.rotation.z = 0));
    const dekat = antara(W.satu, W.stiker) || antara(W.nangis, W.naik);
    asep.g.visible = ujang.g.visible = !dekat;
    hp.visible = d < W.byur && !dekat;
    telapak(asep, true, v);
    hp.position.set(v.x, v.y + 0.08, v.z + 0.05);
    hp.rotation.set(-0.5, 0.35, 0);

    // ---- ikan ----
    let n = 0;
    ikan.forEach(({ g, mata, bibir, rongga, kaca }, i) => {
      const [x, z, s] = LETAK[i];
      const muncul = i === 0 ? W.satu : W.nangis + (i % 6) * 0.07;
      const k = halus((d - muncul) / 0.35);
      g.visible = d >= muncul;
      const isak = Math.abs(Math.sin(d * 7 + i * 1.3));
      if (diAtap) {
        // Berenang mengelilingi atap
        const a = (i / LETAK.length) * Math.PI * 2 + d * 0.06;
        g.position.set(
          Math.sin(a) * (1.55 + (i % 3) * 0.35),
          y + 0.1 + isak * 0.03,
          Z_ATAP + 1.35 + Math.cos(a) * 0.55 + (i % 3) * 0.32,
        );
      } else g.position.set(x, y - 0.55 * (1 - k) + 0.14 + isak * 0.035, z);
      g.rotation.set(
        -0.12,
        diAtap ? -g.position.x * 0.12 : -x * 0.25,
        Math.sin(d * 5 + i) * 0.07,
      );
      g.scale.setScalar(s * 1.2);
      mata.forEach((m) => m.scale.setScalar(1.25));
      kaca.forEach((c) => (c.visible = true));
      const buka = i === 0 && d < W.stiker ? 0.15 : 0.35 + isak * 0.6;
      bibir.scale.set(0.75 + buka * 0.35, 0.5 + buka * 0.85, 1);
      rongga.scale.set(0.7 + buka * 0.35, 0.35 + buka * 0.95, 1);
      // Air mata menyembur ke dua sisi
      const deras = d >= W.nangis;
      for (let j = 0; j < PER; j++) {
        const sisi = j % 2 ? 1 : -1;
        const f = (d * 1.5 + Math.floor(j / 2) * 0.2 + i * 0.13) % 1;
        const ada =
          g.visible && (deras || (i === 0 && j < 4 && d > W.satu + 0.5));
        const u = f * (deras ? 0.32 : 0.05);
        o.position.set(
          g.position.x + sisi * (0.13 + u) * s * 1.2,
          g.position.y + (0.12 + (deras ? f * 0.55 : 0) - f * f * 0.85) * s,
          g.position.z + 0.24 * s,
        );
        o.scale.setScalar(ada ? 1.05 - f * 0.4 : 0.0001);
        o.updateMatrix();
        tetes.setMatrixAt(n++, o.matrix);
      }
    });
    tetes.instanceMatrix.needsUpdate = true;

    // ---- ombak ----
    const u = (d - W.byur) / (W.atap - W.byur);
    ombak.visible = antara(W.byur, W.atap);
    ombak.position.set(
      0,
      0.2 + Math.sin(Math.PI * jepit(u)) * 1.1,
      0.4 + u * 5.4,
    );
    ombak.scale.y = 1 + u * 0.7;
    buih.forEach((m, i) => {
      m.visible = ombak.visible;
      m.position.set(
        -3.2 + (i % 22) * 0.3,
        ombak.position.y + 0.62 + Math.sin(d * 11 + i * 1.9) * 0.14,
        ombak.position.z + (i < 22 ? 0.2 : 0.5) + Math.cos(i * 2.3) * 0.12,
      );
      m.castShadow = false;
    });
    cipratan(d);
    tataKamera(d, kamera, antara(W.byur, W.atap) ? 0.05 : 0);
  };
  return { scene, tata, kabut, lensa };
};
