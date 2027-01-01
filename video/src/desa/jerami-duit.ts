import * as THREE from "three";
import { CAHAYA_ALAMI } from "./alami";
import { buatCahaya, buatLangit, halus, jepit, kanvas } from "./alat";
import {
  bidik as b,
  buatCipratan,
  buatKamera,
  buatPapan,
  langkah,
  loncat,
  tulis,
} from "./alat-adegan";
import { buatAsap, type Gerak, pemain, telapak } from "./babak";
import { buatKit } from "./kit";
import {
  buatLatarSawah,
  buatPematangLebar,
  type Rumpun,
  Z_SAUNG_SAWAH,
} from "./latar-sawah";
import { buatGunungJerami } from "./perlengkapan";
import type { Pose } from "./tokoh";
import { EP17 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP17;
export const WAKTU_JERAMI = {
  denda: Frasa("e17s1", 1),
  sampah: T("e17a1") - 0.1,
  duit: T("e17s2") - 0.1,
  jelas: T("e17u1") - 0.1,
  hilang: Frasa("e17u1", 1),
  bayang: T("e17duit") - 0.05,
  panik: T("e17a2") - 0.1,
  kompos: T("e17u2") - 0.1,
  tumpuk: T("e17kompos") - 0.05,
  siram: T("e17kompos") + 1,
  tutup: T("e17kompos") + 2,
  sudah: T("e17a3") - 0.1,
  baru: T("e17u3") - 0.1,
  tambah: T("e17a4") - 0.1,
  iya: T("e17u4") - 0.1,
  besok: T("e17p1") + 0.45,
  polos: T("e17a5") - 0.1,
  akhir: T("e17s4") - 0.1,
  habis: Selesai("e17s4"),
};
const W = WAKTU_JERAMI;

export const buatJeramiDuit = () => {
  const kit = buatKit();
  const { scene, M, MT, mesh } = kit;
  const { pendar, tataLangit } = buatLangit(scene, true);
  const latar = buatLatarSawah(kit);
  buatPematangLebar(kit, latar);
  latar.tataJauh(1);
  // Sawah yang baru dipanen: tunggul pendek berjajar
  latar.ladang(
    Array.from(
      { length: 46 * 6 },
      (_, i): Rumpun => ({
        x: -10.4 + (i % 46) * 0.46 + ((i * 7) % 5) * 0.03,
        z: 1.2 - Math.floor(i / 46) * 0.55,
        model: 0,
        skala: 0.42 + ((i * 13) % 7) * 0.02,
        putar: i * 1.7,
        warna: 0xd8b45a,
      }),
    ),
  );

  // ---- jerami, papan larangan, korek ----
  const gunung = buatGunungJerami(kit, 0.72, 0.95);
  const gunungBesar = buatGunungJerami(kit, 1.35, 1.75);
  const papan = buatPapan(kit, (c) => {
    tulis(c, "DILARANG", 150, 165, "#d9342b");
    tulis(c, "BAKAR JERAMI", 330, 125, "#4a2a14");
    c.fillStyle = "#d9342b";
    c.fillRect(150, 450, 724, 170);
    tulis(c, "DENDA!", 545, 140, "#fff6df");
  });
  const korek = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.24, 8),
    M(0xe6c78c),
    0,
    0.12,
    0,
    korek,
  );
  mesh(new THREE.SphereGeometry(0.02, 10, 8), M(0x8a2a1a), 0, 0.25, 0, korek);
  scene.add(korek);
  const buatLidah = (warna: number, r: number, t: number) => {
    const g = new THREE.ConeGeometry(r, t, 18, 6);
    g.translate(0, t / 2, 0);
    const m = new THREE.Mesh(
      g,
      new THREE.MeshBasicMaterial({
        color: warna,
        transparent: true,
        opacity: 0.92,
      }),
    );
    scene.add(m);
    return m;
  };
  const apiKorek = [
    buatLidah(0xff8a1e, 0.045, 0.16),
    buatLidah(0xffe27a, 0.024, 0.1),
  ];
  const cahayaKorek = pendar(0xffa53c, 0.42);
  scene.add(cahayaKorek);

  // ---- bayangan: setumpuk uang mainan yang terbakar ----
  const uangTex = kanvas(512, 256, (c) => {
    c.fillStyle = "#7cc47a";
    c.fillRect(0, 0, 512, 256);
    c.strokeStyle = "#e9f7dc";
    c.lineWidth = 14;
    c.strokeRect(20, 20, 472, 216);
    c.fillStyle = "#e9f7dc";
    c.beginPath();
    c.arc(256, 128, 74, 0, 7);
    c.fill();
    c.fillStyle = "#3f8a47";
    c.font = '800 92px "Baloo 2"';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("Rp", 256, 136);
  });
  const uang = Array.from({ length: 34 }, () => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.21, 0.012),
      new THREE.MeshLambertMaterial({ map: uangTex, transparent: true }),
    );
    m.castShadow = true;
    scene.add(m);
    return m;
  });
  const api = Array.from({ length: 16 }, (_, i) =>
    buatLidah(
      [0xff6a1a, 0xff9a2a, 0xffd34d][i % 3],
      0.17 - (i % 3) * 0.035,
      0.75 - (i % 3) * 0.17,
    ),
  );
  const cahayaApi = pendar(0xff8a2a, 3.4);
  scene.add(cahayaApi);
  const asap = buatAsap(kit, 14, 0x6a625c);

  // ---- kompos ----
  const gembor = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.15, 0.17, 0.3, 24),
    M(0x3f8fd0),
    0,
    0,
    0,
    gembor,
  );
  const corong = mesh(
    new THREE.CylinderGeometry(0.025, 0.035, 0.36, 12),
    M(0x3f8fd0),
    -0.27,
    0.06,
    0,
    gembor,
  );
  corong.rotation.z = 0.95;
  mesh(
    new THREE.SphereGeometry(0.06, 14, 10),
    M(0x9ccbf0),
    -0.42,
    0.17,
    0,
    gembor,
  ).scale.set(0.6, 1, 1);
  mesh(
    new THREE.TorusGeometry(0.13, 0.018, 8, 24, Math.PI),
    M(0x2f6fa8),
    0.06,
    0.15,
    0,
    gembor,
  );
  scene.add(gembor);
  const tetes = buatCipratan(
    scene,
    new THREE.MeshBasicMaterial({ color: 0xbfeaff }),
    [
      [W.siram + 0.1, 0, 1.1, 0.5],
      [W.siram + 0.35, 0.2, 1.1, 0.5],
      [W.siram + 0.6, -0.15, 1.1, 0.5],
    ],
    2.6,
  );
  const terpal = mesh(
    new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2),
    M(0x3f7fc0),
    0,
    0,
    2.6,
  );
  {
    // Kerutan kain supaya tidak seperti bola
    const p = terpal.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i));
      const y = p.getY(i);
      const k =
        1 + (1 - y) * 0.07 * Math.sin(a * 13) + 0.03 * Math.sin(a * 5 + y * 9);
      p.setXYZ(
        i,
        p.getX(i) * k,
        y * (1 + 0.05 * Math.sin(a * 3)),
        p.getZ(i) * k,
      );
    }
    terpal.geometry.computeVertexNormals();
  }
  const batu = [-0.62, -0.2, 0.25, 0.66].map((x, i) =>
    mesh(
      new THREE.IcosahedronGeometry(0.1, 1),
      M(0x9a948a),
      x,
      0.05,
      3.22 - Math.abs(x) * 0.25 + i * 0.01,
    ),
  );

  // ---- kursi warung yang ikut ditumpuk ----
  const buatKursi = (warna: number) => {
    const g = new THREE.Group();
    const kayu = MT(warna, "plank");
    mesh(new THREE.BoxGeometry(0.46, 0.06, 0.42), kayu, 0, 0.42, 0, g);
    [-0.19, 0.19].forEach((x) => {
      [-0.17, 0.17].forEach((z) =>
        mesh(new THREE.BoxGeometry(0.05, 0.42, 0.05), kayu, x, 0.21, z, g),
      );
      mesh(new THREE.BoxGeometry(0.05, 0.5, 0.05), kayu, x, 0.68, -0.17, g);
    });
    [0.62, 0.8].forEach((y) =>
      mesh(new THREE.BoxGeometry(0.42, 0.08, 0.03), kayu, 0, y, -0.17, g),
    );
    scene.add(g);
    return g;
  };
  const kursi = [0xe07a3c, 0xc9583c, 0xe0a03c, 0xb5713c, 0xd8893c].map(
    buatKursi,
  );
  const TANCAP = [
    [0, 1.42, 2.6, 0.15, 0.2, -0.2],
    [-0.72, 0.72, 3, 0.5, 0.5, 0.75],
    [0.76, 0.66, 3, 0.4, -0.5, -0.8],
    [-0.3, 0.52, 3.42, 1.1, 0.2, 0.3],
    [0.42, 1.05, 3.02, 0.7, -0.3, -0.5],
  ];

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const siti = pemain(kit, "siti", 2.3);
  const ujang = pemain(kit, "ujang", 3.7);
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const gerakAsep: Gerak = [
    [0, { kiri: [1.05, 0.4], hadap: 0.45, kepala: [0.05, 0.15, 0], mata: 1.5 }],
    [
      W.sampah,
      {
        kiri: [1.05, 0.4],
        kanan: [0.7, 1.1],
        hadap: 0.45,
        kepala: [0, 0.15, 0.12],
        mata: 1.05,
      },
    ],
    [
      W.duit,
      { kiri: [1.05, 0.4], hadap: 0.45, kepala: [0, 0.15, 0], mata: 1.35 },
    ],
    [W.jelas, { hadap: 0.4, kepala: [0.05, 0.15, 0.05], mata: 1.05 }],
    [
      W.bayang,
      {
        kiri: [2, -0.4],
        kanan: [2, -0.4],
        hadap: 0.6,
        kepala: [0, 0.1, 0],
        mata: 1.65,
      },
    ],
    [
      W.panik,
      {
        kiri: [2.3, -0.3],
        kanan: [2.3, -0.3],
        hadap: 0.35,
        kepala: [-0.05, 0.1, 0],
        mata: 1.5,
      },
    ],
    [W.kompos, { hadap: 0.4, kepala: [0.08, 0.15, 0.05], mata: 1.05 }],
    [
      W.tumpuk,
      { kiri: [1.4, 0], kanan: [1.4, 0], hadap: 0.75, kepala: [0.1, 0.1, 0] },
    ],
    [
      W.sudah,
      {
        kiri: [1.2, 0.1],
        kanan: [0.3, 0.3],
        hadap: 0.3,
        kepala: [0.25, 0.2, 0],
        mata: 1.35,
      },
    ],
    [W.baru, { hadap: 0.4, kepala: [0.1, 0.15, 0], mata: 0.85 }],
    [
      W.tambah,
      {
        kanan: [1.95, -0.4],
        kiri: [0.6, -0.1],
        hadap: 0.2,
        kepala: [-0.05, 0, 0.12],
        mata: 0.75,
      },
    ],
    [
      W.iya,
      {
        kiri: [1.4, -0.15],
        kanan: [1.4, -0.15],
        hadap: 0.1,
        kepala: [0.1, 0, 0.08],
        mata: 0.55,
      },
    ],
    [
      W.besok,
      { ...PINGGANG, hadap: 0.15, kepala: [-0.08, 0, 0.08], mata: 0.8 },
    ],
    [
      W.polos,
      {
        kiri: [1.35, 0.5],
        kanan: [0.1, 0.9],
        hadap: 0.35,
        kepala: [0, 0.15, 0.12],
        mata: 1.05,
      },
    ],
    [
      W.akhir,
      {
        kiri: [0.8, 0.9],
        kanan: [0.8, 0.9],
        hadap: 0.3,
        kepala: [-0.1, 0.1, 0],
        mata: 1.65,
      },
    ],
  ];
  const gerakSiti: Gerak = [
    [
      0,
      {
        kanan: [1.55, 0.05],
        kiri: [0.1, 0.9],
        hadap: -0.45,
        kepala: [0.03, -0.1, 0],
        mata: 1.25,
      },
    ],
    [
      W.denda,
      {
        kanan: [2.2, 0.5],
        kiri: [0.1, 0.9],
        hadap: -0.4,
        kepala: [0.06, -0.1, 0],
        mata: 1.1,
      },
    ],
    [
      W.sampah,
      { ...PINGGANG, hadap: -0.4, kepala: [0.03, -0.1, 0], mata: 0.8 },
    ],
    [
      W.duit,
      {
        ...PINGGANG,
        kanan: [1.2, 0.2],
        hadap: -0.35,
        kepala: [0.05, -0.1, 0],
        mata: 1.25,
      },
    ],
    [
      W.besok,
      {
        kiri: [1.3, 0.6],
        kanan: [1.3, 0.6],
        hadap: -0.3,
        kepala: [0, -0.1, 0],
        mata: 1.35,
      },
    ],
    [
      W.polos,
      { ...PINGGANG, hadap: -0.25, kepala: [-0.05, -0.05, 0], mata: 1.6 },
    ],
    [
      W.akhir,
      {
        kanan: [1.6, 0.05],
        kiri: [2.6, 0.4],
        hadap: -0.4,
        kepala: [0.05, -0.1, 0],
        mata: 1.35,
      },
    ],
  ];
  const gerakUjang: Gerak = [
    [0, { hadap: -0.35 }],
    [
      W.jelas,
      {
        ...PINGGANG,
        kanan: [1.15, 0.2],
        hadap: -0.35,
        kepala: [0.05, -0.1, 0.05],
      },
    ],
    [
      W.hilang,
      {
        ...PINGGANG,
        kiri: [2.3, 0.35],
        hadap: -0.25,
        kepala: [-0.05, -0.05, -0.05],
        mata: 0.9,
      },
    ],
    [
      W.kompos,
      { ...PINGGANG, kanan: [1.3, 0.3], hadap: -0.35, kepala: [0, -0.1, 0.05] },
    ],
    [
      Frasa("e17u2", 1),
      {
        ...PINGGANG,
        kiri: [1.5, 0.3],
        hadap: -0.3,
        kepala: [0, -0.1, -0.05],
        mata: 1.05,
      },
    ],
    [
      W.tumpuk,
      {
        kiri: [1.2, 0.1],
        kanan: [1.2, 0.1],
        hadap: -0.7,
        kepala: [0.1, -0.1, 0],
      },
    ],
    [
      W.siram,
      {
        kiri: [1.05, 0.1],
        kanan: [1.15, 0],
        hadap: -0.75,
        kepala: [0.1, -0.1, 0],
      },
    ],
    [W.sudah, { ...PINGGANG, hadap: -0.35, kepala: [0, -0.1, 0], mata: 0.85 }],
    [W.baru, { ...PINGGANG, hadap: -0.4, kepala: [0.03, -0.1, 0], mata: 0.55 }],
    [W.tambah, { ...PINGGANG, hadap: -0.35, kepala: [0, -0.1, 0.05], mata: 1 }],
    [
      W.iya,
      {
        ...PINGGANG,
        kiri: [2.05, -0.4],
        hadap: -0.25,
        kepala: [0.05, 0, 0.14],
        mata: 0.8,
      },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.65, 7.8), ke: b(0, 1.5, 6.4), lama: 0.9 },
      { mulai: W.sampah, dari: b(0, 1.45, 6.3), ke: b(0, 1.42, 5.8) },
      { mulai: W.jelas, dari: b(0, 1.45, 6.2), ke: b(0, 1.42, 5.8) },
      { mulai: W.bayang, dari: b(0, 1.35, 6.6), ke: b(0, 1.25, 5.9) },
      { mulai: W.panik, dari: b(0, 1.42, 5.9), ke: b(0, 1.42, 5.6) },
      { mulai: W.tumpuk, dari: b(0, 1.45, 7.6), ke: b(0, 1.4, 7.2) },
      { mulai: W.sudah, dari: b(0, 1.4, 6.2), ke: b(0, 1.38, 5.8) },
      { mulai: W.tambah, dari: b(-0.45, 1.42, 4.6), ke: b(-0.5, 1.42, 4) },
      { mulai: W.iya, dari: b(0, 1.42, 5.8), ke: b(0, 1.42, 5.5) },
      { mulai: W.besok, dari: b(0, 1.8, 8.6), ke: b(0, 1.6, 7.4), lama: 1.4 },
      { mulai: W.akhir, dari: b(0, 1.55, 6.9), ke: b(0, 1.75, 8.4), lama: 1.8 },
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
    const montase = antara(W.tumpuk, W.sudah);
    const esok = d >= W.besok;
    const bayang = antara(W.bayang, W.panik);
    asep.pose(d, gerakAsep, mulutPada("asep", d));
    siti.pose(d, gerakSiti, mulutPada("siti", d), true);
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));
    siti.g.visible = d < W.jelas || esok;
    ujang.g.visible =
      antara(W.jelas, W.bayang) ||
      (antara(W.panik, W.besok) && !antara(W.tambah, W.iya));
    const lebar = esok ? 1 : montase ? 1 : 0.68;
    asep.g.position.set(-lebar, 0, esok ? 3.5 : 3.05);
    siti.g.position.set(
      esok ? 1 : 0.7,
      loncat(d, 0.02, 0.12, 0.35) + (esok ? loncat(d, W.akhir, 0.16, 0.35) : 0),
      esok ? 3.5 : 3.05,
    );
    ujang.g.position.set(lebar - (montase ? 0.05 : 0.14), 0, 3.05);
    [asep, siti, ujang].forEach((t) => langkah(t, d, 0));
    if (bayang) asep.g.position.set(-0.78, 0, 3.1);

    // ---- jerami ----
    gunung.visible = !esok && !bayang && d < W.tutup + 0.45;
    gunung.position.set(0, 0, montase ? 2.6 : 2.05);
    const naik = montase
      ? 0.35 + 0.65 * jepit(Math.floor(((d - W.tumpuk) / 0.9) * 4 + 1) / 4)
      : 1;
    gunung.scale.set(montase ? 0.95 : 0.9, naik * 0.95, 0.9);
    gunungBesar.visible = esok;
    gunungBesar.position.set(0, 0, 2.3);
    papan.visible = d < W.jelas;
    papan.position.set(0, 0.86, 1.15);
    papan.scale.setScalar(0.95);

    // ---- korek ----
    telapak(asep, false, v);
    const nyala = d < W.duit;
    korek.visible = d < W.jelas;
    korek.position.set(v.x, v.y, v.z + 0.05);
    korek.rotation.z = 0.15;
    const ux = v.x - 0.04;
    const uy = v.y + 0.25;
    apiKorek.forEach((m, i) => {
      m.visible = nyala;
      m.position.set(ux, uy, v.z + 0.05 + i * 0.03);
      m.scale.set(
        1 + Math.sin(d * 17 + i) * 0.12,
        1 + Math.sin(d * 23 + i * 2) * 0.2,
        1,
      );
    });
    cahayaKorek.visible = nyala;
    cahayaKorek.position.set(ux, uy + 0.07, v.z + 0.08);

    // ---- uang terbakar ----
    const u = jepit((d - W.bayang) / (W.panik - W.bayang));
    uang.forEach((m, i) => {
      m.visible = bayang;
      const terbang = i % 3 === 0;
      const f = (d * 0.55 + i * 0.137) % 1;
      const a = i * 2.399;
      const s = Math.sqrt((i + 1) / 34) * 0.55;
      if (terbang) {
        m.position.set(
          0.25 + Math.sin(a + d * 2) * 0.45,
          0.7 + f * 1.9,
          2.75 + Math.cos(a) * 0.2,
        );
        m.rotation.set(d * 3 + i, d * 2, i);
      } else {
        m.position.set(
          0.25 + Math.cos(a) * s,
          0.08 + (1 - s / 0.6) * 0.62,
          2.7 + Math.sin(a) * s * 0.7,
        );
        m.rotation.set(
          -0.9 + Math.sin(i) * 0.4,
          Math.sin(i * 3) * 0.6,
          i * 1.3,
        );
      }
      const hangus = terbang ? f : u * 0.7;
      const bahan = m.material as THREE.MeshLambertMaterial;
      bahan.color.setRGB(
        1 - hangus * 0.75,
        1 - hangus * 0.85,
        1 - hangus * 0.85,
      );
      bahan.opacity = terbang ? 1 - f * f : 1;
    });
    const besar = halus((d - W.bayang) / 0.5);
    api.forEach((m, i) => {
      m.visible = bayang;
      const a = i * 2.399;
      const s = Math.sqrt(i / 16) * 0.55;
      m.position.set(
        0.25 + Math.cos(a) * s,
        0.05,
        2.78 + Math.sin(a) * s * 0.5 + (i % 3) * 0.05,
      );
      m.rotation.z = Math.sin(d * 7 + i) * 0.14;
      m.scale.set(
        1.05,
        besar * (1.15 - s * 0.6 + Math.sin(d * 13 + i * 2.1) * 0.24),
        1.05,
      );
      (m.material as THREE.MeshBasicMaterial).opacity = 0.72;
    });
    cahayaApi.visible = bayang;
    cahayaApi.position.set(0.25, 0.7, 2.9);
    cahayaApi.material.opacity = 0.5 + Math.sin(d * 15) * 0.08;
    asap.forEach((s, i) => {
      const f = (d * 0.4 + i * 0.071) % 1;
      s.visible = bayang;
      s.position.set(
        0.25 + Math.sin(i * 2.4 + f * 3) * 0.35,
        0.9 + f * 2.4,
        2.45,
      );
      s.scale.setScalar(0.5 + f * 1.1);
      s.material.opacity = Math.sin(Math.PI * f) * 0.5 * besar;
    });

    // ---- montase kompos ----
    gembor.visible = antara(W.siram, W.tutup);
    telapak(ujang, true, v);
    gembor.position.set(v.x - 0.16, v.y + 0.02, v.z + 0.1);
    gembor.rotation.z = 0.35 + Math.sin(d * 6) * 0.05;
    tetes(d);
    const tutup = halus((d - W.tutup) / 0.45);
    terpal.visible = d >= W.tutup && !esok;
    terpal.position.set(0, (1 - tutup) * 1.5, montase ? 2.6 : 2.05);
    terpal.scale.set(0.86, 0.96, 0.76);
    batu.forEach((m, i) => {
      m.visible = d >= W.tutup + 0.5 + i * 0.06 && montase;
    });

    // ---- kursi ----
    kursi.forEach((g, i) => {
      g.visible = esok;
      const [x, y, z, rx, ry, rz] = TANCAP[i];
      g.position.set(x, y, z);
      g.rotation.set(rx, ry, rz);
      g.scale.setScalar(1.05);
    });

    latar.airTex.offset.set(d * 0.004, d * 0.003);
    latar.pantulan.tata(d, 0.6);
    tataLangit(d, CAHAYA_ALAMI[0], false);
    tataCahaya(CAHAYA_ALAMI[0]);
    latar.angin.waktu.value = d;
    tataKamera(d, kamera, bayang ? 0.012 : 0);
  };
  return { scene, tata, kabut, lensa };
};
