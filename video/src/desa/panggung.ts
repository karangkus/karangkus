import * as THREE from "three";
import {
  buatCahaya,
  buatLangit,
  halus,
  jepit,
  kanvas,
  muncul,
  SUASANA,
  type Bingkai,
  type Sudut,
} from "./alat";
import { buatKit } from "./kit";
import { buatLatarWarung, buatSandal, CERAH, Z_PAPAN } from "./latar-warung";
import { buatTokoh, type Pose } from "./tokoh";
import { Frasa, mulutPada, Selesai, T, TOTAL_DETIK } from "../waktu";

const Z_TOKOH = 3;
const SANDAL = [
  0xe5483b, 0x2b7fbd, 0xf2c230, 0x34a853, 0xe67e22, 0x8e44ad, 0x1abc9c,
];

export const buatPanggung = () => {
  const kit = buatKit();
  const { scene, M, MT, mesh, blendMesh } = kit;
  const { putih, pendar, tataLangit } = buatLangit(scene);

  const { papanLama, papanBaru, kayu, tataWarung } = buatLatarWarung(
    kit,
    pendar,
  );

  // ---- papan aturan (babak 2) ----
  const aturan = new THREE.Group();
  aturan.position.set(0, 0, 3.0);
  scene.add(aturan);
  mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8),
    kayu,
    0,
    0.75,
    -0.06,
    aturan,
  );
  const aturanTex = kanvas(640, 400, (c) => {
    c.fillStyle = "#fff6df";
    c.fillRect(0, 0, 640, 400);
    c.fillStyle = "#e5483b";
    c.fillRect(0, 0, 640, 190);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = '800 88px "Baloo 2"';
    c.fillStyle = "#fff";
    c.fillText("BOLEH", 320, 58);
    c.fillText("NGUTANG!", 320, 138);
    c.fillStyle = "#2a1408";
    c.font = '800 54px "Baloo 2"';
    c.fillText("JAMINANNYA:", 320, 236);
    c.font = '800 118px "Baloo 2"';
    c.fillText("SANDAL", 320, 328);
    c.strokeStyle = "#6b3216";
    c.lineWidth = 18;
    c.strokeRect(9, 9, 622, 382);
  });
  const tepiAturan = M(0x6b3216);
  const mukaAturan = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.69, 0.06), [
    tepiAturan,
    tepiAturan,
    tepiAturan,
    tepiAturan,
    new THREE.MeshBasicMaterial({ map: aturanTex }),
    tepiAturan,
  ]);
  mukaAturan.position.y = 1.2;
  mukaAturan.castShadow = true;
  aturan.add(mukaAturan);

  // ---- rak sandal (babak 3) ----
  const rak = new THREE.Group();
  rak.position.set(1.08, 0, 2.7);
  rak.scale.set(0.76, 1, 1);
  scene.add(rak);
  [0.32, 0.72, 1.12].forEach((y) => {
    const p = mesh(
      new THREE.BoxGeometry(1.5, 0.05, 0.34),
      MT(0xb88a52, "plank"),
      0,
      y,
      0,
      rak,
    );
    p.rotation.x = 0.28;
  });
  [-0.72, 0.72].forEach((x) =>
    mesh(
      new THREE.BoxGeometry(0.06, 1.3, 0.3),
      M(0x7a5a30),
      x,
      0.65,
      -0.03,
      rak,
    ),
  );
  const jajar = SANDAL.map((c, i) => {
    const s = buatSandal(kit, c);
    const baris = i < 3 ? 1.12 : i < 5 ? 0.72 : 0.32;
    const kolom = i < 3 ? (i - 1) * 0.45 : (((i - 3) % 2) - 0.5) * 0.55;
    s.position.set(kolom, baris + 0.12, 0.04);
    s.rotation.x = 1.0;
    s.scale.setScalar(1.25);
    rak.add(s);
    return s;
  });

  // ---- khayalan ikan sebesar motor ----
  const khayal = new THREE.Group();
  khayal.position.set(-0.3, 3.12, 3.1);
  scene.add(khayal);
  [
    [0, 0, 0.62],
    [0.55, -0.02, 0.5],
    [-0.55, -0.02, 0.5],
    [0.25, 0.25, 0.5],
    [-0.28, 0.22, 0.5],
    [0.1, -0.2, 0.5],
    [-0.05, -0.78, 0.1],
    [-0.12, -0.95, 0.06],
  ].forEach(([x, y, r]) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), putih);
    m.position.set(x, y, -0.3);
    m.scale.z = 0.2;
    khayal.add(m);
  });
  const lele = blendMesh("lele", null);
  (lele.material as THREE.MeshLambertMaterial) = new THREE.MeshLambertMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    color: 0xffffff,
    emissive: 0x3a4a55,
  });
  lele.rotation.set(0.25, Math.PI / 2, 0);
  lele.scale.setScalar(1.45);
  lele.position.z = 0.1;
  khayal.add(lele);

  // ---- latar komik saat Bu Siti marah ----
  const komik = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({
      map: kanvas(1024, 1024, (c) => {
        c.fillStyle = "#ff5a36";
        c.fillRect(0, 0, 1024, 1024);
        for (let i = 0; i < 44; i++) {
          const a = (i / 44) * Math.PI * 2;
          const l = 0.035 + ((i * 7) % 5) * 0.008;
          c.fillStyle = i % 2 ? "#ffb52e" : "#d92b2b";
          c.beginPath();
          c.moveTo(512 + Math.cos(a) * 12, 512 + Math.sin(a) * 12);
          c.lineTo(512 + Math.cos(a - l) * 800, 512 + Math.sin(a - l) * 800);
          c.lineTo(512 + Math.cos(a + l) * 800, 512 + Math.sin(a + l) * 800);
          c.fill();
        }
      }),
    }),
  );
  komik.position.set(0.5, 1.22, 1.2);
  scene.add(komik);

  // ---- konfeti penutup ----
  const konfeti = Array.from({ length: 90 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(0.07, 0.11),
      new THREE.MeshBasicMaterial({
        color: CERAH[i % 6],
        side: THREE.DoubleSide,
      }),
    );
    m.userData = {
      x: -1.9 + ((i * 0.618) % 1) * 3.8,
      z: 1.2 + ((i * 0.377) % 1) * 2.6,
      v: 0.9 + ((i * 0.731) % 1) * 0.7,
      t: ((i * 0.271) % 1) * 1.6,
    };
    scene.add(m);
    return m;
  });

  // ---- tokoh ----
  const asep = buatTokoh(kit, kit.CHIBI.asep, 1);
  const siti = buatTokoh(kit, kit.CHIBI.siti, 2.3);
  const ujang = buatTokoh(kit, kit.CHIBI.ujang, 3.7);
  [asep, siti, ujang].forEach((t) => {
    t.g.scale.setScalar(1.1);
    scene.add(t.g);
  });

  const tataCahaya = buatCahaya(scene);

  // ---- naskah gerak ----
  const babak2 = T("k1") + 0.3;
  const babak3 = T("k2") + 0.3;
  const reveal = T("s3");
  const gerakAsep: [number, Pose][] = [
    [0, { kanan: [0.3, 2.5], hadap: 0.35, kepala: [0, 0.1, -0.08] }],
    [
      Frasa("a1", 2),
      {
        kiri: [0.9, 0.1],
        kanan: [0.9, 0.1],
        hadap: 0.45,
        kepala: [0.12, 0, 0.12],
      },
    ],
    [T("s1") + 0.2, { hadap: 0.6, kepala: [0.15, 0, 0] }],
    [T("a2"), { kanan: [1.3, 0.3], hadap: 0.3 }],
    [Frasa("a2", 2), { kanan: [1.1, 0.5], kiri: [1.1, 0.5], hadap: 0.1 }],
    [
      Frasa("a2", 3),
      {
        kanan: [0.2, 1.75],
        kiri: [0.2, 1.75],
        hadap: 0,
        kepala: [-0.12, 0, 0],
      },
    ],
    [
      T("hening") + 0.1,
      { kanan: [0.1, 1.4], kiri: [0.1, 1.4], hadap: 0.3, kepala: [0, 0.35, 0] },
    ],
    [babak2, { hadap: 0.5 }],
    [
      T("a3"),
      {
        kanan: [0.8, 0.9],
        kiri: [0.3, 0.6],
        hadap: 0.25,
        kepala: [0, 0.1, 0.14],
      },
    ],
    [
      Frasa("a3", 1),
      {
        kanan: [0.5, 2.6],
        kiri: [0, 0.8],
        hadap: 0.1,
        kepala: [-0.1, 0, -0.1],
      },
    ],
    [babak3, { hadap: 0.55, kepala: [0.25, 0, 0] }],
    [
      T("a4"),
      {
        kanan: [0.7, 0.7],
        kiri: [0.7, 0.7],
        hadap: 0.2,
        kepala: [0.2, 0, 0.12],
      },
    ],
    [
      (T("a4") + Selesai("a4")) / 2,
      {
        kanan: [0.4, 1.5],
        kiri: [0, 0.3],
        hadap: 0.25,
        kepala: [0.08, 0.2, 0.1],
      },
    ],
    [reveal - 0.5, { hadap: 0.75, kepala: [-0.05, 0, 0] }],
    [Selesai("s3"), { kanan: [1.9, -0.45], hadap: 0.1, kepala: [0.3, 0, 0.1] }],
  ];
  const gerakSiti: [number, Pose][] = [
    [0, { hadap: -0.45 }],
    [
      T("s1"),
      {
        kiri: [0.1, 0.9],
        kanan: [0.1, 0.9],
        hadap: -0.3,
        kepala: [0, -0.1, 0.1],
      },
    ],
    [
      Frasa("s1", 1),
      {
        kiri: [1.5, 0.1],
        kanan: [0.1, 0.9],
        hadap: -0.35,
        kepala: [0.08, 0, -0.05],
      },
    ],
    [T("a2"), { kiri: [0.1, 0.9], kanan: [0.1, 0.9], hadap: -0.4 }],
    [
      T("hening") + 0.15,
      { kiri: [0.1, 0.9], kanan: [0.1, 0.9], hadap: 0, kepala: [0.1, 0, 0] },
    ],
    [babak2, { hadap: -0.15 }],
    [T("s2"), { kiri: [0.7, 1.25], hadap: -0.2, kepala: [0, -0.15, 0] }],
    [
      Frasa("s2", 1),
      {
        kiri: [0.7, 1.05],
        kanan: [0.8, 0.5],
        hadap: -0.05,
        kepala: [0.05, 0, -0.12],
      },
    ],
    [
      reveal,
      {
        kiri: [1.2, 0.5],
        kanan: [0.2, 1.7],
        hadap: -0.25,
        kepala: [0, -0.1, 0.1],
      },
    ],
    [
      Frasa("s3", 2),
      {
        kiri: [0.3, 1.8],
        kanan: [0.3, 1.8],
        hadap: 0,
        kepala: [-0.06, 0, -0.08],
      },
    ],
  ];
  const gerakUjang: [number, Pose][] = [
    [0, { hadap: -0.55 }],
    [T("u1"), { kiri: [1.1, 0.35], hadap: -0.5, kepala: [0.22, -0.15, 0] }],
    [T("a4"), { hadap: -0.5, kepala: [0, -0.1, 0.12] }],
    [reveal, { kiri: [1.9, -0.4], hadap: -0.6 }],
  ];

  // ---- kamera ----
  const tutup = Selesai("a4") + 0.2;
  const dekat = (x: number, jarak: number, y = 1.3): Bingkai => ({
    x,
    y,
    jarak,
  });
  const sudut: Sudut[] = [
    {
      mulai: 0,
      dari: dekat(0, 10.5, 1.9),
      ke: dekat(0.02, 6, 1.45),
      lama: 1.5,
    },
    {
      mulai: T("s1") - 0.1,
      dari: dekat(0.5, 5, 1.4),
      ke: dekat(0.55, 4.6, 1.4),
    },
    {
      mulai: T("a2") - 0.1,
      dari: dekat(-0.45, 5, 1.4),
      ke: dekat(-0.45, 4.7, 1.4),
    },
    {
      mulai: Frasa("a2", 3) - 0.1,
      dari: dekat(-0.05, 5.8, 1.75),
      ke: dekat(0.02, 6.6, 1.9),
      lama: 0.5,
    },
    {
      mulai: T("hening"),
      dari: dekat(0.62, 3.5, 1.3),
      ke: dekat(0.62, 2.7, 1.32),
    },
    {
      mulai: babak2,
      dari: dekat(0.1, 4.6, 1.35),
      ke: dekat(0.4, 5.6, 1.45),
      lama: 0.9,
    },
    {
      mulai: T("a3") - 0.1,
      dari: dekat(-0.35, 5.9, 1.45),
      ke: dekat(-0.38, 5.4, 1.42),
    },
    {
      mulai: babak3,
      dari: { x: -0.5, y: 0.5, jarak: 3.4, tinggi: 0.6 },
      ke: dekat(0.02, 5.9, 1.45),
      lama: 1.5,
    },
    {
      mulai: T("a4") - 0.1,
      dari: dekat(-0.55, 5, 1.4),
      ke: dekat(-0.5, 4.6, 1.4),
    },
    {
      mulai: tutup,
      dari: dekat(0.7, 4.6, 1.2),
      ke: dekat(0.06, 7.6, 1.75),
      lama: 1.3,
    },
  ];

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const b2 = d >= babak2 && d < babak3;
    const b3 = d >= babak3;
    const akhir = d >= tutup;
    const marah = d >= T("hening") - 0.1 && d < babak2;

    asep.g.position.set(
      b2 ? -0.98 : akhir ? -0.48 : b3 ? -0.62 : -0.55,
      0,
      akhir ? 3.25 : 3.05,
    );
    siti.g.position.set(b2 ? 0.98 : akhir ? 0.24 : 0.62, 0, akhir ? 2.75 : 3);
    ujang.g.position.set(akhir ? -1.12 : 0.62, 0, akhir ? 2.55 : 3.1);
    // Saat satu tokoh disorot, lawan bicaranya disembunyikan supaya tidak ada yang terpotong di tepi.
    const antara = (a: number, b: number) => d >= a && d < b;
    const sorotAsep =
      antara(T("a2") - 0.1, Frasa("a2", 3) - 0.1) ||
      antara(T("a3") - 0.1, babak3);
    const sorotSiti =
      antara(T("s1") - 0.1, T("a2") - 0.1) || antara(babak2, T("a3") - 0.1);
    siti.g.visible = (!b3 || akhir) && !sorotAsep;
    ujang.g.visible = b3 && !antara(T("a4") - 0.1, tutup);
    // Loncat kecil saat menyebut "segede motor".
    const l = jepit((d - Frasa("a2", 3)) / 0.4);
    asep.g.position.y = Math.sin(Math.PI * l) * 0.14;
    asep.g.visible = !marah && !sorotSiti;
    asep.nyeker(b3);

    asep.pose(d, gerakAsep, mulutPada("asep", d));
    siti.pose(d, gerakSiti, mulutPada("siti", d), marah);
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));

    const kh = muncul(d, Frasa("a2", 3)) * (d < T("hening") ? 1 : 0);
    khayal.visible = kh > 0;
    khayal.scale.setScalar(Math.max(0.001, kh * 0.88));
    lele.rotation.z = Math.sin(d * 9) * 0.08;

    komik.visible = d >= T("hening") && d < babak2;
    komik.rotation.z = d * 0.25;
    // Getar kecil karena menahan marah
    if (komik.visible) siti.g.position.x += Math.sin(d * 70) * 0.006;

    const at = muncul(d, babak2 + 0.55);
    aturan.visible = b2 && at > 0;
    aturan.scale.setScalar(Math.max(0.001, at));

    rak.visible = akhir;
    jajar.forEach((s, i) => {
      s.scale.setScalar(
        Math.max(0.001, muncul(d, tutup + i * 0.07, 0.25) * 1.25),
      );
    });
    papanLama.visible = !akhir;
    papanBaru.visible = akhir;
    papanBaru.scale.setScalar(
      akhir ? 0.7 + 0.3 * muncul(d, tutup + 0.35, 0.4) : 1,
    );

    // Suasana hari
    const w = SUASANA[b3 ? 2 : b2 ? 1 : 0];
    tataLangit(d, w, b3);
    tataCahaya(w);
    tataWarung(d, w.lampu, akhir);
    konfeti.forEach((m, i) => {
      const u = d - tutup - 0.5 - m.userData.t;
      m.visible = u > 0;
      const y = 4.6 - ((u * m.userData.v) % 4.6);
      m.position.set(
        m.userData.x + Math.sin(u * 2.4 + i) * 0.14,
        y,
        m.userData.z,
      );
      m.rotation.set(u * 4 + i, u * 3, i);
    });

    // Kamera digeser ke samping sehingga garis kamera -> tokoh selalu berujung di
    // tengah warung: papan nama tetap utuh siapa pun yang sedang disorot.
    const i = sudut.findLastIndex((x) => d >= x.mulai);
    const s = sudut[Math.max(0, i)];
    const batas = sudut[i + 1]?.mulai ?? TOTAL_DETIK;
    const k = halus((d - s.mulai) / (s.lama ?? batas - s.mulai));
    const c = (a: number, b: number) => a + (b - a) * k;
    const x = c(s.dari.x, s.ke.x);
    const y = c(s.dari.y, s.ke.y);
    const jarak = c(s.dari.jarak, s.ke.jarak);
    const kedalaman = Z_TOKOH - Z_PAPAN;
    kamera.position.set(
      (x * (jarak + kedalaman)) / kedalaman,
      c(s.dari.tinggi ?? 1.4, s.ke.tinggi ?? 1.4),
      Z_TOKOH + jarak,
    );
    kamera.lookAt(x, y, Z_TOKOH);
  };
  return { scene, tata };
};
