import * as THREE from "three";
import { CAHAYA_ALAMI } from "./alami";
import { buatCahaya, buatLangit, kanvas } from "./alat";
import { bidik as b, buatKamera, type Sudut, taruh } from "./alat-adegan";
import {
  buatBulan,
  buatKeringat,
  duduk,
  type Gerak,
  pemain,
  telapak,
} from "./babak";
import {
  buatBalaiDesa,
  buatBon,
  buatBukuTerbuka,
  buatBukuTutup,
  buatMeja,
  buatStempel,
  cap,
  Z_DINDING,
} from "./balai-desa";
import { buatKit } from "./kit";
import { buatKursiKades, buatPeci } from "./kursi";
import { CAHAYA_MALAM } from "./latar-kolam";
import { buatMotor } from "./motor";

/** Papan cerita kompilasi "Asep Jadi Kades": detik ke-n menampilkan panel ke-n. */
export const JUMLAH_PANEL = 10;

export const buatSketsaKompilasi = () => {
  const kit = buatKit();
  const { scene, mesh } = kit;
  const { pendar, tataLangit } = buatLangit(scene, true);
  buatBalaiDesa(kit);
  const meja = buatMeja(kit);
  const { kursi } = buatKursiKades(kit);
  const peci = buatPeci(kit);
  const merah = buatStempel(kit, 0xe5483b);
  const hijau = buatStempel(kit, 0x2f8f2f);
  const tutup = buatBukuTutup(kit);
  const baris = (
    c: CanvasRenderingContext2D,
    isi: [string, number, number][],
  ) =>
    isi.forEach(([t, px, y]) => {
      c.font = `800 ${px}px "Baloo 2"`;
      c.fillText(t, 380, y);
    });
  const bukuAturan = buatBukuTerbuka(
    kit,
    (c) => {
      baris(c, [
        ["Aturan No. 4", 60, 110],
        ["KERBAU", 128, 330],
        ["DILARANG", 128, 460],
        ["MANDI", 128, 590],
      ]);
    },
    (c) => {
      baris(c, [
        ["Keputusan", 60, 110],
        ["Pak Kades Asep:", 60, 185],
      ]);
      cap(c, "BIARKAN", "#2f8f2f", 380, 500, 130);
    },
    true,
  );
  const bukuAkhir = buatBukuTerbuka(
    kit,
    (c) => {
      baris(c, [
        ["Halaman terakhir", 56, 110],
        ["PENYEBAB", 124, 400],
        ["ATURAN", 124, 530],
      ]);
    },
    (c) => {
      [
        "Lele",
        "Mancing",
        "Kerbau",
        "Boneka",
        "Sandal",
        "Kopi",
        "Padi",
        "Motor",
        "Ikan",
        "Senter",
      ].forEach((t, i) => {
        const y = 95 + i * 90;
        c.font = '700 50px "Baloo 2"';
        c.textAlign = "left";
        c.fillStyle = "#3a1c10";
        c.fillText(t, 90, y);
        c.font = '800 66px "Baloo 2"';
        c.fillStyle = "#d2352a";
        c.fillText("ASEP", 450, y);
      });
    },
    false,
  );
  const bon = buatBon(kit, 1.02, 2.6);
  const kertas = Array.from({ length: 14 }, (_, i) => {
    const m = mesh(
      new THREE.PlaneGeometry(0.2, 0.27),
      new THREE.MeshLambertMaterial({
        color: 0xfffdf4,
        side: THREE.DoubleSide,
      }),
      0,
      0,
      0,
    );
    m.userData.i = i;
    return m;
  });
  const { motor } = buatMotor(kit, 0xd8342c);
  scene.add(motor);
  const bulan = buatBulan(kit, pendar);
  const kunang = Array.from({ length: 60 }, (_, i) => {
    const s = pendar(i % 4 ? 0xd8ff5a : 0xfff27a, 0.24);
    scene.add(s);
    return s;
  });
  const hangat = new THREE.PointLight(0xe6ff9a, 0, 9, 1.3);
  hangat.position.set(0, 2.2, 4.6);
  scene.add(hangat);
  const seru = new THREE.Sprite(
    new THREE.SpriteMaterial({
      transparent: true,
      depthTest: false,
      map: kanvas(700, 220, (c) => {
        c.font = '800 150px "Baloo 2"';
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.lineJoin = "round";
        c.strokeStyle = "#3a1c10";
        c.lineWidth = 30;
        c.strokeText("BRUMMM!", 350, 118);
        c.fillStyle = "#ffd23f";
        c.fillText("BRUMMM!", 350, 118);
      }),
    }),
  );
  seru.scale.set(1.5, 0.47, 1);
  scene.add(seru);
  const keringat = buatKeringat(kit, 8);

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const ujang = pemain(kit, "ujang", 3.7);
  const kades = pemain(kit, "kades", 0.6);
  const siti = pemain(kit, "siti", 2.2);
  const aki = pemain(kit, "aki", 1.4);
  const semuaTokoh = [asep, ujang, kades, siti, aki];
  // Selama Asep menjabat, Pak Kades tidak berpeci
  kades.kepala.children.forEach((o) => {
    if (
      o instanceof THREE.Mesh &&
      o.geometry.type === "CylinderGeometry" &&
      Math.abs(o.geometry.parameters.radiusTop - 0.27) < 0.001
    )
      o.visible = false;
  });
  const PINGGANG = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] } as const;
  const mohon = { kiri: [1.35, -0.3], kanan: [1.35, -0.3] } as const;
  const g = (x: object): Gerak => [[-9, x as Gerak[0][1]]];
  const GERAK: Record<string, Gerak>[] = [
    // 0 pembuka
    {
      asep: g({
        kiri: [1, 0.2],
        kanan: [2.75, 0.25],
        kepala: [-0.08, 0, 0.05],
        mata: 1.05,
      }),
      kades: g({
        ...PINGGANG,
        hadap: 0.45,
        kepala: [0.05, 0.15, 0],
        mata: 0.6,
      }),
      ujang: g({
        hadap: -0.45,
        kiri: [1.2, 0.2],
        kepala: [0, -0.1, 0.1],
        mata: 1.2,
      }),
    },
    // 1 syarat Mang Ujang
    {
      asep: g({
        kiri: [0.9, 0.1],
        kanan: [1.1, 0.2],
        hadap: 0.25,
        kepala: [0.05, 0.3, 0.1],
        mata: 1.1,
      }),
      ujang: g({
        kiri: [1.25, 0.35],
        kanan: [0.1, 0.4],
        hadap: -0.4,
        kepala: [0.08, -0.1, 0],
        mata: 0.95,
      }),
      kades: g({
        kiri: [0.3, 0.3],
        kanan: [1.6, 0.35],
        hadap: 0.4,
        kepala: [0, 0.1, 0],
        mata: 1.35,
      }),
    },
    // 2 lele: Pak Kades memohon
    {
      asep: g({
        kiri: [1, 0.15],
        kanan: [2.3, 0.3],
        hadap: -0.2,
        kepala: [0.02, -0.25, 0],
        mata: 0.75,
      }),
      kades: g({ ...mohon, hadap: 0.5, kepala: [-0.1, 0.1, 0.12], mata: 1.35 }),
    },
    // 3 buku dan stempel
    {},
    // 4 Bu Siti melawan Mang Ujang
    {
      asep: g({
        kiri: [1, 0.15],
        kanan: [1.9, 0.3],
        hadap: 0,
        kepala: [0.05, 0.3, 0.08],
        mata: 1.25,
      }),
      ujang: g({ ...mohon, hadap: 0.5, kepala: [0, 0.05, 0.1], mata: 1.3 }),
      siti: g({
        ...PINGGANG,
        hadap: -0.45,
        kepala: [0.08, -0.1, 0],
        mata: 0.65,
      }),
    },
    // 5 motor Aki lewat
    {
      asep: g({
        kiri: [2.1, -0.35],
        kanan: [1.15, 0.1],
        hadap: 0,
        kepala: [0, -0.35, 0],
        mata: 1.65,
      }),
      ujang: g({
        kiri: [0.5, 1.2],
        kanan: [0.5, 1.2],
        hadap: -0.5,
        kepala: [0, -0.2, 0],
        mata: 1.4,
      }),
      aki: g({
        kiri: [1.3, 0.05],
        kanan: [1.3, 0.05],
        hadap: -1.35,
        kepala: [0, 1, 0],
        mata: 1.05,
      }),
    },
    // 6 malam kunang-kunang
    {
      asep: g({
        kiri: [0.8, 0.2],
        kanan: [1.7, 0.3],
        hadap: 0.1,
        kepala: [-0.28, 0.1, 0.1],
        mata: 1.3,
      }),
      ujang: g({ hadap: -0.25, kepala: [-0.25, -0.1, 0.05], mata: 1.05 }),
      kades: g({ hadap: 0.25, kepala: [-0.25, 0.05, 0], mata: 1.05 }),
    },
    // 7 halaman terakhir
    {},
    // 8 bon utang
    {
      asep: g({
        kiri: [2, -0.35],
        kanan: [2, -0.35],
        hadap: 0.35,
        kepala: [0.05, 0.15, 0],
        mata: 1.7,
      }),
      siti: g({
        kiri: [1.45, 0.15],
        kanan: [0.1, 0.9],
        hadap: -0.3,
        kepala: [0, -0.1, 0.06],
        mata: 0.9,
      }),
      kades: g({
        hadap: 0.35,
        kiri: [2, -0.35],
        kepala: [0, 0.1, -0.1],
        mata: 0.8,
      }),
    },
    // 9 kursi kosong
    {
      kades: g({
        kiri: [0.9, 0.75],
        kanan: [0.4, 0.3],
        hadap: 0.1,
        kepala: [0.05, 0, 0.1],
        mata: 1,
      }),
    },
  ];
  const BICARA = [
    "asep",
    "ujang",
    "kades",
    "",
    "ujang",
    "",
    "",
    "",
    "siti",
    "kades",
  ];
  const TOKOH: Record<string, typeof asep> = { asep, ujang, kades, siti, aki };

  const sudut: Sudut[] = [
    b(0, 1.25, 4.6, 3, 1.55),
    b(0.1, 1.25, 4.5, 3, 1.55),
    b(-0.35, 1.3, 3.7, 3, 1.5),
    b(0.12, 1.42, 1.95, 3.5, 1.75),
    b(0, 1.25, 4.6, 3, 1.55),
    b(0, 1.35, 4.8, 3, 1.5),
    b(0, 1.35, 4.8, 3, 1.4),
    b(0, 1.42, 1.85, 3.5, 1.7),
    b(0.2, 1.05, 5, 3, 1.75),
    b(0.1, 1.05, 4.6, 3, 1.35),
  ].map((s, i) => ({ mulai: i, dari: s, ke: s }));
  const { lensa, tataKamera } = buatKamera(sudut, Z_DINDING, JUMLAH_PANEL);
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 190);
  const v = new THREE.Vector3();

  /** Menata panel. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const n = Math.min(JUMLAH_PANEL - 1, Math.floor(d));
    const malam = n === 6;
    semuaTokoh.forEach((t) => {
      t.g.visible = false;
      t.g.rotation.set(0, 0, 0);
    });
    Object.entries(GERAK[n]).forEach(([nama, gerak]) =>
      TOKOH[nama].pose(
        1.1,
        gerak,
        BICARA[n] === nama ? 0.7 : 0,
        n === 1 && nama === "kades",
      ),
    );
    [
      peci,
      merah,
      hijau,
      tutup,
      bukuAturan,
      bukuAkhir,
      bon,
      motor,
      bulan,
      seru,
      ...kertas,
      ...kunang,
    ].forEach((o) => (o.visible = false));
    taruh(meja, 0, 0, 3.5);
    taruh(kursi, 0, 0, 2.6);
    kursi.scale.setScalar(1.12);
    kursi.rotation.set(0, 0, 0);
    hangat.intensity = malam ? 1.1 : 0;

    const duduki = () => {
      taruh(asep.g, 0, 0.2, 2.62);
      duduk(asep);
    };
    const peciAsep = () => {
      asep.g.updateMatrixWorld(true);
      asep.kepala.localToWorld(v.set(0, 0.36, -0.02));
      taruh(peci, v.x, v.y, v.z);
      peci.rotation.set(0, 0, 0.06);
      peci.scale.setScalar(1.12);
    };
    const diMeja = (stempelDiTangan?: THREE.Group) => {
      taruh(tutup, -0.72, 1.12, 3.5);
      tutup.rotation.set(-0.16, 0.3, 0);
      taruh(merah, 0.62, 0.82, 3.6);
      taruh(hijau, 0.94, 0.82, 3.6);
      merah.rotation.set(0, 0, 0);
      hijau.rotation.set(0, 0, 0);
      if (stempelDiTangan) {
        telapak(asep, true, v);
        taruh(stempelDiTangan, v.x, v.y - 0.1, v.z + 0.08);
      }
    };

    if (n === 0) {
      duduki();
      peciAsep();
      diMeja(merah);
      merah.position.y += 0.02;
      taruh(kades.g, -1.65, 0, 2.7);
      taruh(ujang.g, 1.65, 0, 2.7);
    } else if (n === 1) {
      duduki();
      peciAsep();
      diMeja();
      tutup.position.set(-0.62, 1.12, 3.55);
      tutup.rotation.set(-0.12, 0.2, 0);
      merah.position.x = 0.5;
      hijau.position.x = 0.82;
      taruh(ujang.g, 1.55, 0, 2.95);
      taruh(kades.g, -1.75, 0, 2.7);
    } else if (n === 2) {
      duduki();
      peciAsep();
      diMeja(merah);
      tutup.position.x = 0.62;
      hijau.position.x = 1;
      taruh(kades.g, -1.15, 0, 2.95);
    } else if (n === 3) {
      taruh(bukuAturan, 0, 1.38, 3.5);
      bukuAturan.rotation.set(-0.22, 0, 0);
      taruh(hijau, 0.52, 1.1, 3.8);
      hijau.rotation.set(1.25, 0, 0.16);
    } else if (n === 4) {
      duduki();
      peciAsep();
      diMeja(hijau);
      taruh(ujang.g, -1.6, 0, 2.9);
      taruh(siti.g, 1.6, 0, 2.9);
    } else if (n === 5) {
      duduki();
      peciAsep();
      diMeja(hijau);
      taruh(ujang.g, 1.25, 0, 2.6);
      taruh(motor, -3.1, 0.25, -2.4);
      motor.rotation.y = -Math.PI / 2;
      taruh(aki.g, -3.0, 0.62, -2.4);
      duduk(aki, 0.8);
      taruh(seru, -2.55, 2.55, 0.4);
      keringat(d, true, 0, 1.82, 2.75);
    } else if (malam) {
      duduki();
      peciAsep();
      diMeja();
      taruh(kades.g, -1.55, 0, 2.7);
      taruh(ujang.g, 1.55, 0, 2.7);
      bulan.visible = true;
      kunang.forEach((s, i) => {
        taruh(
          s,
          -3.6 + ((i * 0.618) % 1) * 7.2,
          0.9 + ((i * 0.5698) % 1) * 2.1,
          i % 3 ? 0.2 + ((i * 0.7548) % 1) * 2 : 3.6 + (i % 4) * 0.3,
        );
        s.scale.setScalar(0.16 + (i % 4) * 0.06);
      });
    } else if (n === 7) {
      taruh(bukuAkhir, 0, 1.38, 3.5);
      bukuAkhir.rotation.set(-0.22, 0, 0);
    } else if (n === 8) {
      taruh(meja, -1.2, 0, 1.5);
      taruh(kursi, -1.2, 0, 0.8);
      taruh(asep.g, -0.85, 0, 3);
      duduk(asep, 0);
      peciAsep();
      taruh(siti.g, 0.75, 0, 2.95);
      taruh(kades.g, 2.1, 0, 2.4);
      kades.g.rotation.y = -0.4;
      telapak(siti, false, v);
      taruh(bon, v.x, 1.03, v.z + 0.04);
    } else {
      taruh(meja, 0, 0, 1);
      taruh(kursi, 0.35, 0, 3.3);
      kursi.scale.setScalar(1.35);
      kursi.rotation.y = -0.12;
      taruh(kades.g, -0.85, 0, 2.9);
      taruh(peci, 1.3, 0.11, 3);
      peci.rotation.set(0.1, 0, 0.12);
      kertas.forEach((m, i) => {
        taruh(
          m,
          1 + ((i * 0.618) % 1) * 2.4,
          0.02 + (i % 3 ? 0 : 0.5 + (i % 4) * 0.4),
          1.6 + ((i * 0.7548) % 1) * 2.4,
        );
        m.rotation.set(i % 3 ? -Math.PI / 2 : -0.8, i % 3 ? 0 : i, i);
      });
    }
    if (n !== 5) keringat(d, n === 8, -0.85, 1.62, 3);

    const w = malam
      ? { ...CAHAYA_MALAM, kuat: 0.5, isi: 0.5 }
      : CAHAYA_ALAMI[0];
    tataLangit(d + 3, w, false);
    tataCahaya(w);
    kabut.color.setHex(w.bawah);
    tataKamera(d, kamera);
  };
  return { scene, tata, kabut, lensa };
};
