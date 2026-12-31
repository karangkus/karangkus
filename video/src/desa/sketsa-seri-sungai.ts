import * as THREE from "three";
import { CAHAYA_ALAMI } from "./alami";
import { buatCahaya, buatLangit, kanvas } from "./alat";
import {
  type Bidik,
  bidik as b,
  buatKamera,
  buatPapan,
  langkah,
  tulis,
} from "./alat-adegan";
import * as S from "./alat-sungai";
import { buatAsap, buatKeringat, duduk, pemain, telapak } from "./babak";
import { buatNimfa, buatPanah, buatRajaUdang, buatUdang } from "./hewan-sungai";
import { buatKerbau } from "./kerbau";
import { buatKit } from "./kit";
import {
  buatBatu,
  buatBawahAir,
  buatDaun,
  buatLatarSungai,
  DASAR_SUNGAI,
  Z_TERJUN,
} from "./latar-sungai";
import type { Pose, Tokoh } from "./tokoh";

const T = S.TEPI;

/** Papan cerita seri sungai S1–S8: enam panel per episode, satu bingkai per panel. */
export const buatSketsaSeriSungai = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { putih, tataLangit } = buatLangit(scene, true);
  const sungai = buatLatarSungai(kit);
  const atas = new THREE.Group();
  atas.add(...scene.children);
  scene.add(atas);
  const bawah = buatBawahAir(kit);
  const awal = scene.children.length;

  // ---- air bening, keruh, dan kotor ----
  const bening = sungai.airM.map;
  const warnaAir = (dasar: string, terang: string, gelap: string) => {
    const t = kanvas(1024, 1024, (c) => {
      c.fillStyle = dasar;
      c.fillRect(0, 0, 1024, 1024);
      for (let i = 0; i < 210; i++) {
        c.strokeStyle = i % 3 ? terang : gelap;
        c.lineWidth = 4 + (i % 4) * 2;
        c.beginPath();
        const [x, y] = [(i * 197.3) % 1024, (i * 331.7) % 1024];
        c.moveTo(x, y);
        c.quadraticCurveTo(x + 50, y - 14, x + 100 + (i % 60), y + 2);
        c.stroke();
      }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(9, 3.5);
    return t;
  };
  const keruh = warnaAir(
    "#a8743c",
    "rgba(240,205,150,.6)",
    "rgba(80,45,15,.4)",
  );
  const kotor = warnaAir(
    "#6c6f4c",
    "rgba(190,190,150,.4)",
    "rgba(40,40,25,.45)",
  );

  // ---- perlengkapan ----
  const tepi = S.buatTepi(kit);
  const sandal = [0, 1].map(() => S.buatSandal(kit));
  const rak = S.buatRakSandal(kit);
  const jaring = S.buatJaring(kit);
  const daun = Array.from({ length: 6 }, (_, i) =>
    buatDaun(kit, [0xc9803a, 0xd9a83c, 0x8fae3c][i % 3]),
  );
  const deras = Array.from({ length: 14 }, (_, i) => {
    const m = mesh(
      new THREE.CapsuleGeometry(0.018, 0.5 + (i % 4) * 0.2, 6, 10).rotateZ(
        Math.PI / 2,
      ),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.85,
      }),
      0,
      0,
      0,
    );
    m.castShadow = false;
    return m;
  });
  const ranting = Array.from({ length: 7 }, (_, i) => {
    const g = new THREE.Group();
    mesh(
      new THREE.CylinderGeometry(0.03, 0.045, 0.9, 10).rotateZ(Math.PI / 2),
      M(0x6b4628),
      0,
      0,
      0,
      g,
    );
    [-0.2, 0.15].forEach(
      (x, k) =>
        (mesh(
          new THREE.CylinderGeometry(0.014, 0.022, 0.35, 8),
          M(0x6b4628),
          x,
          0.13,
          0,
          g,
        ).rotation.z = k ? -0.7 : 0.7),
    );
    g.userData.i = i;
    scene.add(g);
    return g;
  });
  const buih = Array.from({ length: 34 }, (_, i) =>
    mesh(
      new THREE.SphereGeometry(0.1 + (i % 4) * 0.04, 14, 10),
      M(0xe9d5ae),
      0,
      0,
      0,
    ),
  );
  const awan = buatAsap(kit, 16, 0x4a5364);
  const awanGelap = buatAsap(kit, 12, 0x6d7686);
  const hujan = S.buatHujan(kit);
  const hujanHulu = S.buatHujan(kit, 220);
  const bantal = S.buatBantalKecil(kit);
  const { kerbau } = buatKerbau(kit, putih, false);
  const papanTanda = buatPapan(kit, (c) => {
    tulis(c, "TANDA BAHAYA", 100, 104, "#c9342a");
    ["1. Air mendadak keruh", "2. Ranting hanyut", "3. Suara gemuruh"].forEach(
      (t, i) => tulis(c, t, 250 + i * 115, 84, "#3a1c10"),
    );
    tulis(c, "NAIK SEKARANG!", 610, 104, "#2e8b3a");
  });
  const papanLomba = buatPapan(kit, (c) => {
    tulis(c, "LOMBA", 170, 170, "#c9342a");
    tulis(c, "LEMPAR BATU", 350, 146, "#3a1c10");
    tulis(c, "Tingkat Desa", 520, 104, "#2e8b3a");
  });
  const capung = [0xe5483b, 0x2f8fd6, 0x3fae5a, 0xf2a03c].map((w) =>
    S.buatCapung(kit, w),
  );
  const topi = [0, 1].map(() => S.buatTopiPetugas(kit));
  const nimfa = buatNimfa(kit);
  const udang = buatUdang(kit);
  const bau = Array.from({ length: 4 }, (_, i) => {
    const k = new THREE.CatmullRomCurve3(
      Array.from(
        { length: 7 },
        (_, n) => new THREE.Vector3(Math.sin(n * 1.5 + i) * 0.06, n * 0.09, 0),
      ),
    );
    const m = mesh(
      new THREE.TubeGeometry(k, 30, 0.018, 8),
      new THREE.MeshBasicMaterial({ color: 0x9fbf3a }),
      0,
      0,
      0,
    );
    m.castShadow = false;
    return m;
  });
  const rakit = S.buatRakit(kit);
  const gedebog = S.buatGedebog(kit, 0.85, 3);
  const gunting = S.buatGunting(kit);
  const nampan = S.buatNampan(kit);
  const periskop = S.buatPeriskop(kit);
  const pita = mesh(
    new THREE.CapsuleGeometry(0.03, 1.6, 6, 10).rotateZ(Math.PI / 2),
    M(0xe5483b),
    0,
    0,
    0,
  );
  const batuBesar = buatBatu(kit, 0.42, 2.2, false);
  const batuDuduk = buatBatu(kit, 0.62, 4.1, true, 0x8a8880);
  const pipih = Array.from({ length: 2 }, (_, i) => {
    const g = buatBatu(kit, 0.17, i + 1.3, false, 0x77808a);
    g.children[0].scale.y = 0.42;
    return g;
  });
  const riak = Array.from({ length: 6 }, () => S.buatRiak(kit));
  const byur = Array.from({ length: 70 }, (_, i) => {
    const a = i * 2.399;
    const r = 0.12 + ((i * 0.618) % 1) * 0.95;
    const m = mesh(
      new THREE.SphereGeometry(0.035 + (i % 5) * 0.017, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xeafcff }),
      Math.cos(a) * r,
      0,
      Math.sin(a) * r * 0.5,
    );
    m.userData = {
      x: Math.cos(a) * r,
      y: 1.75 * (1 - r * 0.72) * (0.35 + ((i * 0.7548) % 1) * 0.75),
      z: Math.sin(a) * r * 0.5,
    };
    m.castShadow = false;
    return m;
  });
  const lintasan = Array.from({ length: 46 }, () => {
    const m = mesh(
      new THREE.SphereGeometry(0.026, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
      0,
      0,
      0,
    );
    m.castShadow = false;
    return m;
  });
  const batuMuka = [1, 0.5, 0].map((l) => S.buatBatuMuka(kit, l));
  const batuAki = S.buatBatuMuka(kit, 0, 0xc89464);
  const panah = [0, 1].map(() => buatPanah(kit));
  panah.forEach((p) => (p.material.rotation = Math.PI));
  const bungkus = Array.from({ length: 9 }, (_, i) =>
    S.buatBungkus(
      kit,
      [0xe5483b, 0x2f8fd6, 0x8a4ac0, 0x3fae5a][i % 4],
      i % 2 ? "MANIS" : "KRIUK",
    ),
  );
  const kopi = Array.from({ length: 12 }, () =>
    S.buatBungkus(kit, 0x7a4a2c, "KOPI"),
  );
  const paketAsep = S.buatPaket(kit, "ASEP", false);
  const paketBuka = S.buatPaket(kit, "ASEP", true);
  const paketKades = S.buatPaket(kit, "PAK KADES", true);
  const tong = S.buatTong(kit);
  const jembatan = S.buatJembatan(kit);
  const pohon = kit.RINDANG.obj(0.42, 0);
  scene.add(pohon);
  const tunggul = S.buatTunggul(kit);
  const gergaji = S.buatGergaji(kit);
  const burung = buatRajaUdang(kit);
  const bibit = Array.from({ length: 10 }, () => S.buatBibit(kit));
  const sarang = S.buatSarang(kit);
  const longsor = Array.from({ length: 16 }, (_, i) => {
    const m = mesh(
      new THREE.SphereGeometry(0.1 + (i % 4) * 0.05, 14, 10),
      M(i % 2 ? 0x7a5230 : 0x8a6238),
      0,
      0,
      0,
    );
    m.scale.y = 0.7;
    return m;
  });
  const akar = Array.from({ length: 9 }, (_, i) => {
    const s = (i - 4) / 4;
    const k = new THREE.CatmullRomCurve3(
      [
        [s * 0.12, 0.2, 0.1],
        [s * 0.45, 0.02, 0.35],
        [s * 0.85, -0.25, 0.42 + (i % 2) * 0.05],
        [s * 1.05 + Math.sin(i) * 0.1, -0.62, 0.42],
      ].map((t) => new THREE.Vector3(...t)),
    );
    return mesh(
      new THREE.TubeGeometry(k, 30, 0.05 - Math.abs(s) * 0.015, 10),
      M(0x8a5a30),
      0,
      0,
      0,
    );
  });
  const tanahPotong = mesh(
    new THREE.BoxGeometry(5, 0.95, 0.4),
    M(0x6b4628),
    0,
    0,
    0,
  );
  const keringat = buatKeringat(kit, 8);
  const perlengkapan = scene.children.slice(awal);

  // ---- tokoh ----
  const [asep, ujang, kades, siti, aki] = (
    ["asep", "ujang", "kades", "siti", "aki"] as const
  ).map((n, i) => pemain(kit, n, i * 1.3 + 0.6));
  const akiBotak = pemain(kit, "aki", 1.7, { hat: null, hair: "none" });
  const semuaTokoh = [asep, ujang, kades, siti, aki, akiBotak];

  // ---- alat menata ----
  const v = new THREE.Vector3();
  const di = (
    o: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    s = 1,
    rx = 0,
    ry = 0,
    rz = 0,
  ) => {
    o.visible = true;
    o.position.set(x, y, z);
    o.scale.setScalar(s);
    o.rotation.set(rx, ry, rz);
  };
  /** Tokoh `t` di `x` dengan pose dan mulut terbuka `bicara`. */
  const orang = (
    t: Tokoh,
    x: number,
    pose: Pose,
    bicara = 0,
    z = 2.95,
    y = T,
  ) => {
    t.g.rotation.set(0, 0, 0);
    t.pose(1.1, [[-9, pose]], bicara);
    duduk(t, 0);
    t.g.visible = true;
    t.g.position.set(x, y, z);
  };
  /** Benda `o` di tangan tokoh; `kanan` = tangan di kanan layar. */
  const pegang = (
    o: THREE.Object3D,
    t: Tokoh,
    kanan: boolean,
    dx = 0,
    dy = 0,
    dz = 0.06,
    s = 1,
    rx = 0,
    ry = 0,
    rz = 0,
  ) => {
    telapak(t, kanan, v);
    di(o, v.x + dx, v.y + dy, v.z + dz, s, rx, ry, rz);
  };
  const diKepala = (o: THREE.Object3D, t: Tokoh, y: number, s = 1, ry = 0) => {
    t.g.updateMatrixWorld(true);
    t.kepala.localToWorld(v.set(0, y, 0));
    di(o, v.x, v.y, v.z, s, 0, ry);
  };
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const KAGET: Pose = { kiri: [2, -0.35], kanan: [2, -0.35], mata: 1.6 };
  const banjir = (tinggi: number) => {
    sungai.airM.map = keruh;
    sungai.air.position.y = tinggi;
    sungai.pantulan.visible = false;
  };
  const DEKAT = b(0, 1.5, 6.2, 3, 2.35);
  const LEBAR = b(0, 1.5, 7.2, 3, 2.5);

  let bawahAir = false;
  let gelap = false;
  let basah: number[] | null = null;
  const PANEL: [Bidik, () => void][] = [
    // ======== S1 sandal hanyut ========
    [
      DEKAT,
      () => {
        orang(
          asep,
          -0.42,
          {
            kiri: [0.6, 1.1],
            kanan: [1.5, 0.55],
            hadap: 0.6,
            kepala: [0.05, 0.15, 0],
            mata: 1.5,
          },
          0.8,
        );
        di(sandal[0], 0.72, 0.05, 0.1, 1.7, 0.35, 0.3, 0.05);
        deras
          .slice(0, 6)
          .forEach((m, i) =>
            di(m, 0.2 + (i % 3) * 0.45, 0.03, -0.7 + i * 0.28),
          );
      },
    ],
    [
      DEKAT,
      () => {
        orang(
          ujang,
          -0.55,
          {
            kiri: [0.3, 0.7],
            kanan: [1.45, 0.15],
            hadap: 0.75,
            kepala: [0, 0.05, -0.05],
            mata: 1.3,
          },
          0.8,
        );
        orang(
          asep,
          0.1,
          {
            kiri: [1.7, 0.3],
            kanan: [1.7, 0.5],
            hadap: 0.85,
            kepala: [-0.05, 0.1, 0],
            mata: 1.35,
          },
          0.3,
          2.75,
        );
        asep.g.rotation.z = -0.2;
        asep.g.position.y += 0.06;
        di(sandal[0], 0.92, 0.05, 0.1, 1.5, 0.35, 0.3, 0.05);
      },
    ],
    [
      b(0, 0.35, 4, 0, 2.2),
      () => {
        tepi.visible = false;
        di(daun[0], 0.35, 0.16, 0.6, 3.4, -0.9, 0, -1.2);
        deras.forEach((m, i) =>
          di(m, -1.3 + ((i * 0.618) % 1) * 2.3, 0.05, -1.4 + i * 0.26, 1.2),
        );
        [-0.12, 0.05, 0.2].forEach((y, i) =>
          di(deras[i], -0.75 - i * 0.12, 0.14 + y, 0.62, 1.3),
        );
      },
    ],
    [
      DEKAT,
      () => {
        orang(
          asep,
          0.02,
          {
            kiri: [0.2, 0.3],
            kanan: [2.7, 0.35],
            hadap: 0.35,
            kepala: [0.08, 0.1, 0.2],
            mata: 0.85,
          },
          0.4,
        );
        orang(ujang, -0.85, {
          kanan: [1.2, 0.5],
          hadap: 0.45,
          kepala: [0.1, 0.1, 0.05],
          mata: 0.8,
        });
        di(sandal[0], 0.85, 0.05, -0.5, 1.5, 0.35, 0.8, 0.05);
        di(riak[0], 0.85, 0.02, -0.5, 1.5);
      },
    ],
    [
      LEBAR,
      () => {
        di(rak, 0.25, T, 2.35, 1.12);
        orang(
          siti,
          -0.72,
          {
            kiri: [0.3, 0.6],
            kanan: [1.55, 0.35],
            hadap: 0.2,
            kepala: [-0.05, 0, 0.08],
            mata: 1.05,
          },
          0.7,
          3.25,
        );
        pegang(jaring, siti, true, 0.02, -0.25, 0.05, 1, 0, 0, -0.25);
        di(sandal[0], v.x + 0.34, v.y + 0.78, v.z + 0.16, 0.9, 1.1, 0, 0.5);
      },
    ],
    [
      DEKAT,
      () => {
        orang(
          siti,
          -0.55,
          {
            kiri: [0.1, 0.9],
            kanan: [1.6, 0.2],
            hadap: 0.35,
            kepala: [0.04, 0.1, 0.08],
            mata: 0.9,
          },
          0.7,
        );
        orang(
          asep,
          0.58,
          {
            kiri: [1.5, 0.2],
            kanan: [1.15, 0.6],
            hadap: -0.35,
            kepala: [0, -0.1, -0.08],
            mata: 1.45,
          },
          0.2,
        );
        pegang(sandal[0], siti, true, 0, 0.1, 0.1, 1, 1.2, 0, 1.1);
        pegang(sandal[1], asep, true, 0, 0.1, 0.1, 1, 1.2, 0, 1.6);
      },
    ],
    // ======== S2 air keruh ========
    [
      DEKAT,
      () => {
        banjir(0);
        orang(
          ujang,
          -0.55,
          {
            kiri: [2.7, 0.4],
            kanan: [1.4, 0.7],
            hadap: 0.5,
            kepala: [-0.05, 0.05, 0],
            mata: 1.5,
          },
          1,
        );
        orang(
          asep,
          0.62,
          {
            kiri: [0.5, 0.9],
            kanan: [0.5, 0.9],
            hadap: -0.35,
            kepala: [0, -0.1, 0.1],
            mata: 1.1,
          },
          0.2,
          1.35,
          DASAR_SUNGAI + 0.2,
        );
      },
    ],
    [
      b(0, 2, 7, 3, 2.5),
      () => {
        banjir(0);
        awan.forEach((s, i) => {
          di(s, -4.5 + ((i * 0.618) % 1) * 9, 7.4 + (i % 4) * 0.8, -16);
          s.scale.setScalar(4.6 + (i % 3));
        });
        di(hujanHulu, 0, 2.2, -16, 1.6);
        orang(
          ujang,
          -0.55,
          {
            kiri: [0.1, 0.8],
            kanan: [2.4, 0.5],
            hadap: 0.3,
            kepala: [-0.1, 0.1, 0],
            mata: 1.2,
          },
          0.8,
        );
        orang(asep, 0.62, { ...KAGET, hadap: -0.2, kepala: [-0.2, -0.1, 0] });
      },
    ],
    [
      LEBAR,
      () => {
        banjir(0.24);
        ranting.forEach((g, i) =>
          di(
            g,
            -1.7 + ((i * 0.618) % 1) * 3.4,
            0.3,
            1.2 - i * 0.55,
            1,
            0,
            i * 1.3,
            (i % 3) * 0.12,
          ),
        );
        buih.forEach((m, i) =>
          di(
            m,
            -2 + ((i * 0.618) % 1) * 4,
            0.26,
            1.4 - ((i * 0.7548) % 1) * 5,
            1,
          ),
        );
        orang(
          ujang,
          0.72,
          {
            kiri: [1.45, 0.3],
            hadap: -0.35,
            kepala: [0.05, -0.1, 0],
            mata: 1.2,
          },
          0,
          3.3,
        );
        orang(
          asep,
          -0.35,
          {
            kiri: [1.5, 0.5],
            kanan: [2, -0.35],
            hadap: -0.35,
            kepala: [0.08, -0.1, 0],
            mata: 1.65,
          },
          0.35,
          3.3,
        );
      },
    ],
    [
      DEKAT,
      () => {
        banjir(0.12);
        di(papanTanda, 0.42, T + 0.35, 2.4, 1.1);
        orang(
          ujang,
          -0.72,
          {
            kiri: [0.1, 0.8],
            kanan: [1.9, 0.45],
            hadap: 0.3,
            kepala: [0, 0.05, 0.05],
            mata: 1.1,
          },
          0.7,
          3.3,
        );
        ranting
          .slice(0, 3)
          .forEach((g, i) =>
            di(g, -1.1 + i * 1.1, 0.16, -0.6 - i * 0.5, 1, 0, i, 0),
          );
      },
    ],
    [
      LEBAR,
      () => {
        banjir(0);
        const lari = { hadap: 0.75, mata: 1.5 };
        orang(
          kades,
          -1.12,
          { ...lari, kiri: [2.2, 0.5], kanan: [1.8, 0.4] },
          0.5,
          2.6,
        );
        orang(
          ujang,
          0.12,
          { ...lari, kiri: [1.2, 0.4], kanan: [2.4, 0.5] },
          0.5,
          2.4,
        );
        orang(
          siti,
          -0.5,
          { ...lari, kiri: [2.2, 0.6], kanan: [2.2, 0.6] },
          0.6,
          3.5,
        );
        orang(
          asep,
          0.85,
          { hadap: 0.6, mata: 1.6, kiri: [1.35, -0.1], kanan: [1.35, -0.1] },
          1,
          3.4,
        );
        [kades, ujang, siti, asep].forEach((t, i) => {
          langkah(t, 0.13 + i * 0.27, 1.3);
          t.g.rotation.z = -0.1;
          t.g.position.y += 0.07;
        });
        di(bantal, 1.13, T + 0.82, 3.75, 1, 0, 0.5, 0.1);
      },
    ],
    [
      LEBAR,
      () => {
        banjir(0.05);
        di(kerbau, 0.0, -0.45, 0.35, 1.05, 0, -1.25);
        orang(
          kades,
          1.0,
          {
            ...PINGGANG,
            kiri: [0.1, 0.3],
            hadap: -0.6,
            kepala: [0.05, -0.2, 0.05],
            mata: 0.7,
          },
          0.6,
          3.1,
        );
        orang(
          ujang,
          -1.0,
          {
            kiri: [0.1, 0.4],
            kanan: [0.2, 0.3],
            hadap: 0.6,
            kepala: [0.05, 0.2, 0.08],
            mata: 0.9,
          },
          0.2,
          3.1,
        );
      },
    ],
    // ======== S3 capung ========
    [
      DEKAT,
      () => {
        orang(
          asep,
          -0.3,
          {
            kiri: [2, 0.6],
            kanan: [0.3, 0.4],
            hadap: -0.1,
            kepala: [-0.05, -0.2, 0.08],
            mata: 1.3,
          },
          0,
        );
        orang(
          kades,
          0.8,
          {
            kiri: [1.6, 0.3],
            kanan: [2.4, 0.5],
            hadap: -0.4,
            kepala: [0, -0.1, 0],
            mata: 1.5,
          },
          1,
        );
        pegang(capung[0], asep, false, -0.05, 0.2, 0.1, 1.05, 0.3, 0.45, 0);
      },
    ],
    [
      b(0, 1.05, 2.5, 1, 1.35),
      () => {
        tepi.visible = false;
        di(capung[0], 0, 1, 1, 1.35, 0.25, -0.5);
        capung[0].updateMatrixWorld(true);
        capung[0].localToWorld(v.set(0, 0.1, 0.17));
        di(topi[0], v.x, v.y, v.z, 0.75, 0.2, -0.5);
        di(capung[1], -0.85, 1.65, -0.8, 1.1, 0.2, 0.6);
        di(capung[3], 0.8, 0.45, -0.6, 1, 0.2, -0.9);
      },
    ],
    [
      b(0, 0.6, 2.9, 0.4, 0.75),
      () => {
        bawahAir = true;
        di(nimfa.g, 0, 0, 0.3, 0.95, 0, 0.3);
        nimfa.g.updateMatrixWorld(true);
        const kotak = new THREE.Box3().setFromObject(nimfa.g);
        di(topi[0], 0.1, kotak.max.y - 0.04, 0.55, 1.35, 0.1, 0.3);
        di(udang.g, -0.85, 0, -0.9, 0.6, 0, 0.6);
      },
    ],
    [
      DEKAT,
      () => {
        sungai.airM.map = kotor;
        sungai.pantulan.visible = false;
        gelap = true;
        bungkus
          .slice(0, 6)
          .forEach((g, i) =>
            di(
              g,
              -1.05 + ((i * 0.618) % 1) * 2.1,
              0.08,
              0.5 - i * 0.55,
              1.2,
              -1.1,
              0,
              i,
            ),
          );
        orang(
          ujang,
          -0.58,
          {
            ...PINGGANG,
            kanan: [1.3, 0.4],
            hadap: 0.35,
            kepala: [0.1, 0.05, 0],
            mata: 0.8,
          },
          0.5,
        );
        orang(asep, 0.6, {
          kiri: [2, -0.35],
          hadap: -0.25,
          kepala: [0.12, 0, 0.1],
          mata: 1.2,
        });
      },
    ],
    [
      LEBAR,
      () => {
        orang(
          kades,
          -0.92,
          { hadap: 0.15, kepala: [-0.12, 0, 0], mata: 1.2 },
          0.6,
        );
        orang(ujang, 0, { hadap: 0, kepala: [-0.12, 0, 0], mata: 1.1 }, 0, 3.1);
        orang(siti, 0.92, { hadap: -0.15, kepala: [-0.12, 0, 0], mata: 1.1 });
        diKepala(capung[0], kades, 0.55, 0.95, 0.5);
        diKepala(capung[1], ujang, 0.58, 0.95, -0.4);
        diKepala(capung[2], siti, 0.5, 0.95, -0.5);
      },
    ],
    [
      DEKAT,
      () => {
        orang(
          asep,
          -0.35,
          {
            kiri: [0.5, 0.9],
            kanan: [1.2, 0.7],
            hadap: 0.3,
            kepala: [-0.08, 0.15, 0.08],
            mata: 1.35,
          },
          0.4,
        );
        orang(
          ujang,
          0.78,
          {
            kiri: [2.1, -0.42],
            kanan: [0.1, 0.5],
            hadap: -0.35,
            kepala: [0, -0.05, -0.12],
            mata: 0.7,
          },
          0.2,
          2.6,
        );
        di(capung[0], 0.35, 2.75, 2.9, 1.1, -0.15, 2.5);
        bau.forEach((m, i) =>
          di(m, -0.8 + i * 0.27, 2.08 + (i % 2) * 0.08, 3, 0.8),
        );
      },
    ],
    // ======== S4 rakit pisang ========
    [
      b(0, 1.15, 6.2, 3, 2.2),
      () => {
        tepi.visible = false;
        di(rakit, 0.25, 0.14, 2.6, 0.92, 0, 0.12);
        orang(
          ujang,
          -0.78,
          {
            ...PINGGANG,
            kanan: [2.3, 0.4],
            hadap: 0.35,
            kepala: [0, 0.05, 0],
            mata: 1.2,
          },
          0.8,
          3.45,
          DASAR_SUNGAI,
        );
        orang(
          asep,
          0.45,
          {
            kiri: [1.2, 0.5],
            kanan: [1.2, 0.6],
            hadap: -0.2,
            kepala: [0.2, 0, 0.08],
            mata: 1.35,
          },
          0.2,
          2.5,
          0.16,
        );
      },
    ],
    [
      b(0, 1.05, 4.1, 1, 1.25),
      () => {
        tepi.visible = false;
        di(gedebog, 0.12, 1.1, -0.2, 0.82, 0, -0.28);
      },
    ],
    [
      b(0, 1.25, 6.2, 3, 2),
      () => {
        tepi.visible = false;
        di(rakit, 0, 0.14, 2.6, 0.95, 0, -0.1);
        orang(
          asep,
          -0.35,
          {
            kiri: [0.1, 0.9],
            kanan: [2.75, 0.4],
            hadap: 0.15,
            kepala: [-0.12, 0, 0.05],
            mata: 1.05,
          },
          0.9,
          2.7,
          0.16,
        );
        orang(
          ujang,
          0.55,
          { ...PINGGANG, hadap: -0.25, kepala: [0, -0.1, 0.05], mata: 0.85 },
          0.1,
          2.5,
          0.16,
        );
      },
    ],
    [
      b(0, 1.4, 8.2, 3, 2.3),
      () => {
        tepi.visible = false;
        di(rakit, 0, 0.08, 2.6, 1.42);
        di(kerbau, -1.1, 0.06, 2.4, 0.95, 0, -1.1);
        orang(
          kades,
          0.32,
          {
            kiri: [1.2, 0.2],
            kanan: [1.7, 0.25],
            hadap: 0,
            kepala: [0, 0, 0],
            mata: 1.05,
          },
          0.7,
          3.1,
          0.1,
        );
        orang(
          siti,
          1.08,
          {
            kiri: [1.3, 0],
            kanan: [1.3, 0],
            hadap: -0.25,
            kepala: [0, -0.05, 0.08],
            mata: 1,
          },
          0,
          2.95,
          0.1,
        );
        orang(asep, -0.4, { ...KAGET, hadap: -0.3 }, 0, 2.85, 0.1);
        pegang(gunting, kades, true, 0, 0.12, 0.08, 1);
        di(nampan, 1.02, 0.98, 3.4, 0.85);
        di(pita, 0.35, 0.5, 3.62, 1.1);
      },
    ],
    [
      b(0, 1.2, 8.2, 3, 2.3),
      () => {
        tepi.visible = false;
        const y = -0.42;
        di(kerbau, -1.1, y - 0.1, 2.4, 0.95, 0, -1.1);
        orang(
          kades,
          0.32,
          {
            kiri: [0.1, 0.3],
            kanan: [2.3, -0.2],
            kepala: [-0.1, 0, 0],
            mata: 1.05,
          },
          0.2,
          3,
          y,
        );
        orang(
          siti,
          1.08,
          { kiri: [2.95, 0.35], kanan: [2.95, 0.35], hadap: -0.2, mata: 1.3 },
          0,
          2.9,
          y,
        );
        di(nampan, 1.08, 1.5, 3, 0.95);
        orang(
          asep,
          -0.4,
          {
            kiri: [1, 0.6],
            kanan: [1.2, 0.4],
            hadap: 0.35,
            kepala: [0.2, 0.1, 0],
            mata: 1.4,
          },
          0.5,
          2.9,
          y,
        );
        riak
          .slice(0, 4)
          .forEach((r, i) =>
            di(r, [-1.1, -0.4, 0.32, 1.08][i], 0.02, 3.45, 0.8),
          );
      },
    ],
    [
      b(0, 1.2, 5.6, 3, 1.9),
      () => {
        tepi.visible = false;
        const y = -0.6;
        orang(
          kades,
          0.42,
          {
            kiri: [0.1, 0.9],
            kanan: [2.4, -0.15],
            hadap: -0.1,
            kepala: [-0.08, 0, 0],
            mata: 1.05,
          },
          0.8,
          3,
          y,
        );
        orang(
          asep,
          -0.72,
          {
            kiri: [0.3, 0.4],
            kanan: [0.4, 0.5],
            hadap: 0.4,
            kepala: [0.05, 0.15, 0.1],
            mata: 0.65,
          },
          0,
          2.8,
          y,
        );
        di(periskop, -0.13, -0.15, 3.1, 1.15);
        riak
          .slice(0, 3)
          .forEach((r, i) => di(r, [-0.72, 0.42, -0.13][i], 0.02, 3.3, 0.8));
      },
    ],
    // ======== S5 lomba lempar batu ========
    [
      LEBAR,
      () => {
        di(papanLomba, 0.05, T + 0.3, 2.3, 1.12);
        orang(
          kades,
          -0.82,
          { kiri: [0.1, 0.8], kanan: [2.6, 0.4], hadap: 0.3, mata: 1.2 },
          0.9,
          3.3,
        );
        orang(
          asep,
          0.78,
          {
            kiri: [1.35, -0.05],
            kanan: [1.35, -0.05],
            hadap: -0.15,
            kepala: [-0.05, 0, 0.05],
            mata: 1.15,
          },
          0,
          3.3,
        );
        di(batuBesar, 0.72, T + 0.82, 3.75, 0.85);
      },
    ],
    [
      LEBAR,
      () => {
        basah = [0.15, 1.1];
        orang(
          asep,
          -0.8,
          {
            kiri: [0.7, 0.9],
            kanan: [0.7, 0.9],
            hadap: 0.35,
            kepala: [0, 0.1, 0],
            pejam: true,
          },
          0.2,
          3.1,
        );
        orang(
          kades,
          0.85,
          { kiri: [0.2, 0.7], kanan: [0.2, 0.7], hadap: -0.3, pejam: true },
          0,
          3.1,
        );
        di(riak[0], 0.1, 0.03, 0.9, 2.4);
      },
    ],
    [
      b(0, 1.35, 5, 3, 1.9),
      () => {
        orang(
          ujang,
          -0.42,
          {
            kiri: [0.1, 0.6],
            kanan: [1.55, 0.35],
            hadap: 0.25,
            kepala: [0.08, 0.25, 0],
            mata: 1.05,
          },
          0.6,
        );
        telapak(ujang, true, v);
        di(pipih[0], v.x + 0.2, v.y + 0.14, v.z + 0.2, 1.75, 0.3, 0, 0.35);
        di(riak[0], 0.7, 0.03, 0.2, 1.1);
      },
    ],
    [
      DEKAT,
      () => {
        orang(
          asep,
          -0.5,
          {
            kiri: [2.8, 0.5],
            kanan: [2.8, 0.5],
            hadap: 0.35,
            kepala: [-0.05, 0.05, 0],
            mata: 1.35,
          },
          1,
        );
        const x = [0.15, 0.55, 0.95];
        const z = [0.6, -0.8, -2.3];
        x.forEach((a, i) => di(riak[i], a, 0.02, z[i], 1.25 - i * 0.1));
        lintasan.slice(0, 30).forEach((m, i) => {
          const k = i / 10;
          const n = Math.min(2, Math.floor(k));
          const f = k - n;
          const p = (q: number[]) =>
            q[n] + ((q[n + 1] ?? q[n] + (q[2] - q[1])) - q[n]) * f;
          di(m, p(x), 0.05 + Math.sin(f * Math.PI) * 0.45, p(z), 1);
        });
        di(pipih[0], 1.12, 0.42, -3, 1.3, 0.3, 0, 0.3);
      },
    ],
    [
      LEBAR,
      () => {
        di(batuDuduk, -0.55, T + 0.15, 2.9, 0.85);
        orang(
          aki,
          -0.55,
          {
            kiri: [0.6, 0.3],
            kanan: [1.7, 0.6],
            hadap: 0.45,
            kepala: [0, 0.1, 0],
            mata: 0.8,
          },
          0,
          3.1,
          T + 0.1,
        );
        duduk(aki);
        orang(
          asep,
          1.02,
          { ...KAGET, hadap: -0.2, kepala: [0, -0.25, 0] },
          0,
          3,
        );
        riak
          .slice(0, 4)
          .forEach((r, i) => di(r, 0.12 + i * 0.12, 0.02, 0.9 - i * 1.7, 1.1));
        lintasan.forEach((m, i) => {
          const k = i / 14;
          di(
            m,
            0.12 + k * 0.12,
            0.05 + Math.abs(Math.sin(k * Math.PI)) * 0.6,
            0.9 - k * 1.7,
            0.8,
          );
        });
      },
    ],
    [
      LEBAR,
      () => {
        di(batuDuduk, 0, T + 0.15, 2.9, 0.85);
        orang(
          aki,
          0,
          {
            kiri: [0.4, 0.3],
            kanan: [1.9, 0.35],
            hadap: 0,
            kepala: [0, 0, 0.05],
            mata: 0.8,
          },
          0.5,
          3.1,
          T + 0.1,
        );
        duduk(aki);
        pegang(pipih[0], aki, true, 0.03, 0.12, 0.08, 1.1, 0.4, 0, 0.2);
        orang(
          asep,
          -0.98,
          { ...KAGET, hadap: 0.5, kepala: [0, 0.1, 0] },
          0.5,
          2.7,
        );
        orang(
          kades,
          0.98,
          { ...KAGET, hadap: -0.5, kepala: [0, -0.1, 0] },
          0.5,
          2.7,
        );
      },
    ],
    // ======== S6 batu lebih tua ========
    [
      LEBAR,
      () => {
        orang(
          ujang,
          -0.52,
          {
            kiri: [0.2, 0.4],
            kanan: [2, -0.42],
            hadap: 0.4,
            kepala: [0.05, 0.05, 0.05],
            mata: 1.25,
          },
          0.1,
          3.4,
        );
        orang(
          asep,
          0.52,
          {
            kiri: [1.35, 0],
            kanan: [1.35, 0],
            hadap: -0.25,
            kepala: [0.05, -0.05, 0],
            mata: 1.2,
          },
          0,
          3.4,
        );
        di(batuMuka[2], 0.42, T + 0.84, 3.88, 0.62);
        orang(aki, 1.05, { hadap: 2.6 }, 0, 2.4);
      },
    ],
    [
      b(0, 2, 6, 1, 2),
      () => {
        tepi.visible = false;
        di(batuMuka[0], 0, 2.1, 1, 1.9, 0, -0.15, 0.2);
        deras.slice(0, 7).forEach((m, i) => {
          di(
            m,
            -0.75 + i * 0.25,
            3.35 + (i % 3) * 0.22,
            0.8,
            1.2,
            0,
            0,
            Math.PI / 2,
          );
        });
      },
    ],
    [
      b(0, 1.55, 5, 0, 1.5),
      () => {
        bawahAir = true;
        di(batuMuka[0], -0.35, 2.65, 0, 0.95, 0, 0, 0.25);
        di(batuMuka[1], 0.35, 1.6, 0.1, 0.95, 0, 0, -0.2);
        di(batuMuka[2], -0.2, 0.42, 0.3, 1.15);
        panah.forEach((p, i) =>
          di(
            p,
            i ? 0.62 : 0.5,
            i ? 0.88 : 2.3,
            0.3,
            0.24,
            Math.PI,
            0,
            i ? -0.9 : 0.7,
          ),
        );
      },
    ],
    [
      LEBAR,
      () => {
        orang(
          asep,
          -0.42,
          {
            kiri: [-0.5, 0.1],
            kanan: [-0.5, 0.1],
            hadap: 0.3,
            kepala: [0, 0.1, 0],
            mata: 1.6,
          },
          0.3,
          3.2,
        );
        di(batuMuka[2], -0.9, T + 0.62, 2.95, 0.68, 0, -0.2);
        orang(
          aki,
          0.62,
          { ...PINGGANG, hadap: -0.4, kepala: [0.08, -0.05, 0], mata: 1.05 },
          0.7,
          3.1,
        );
        basah = [-0.42];
      },
    ],
    [
      b(0, 1.45, 5.2, 3, 1.9),
      () => {
        orang(
          akiBotak,
          -0.42,
          {
            kiri: [0.2, 0.3],
            kanan: [2.9, -0.25],
            hadap: 0.1,
            kepala: [0.05, 0.05, 0.05],
            mata: 0.9,
          },
          0,
        );
        di(batuMuka[2], 0.55, T + 0.78, 3, 1, 0, -0.15);
        telapak(akiBotak, false, v);
        di(batuDuduk, 0.55, T + 0.15, 2.9, 0.72);
      },
    ],
    [
      b(0, 1.35, 5.2, 3, 1.8),
      () => {
        di(batuDuduk, -0.42, T + 0.12, 2.8, 0.75);
        orang(
          akiBotak,
          -0.42,
          {
            kiri: [0.5, 0.2],
            kanan: [0.8, 0.5],
            hadap: 0.15,
            kepala: [0.05, 0.12, 0.08],
            mata: 0.8,
          },
          0.2,
          3,
          T + 0.05,
        );
        duduk(akiBotak);
        di(batuAki, 0.5, T + 0.26, 3.2, 1, 0, -0.15);
      },
    ],
    // ======== S7 sampah pulang ========
    [
      DEKAT,
      () => {
        orang(
          asep,
          0.12,
          {
            kiri: [0.2, 0.5],
            kanan: [2, 0.6],
            hadap: 0.5,
            kepala: [0, 0.05, 0.05],
            mata: 0.8,
          },
          0,
        );
        orang(ujang, -0.78, { ...KAGET, hadap: 0.4 }, 0.8, 2.75);
        di(bungkus[0], 0.95, 1.5, 2, 1.3, -0.3, -0.3, -0.5);
      },
    ],
    [
      DEKAT,
      () => {
        orang(
          kades,
          -0.55,
          { kiri: [1.35, 0.05], kanan: [1.35, 0.05], hadap: 0.35, mata: 1.05 },
          0.9,
        );
        orang(
          asep,
          0.62,
          {
            kiri: [0.8, 0.6],
            kanan: [0.8, 0.6],
            hadap: -0.35,
            kepala: [0, -0.05, 0.1],
            mata: 1.35,
          },
          0.1,
        );
        di(paketAsep, -0.36, T + 0.62, 3.42, 1, 0, 0.25);
      },
    ],
    [
      b(0, 1.3, 5, 3, 2),
      () => {
        orang(
          asep,
          0,
          {
            kiri: [0.9, 0.45],
            kanan: [2.1, 0.2],
            hadap: 0,
            kepala: [0.05, 0.12, 0],
            mata: 1.6,
          },
          0.5,
          2.8,
        );
        di(paketBuka, 0, T, 3.45, 1.1);
        pegang(bungkus[0], asep, true, 0.02, 0.18, 0.1, 1.25, 0, -0.1, 0.15);
        deras
          .slice(0, 4)
          .forEach((m, i) =>
            di(
              m,
              v.x - 0.05 + i * 0.05,
              v.y - 0.1 - (i % 2) * 0.12,
              v.z + 0.12,
              0.17,
              0,
              0,
              Math.PI / 2,
            ),
          );
      },
    ],
    [
      b(0, 1, 6.4, 1.5, 2.5),
      () => {
        tepi.visible = false;
        sungai.airM.map = kotor;
        sungai.pantulan.visible = false;
        sungai.air.position.y = 0.22;
        di(jembatan, 0, 0.92, 0.6, 1);
        [...bungkus, ...kopi].forEach((g, i) =>
          di(
            g,
            -1.25 + ((i * 0.618) % 1) * 2.5,
            0.3 + (i % 4) * 0.12,
            1.1 + (i % 3) * 0.12,
            1.4,
            -0.35,
            Math.sin(i) * 0.4,
            i * 1.1,
          ),
        );
        ranting.forEach((g, i) =>
          di(
            g,
            -1.1 + i * 0.37,
            0.32 + (i % 2) * 0.16,
            1.35,
            1,
            0,
            i * 0.4,
            (i % 3) * 0.25,
          ),
        );
        orang(
          ujang,
          0,
          {
            kiri: [1.3, 0.5],
            kanan: [1.3, 0.5],
            hadap: 0,
            kepala: [0.28, 0, 0],
            mata: 1.2,
          },
          0.6,
          0.5,
          0.95,
        );
      },
    ],
    [
      DEKAT,
      () => {
        di(tong, 0.08, T, 3.15, 1.05);
        orang(
          asep,
          -0.62,
          {
            kiri: [0.2, 0.3],
            kanan: [1.75, 0.3],
            hadap: 0.45,
            kepala: [0.08, 0.1, 0],
            mata: 1,
          },
          0.1,
        );
        orang(
          kades,
          0.8,
          {
            kiri: [1.4, -0.12],
            kanan: [1.4, -0.12],
            hadap: -0.35,
            kepala: [0, -0.05, 0.05],
            mata: 0.9,
          },
          0.3,
          2.75,
        );
        di(bungkus[0], 0.02, T + 1.0, 3.2, 1.1, 0, 0, 0.5);
      },
    ],
    [
      LEBAR,
      () => {
        orang(
          siti,
          -0.7,
          {
            ...PINGGANG,
            kanan: [1.4, 0.4],
            hadap: 0.35,
            kepala: [0.05, 0.1, 0],
            mata: 0.7,
          },
          0.6,
        );
        orang(
          kades,
          0.55,
          {
            kiri: [0.5, 0.7],
            kanan: [2, -0.35],
            hadap: -0.1,
            kepala: [0.03, 0.3, 0.05],
            mata: 1.25,
          },
          0.1,
        );
        di(paketKades, -0.1, T, 3.65, 1);
        kopi.forEach((g, i) =>
          di(
            g,
            -0.1 + ((i % 6) - 2.5) * (i < 6 ? 0.09 : 0.3),
            T + (i < 6 ? 0.45 : 0.03),
            i < 6 ? 3.65 + (i % 2) * 0.1 : 4.15 + (i % 2) * 0.2,
            0.75,
            i < 6 ? -0.15 : -1.4,
            0,
            Math.sin(i * 2) * 0.4,
          ),
        );
      },
    ],
    // ======== S8 tebang pohon ========
    [
      b(0, 1.45, 7.4, 3, 2.6),
      () => {
        di(tunggul, 0.72, T, 2.75, 1);
        di(pohon, 0.5, T + 0.2, 2.2, 0.62, 0, 0, 1.4);
        orang(
          asep,
          0.35,
          {
            kiri: [0.4, 0.6],
            kanan: [1.5, 0.3],
            hadap: -0.1,
            kepala: [0, -0.1, 0],
            mata: 1.6,
          },
          0.3,
          3.4,
        );
        pegang(gergaji, asep, true, 0.02, 0, 0.08, 0.95, 0, 0, 0.35);
      },
    ],
    [
      DEKAT,
      () => {
        di(tunggul, -0.35, T, 2.9, 1);
        orang(
          asep,
          -0.35,
          {
            kiri: [0.2, 1.75],
            kanan: [0.2, 1.75],
            kepala: [0, 0.05, 0],
            mata: 1.05,
          },
          0,
          2.9,
          T + 0.28,
        );
        diKepala(burung.g, asep, 0.42, 0.75, -0.4);
        asep.lenganKi.rotation.z -= 0.35;
        orang(
          kades,
          0.92,
          { ...PINGGANG, hadap: -0.45, kepala: [0, -0.1, 0], mata: 0.8 },
          0.7,
          3.4,
        );
      },
    ],
    [
      DEKAT,
      () => {
        gelap = true;
        banjir(0.08);
        hujan.visible = true;
        di(tunggul, 0.1, T, 2.75, 1);
        orang(
          asep,
          0.1,
          {
            kiri: [1.2, 0.7],
            kanan: [1.2, 0.7],
            kepala: [0.1, 0, 0],
            pejam: true,
          },
          0.8,
          3,
          T,
        );
        duduk(asep, 0.35);
        longsor.forEach((m, i) =>
          di(
            m,
            -1.2 + ((i * 0.618) % 1) * 2.4,
            0.32 - (i % 3) * 0.1,
            1.75 + (i % 4) * 0.13,
            1,
          ),
        );
        orang(
          ujang,
          -0.95,
          { kiri: [0.2, 0.4], kanan: [2.2, 0.4], hadap: 0.5, mata: 1.3 },
          0.9,
          2.6,
        );
        awanGelap.forEach((s, i) => {
          di(s, -4 + ((i * 0.618) % 1) * 8, 7.5 + (i % 3), -9);
          s.scale.setScalar(4);
        });
      },
    ],
    [
      b(0, 1.55, 7.2, 3, 1.9),
      () => {
        tepi.visible = false;
        di(tanahPotong, 0, 0.12, 2.9, 1);
        di(pohon, 0.1, 0.55, 2.9, 0.68);
        akar.forEach((m) => di(m, 0.1, 0.58, 2.8, 0.85));
        orang(
          ujang,
          -0.88,
          {
            kiri: [0.1, 0.6],
            kanan: [1.6, 0.4],
            hadap: 0.35,
            kepala: [0, 0.08, 0],
            mata: 1.05,
          },
          0.6,
          3,
          0.6,
        );
        orang(
          asep,
          0.98,
          {
            kiri: [0.3, 0.4],
            kanan: [0.3, 0.4],
            hadap: -0.35,
            kepala: [-0.12, -0.05, 0.08],
            mata: 1.25,
          },
          0,
          3,
          0.6,
        );
      },
    ],
    [
      LEBAR,
      () => {
        bibit.forEach((g, i) =>
          di(g, -1.12 + (i % 5) * 0.56, T, i < 5 ? 3.85 : 4.35, 1.15, 0, i),
        );
        orang(
          asep,
          -0.45,
          {
            kiri: [0.1, 0.9],
            kanan: [2.5, 0.4],
            hadap: 0.2,
            kepala: [0, 0.05, 0],
            mata: 1,
          },
          0.8,
          3,
        );
        orang(
          kades,
          0.62,
          {
            kiri: [1, 0.3],
            kanan: [0.2, 0.4],
            hadap: -0.3,
            kepala: [0.12, -0.05, 0],
            mata: 0.9,
          },
          0,
          3,
        );
      },
    ],
    [
      b(0, 1.4, 5.2, 3, 2),
      () => {
        orang(asep, 0, { kepala: [0.38, 0, 0], mata: 1 }, 0, 2.9);
        diKepala(sarang, asep, 0.36, 1.1);
        const [x, y, z] = v.toArray();
        di(burung.g, x + 0.05, y + 0.08, z, 0.7, 0, -0.5);
        di(bibit[0], 0, T, 3.55, 1.2, 0, 0.3);
      },
    ],
  ];

  const sudut = PANEL.map(([s], i) => ({ mulai: i, dari: s, ke: s }));
  const { lensa, tataKamera } = buatKamera(sudut, Z_TERJUN - 3, PANEL.length);
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 210);

  /** Menata panel. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const n = Math.min(PANEL.length - 1, Math.floor(d));
    perlengkapan.forEach((o) => (o.visible = false));
    semuaTokoh.forEach((t) => (t.g.visible = false));
    [bawahAir, gelap, basah] = [false, false, null];
    tepi.visible = true;
    sungai.airM.map = bening;
    sungai.air.position.y = 0;
    sungai.pantulan.visible = true;
    burung.terbang(false);
    keringat(d, false, 0, 0, 0);
    PANEL[n][1]();
    if (n === 25)
      byur.forEach((m) =>
        di(
          m,
          0.1 + m.userData.x,
          0.05 + m.userData.y * 1.5,
          0.9 + m.userData.z,
          1.1,
        ),
      );
    if (basah)
      keringat(
        d,
        true,
        n === 25 ? -0.8 : basah[0],
        T + 1.45,
        n === 25 ? 3.1 : 3.2,
      );
    if (bawahAir) tepi.visible = false;
    atas.visible = !bawahAir;
    bawah.g.visible = bawahAir;
    bawah.tata(d + 3, false);
    sungai.tata(d + 2);
    const w = gelap
      ? {
          ...CAHAYA_ALAMI[0],
          kuat: CAHAYA_ALAMI[0].kuat * 0.55,
          isi: CAHAYA_ALAMI[0].isi * 0.85,
        }
      : CAHAYA_ALAMI[0];
    tataLangit(4, w, false);
    tataCahaya(w);
    kabut.color.setHex(bawahAir ? 0x4fb3bb : w.bawah);
    tataKamera(d, kamera);
  };
  return { scene, tata, kabut, lensa };
};
