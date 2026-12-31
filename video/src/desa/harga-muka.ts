import * as THREE from "three";
import { CAHAYA_ALAMI } from "./alami";
import { buatCahaya, buatLangit, halus, kanvas } from "./alat";
import {
  bidik as b,
  buatKamera,
  buatPapan,
  loncat,
  taruh,
  tulis,
} from "./alat-adegan";
import { type Gerak, pemain, telapak } from "./babak";
import { buatKit } from "./kit";
import { buatLatarWarung, Z_PAPAN } from "./latar-warung";
import { buatSeringai } from "./perlengkapan";
import type { Pose } from "./tokoh";
import { EP22 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP22;
export const WAKTU_HARGA = {
  lima: Frasa("e22s1", 1) - 0.1,
  mahal: T("e22a2") - 0.1,
  aturan: T("e22s2") - 0.1,
  senyum: T("e22senyum") - 0.05,
  dua: T("e22s3") - 0.1,
  seram: T("e22seram") - 0.05,
  naik: T("e22s4") - 0.1,
  kades: T("e22kades") - 0.05,
  sepuluh: T("e22s5") - 0.1,
  kenapa: T("e22a3") - 0.1,
  dulu: T("e22s6") - 0.1,
  ramai: T("e22a4") - 0.3,
  nota: T("e22nota") - 0.05,
  muka: T("e22a5") - 0.1,
  pasrah: T("e22s7") - 0.1,
  gratis: Frasa("e22s7", 1) - 0.05,
  akhir: Selesai("e22s7"),
};
const W = WAKTU_HARGA;

/** Daftar harga: [mulai detik, ekspresi, harga, warna]. */
const HARGA: [number, "masam" | "senyum" | "seram" | "tawa", string, string][] =
  [
    [0, "senyum", "2.000", "#2e8b3a"],
    [W.lima, "masam", "5.000", "#d9342b"],
    [W.dua, "senyum", "2.000", "#2e8b3a"],
    [W.naik, "seram", "7.000", "#d9342b"],
    [W.sepuluh, "seram", "10.000", "#d9342b"],
    [W.dulu, "senyum", "2.000", "#2e8b3a"],
    [W.nota + 0.2, "masam", "5.000", "#d9342b"],
    [W.gratis, "tawa", "GRATIS", "#2e8b3a"],
  ];
const wajah = (c: CanvasRenderingContext2D, rupa: string) => {
  c.save();
  c.translate(270, 440);
  c.lineWidth = 16;
  c.lineCap = "round";
  c.strokeStyle = "#4a2a14";
  c.fillStyle =
    rupa === "masam" ? "#f4a23c" : rupa === "seram" ? "#b9d86a" : "#ffd23f";
  c.beginPath();
  c.arc(0, 0, 165, 0, 7);
  c.fill();
  c.stroke();
  const garis = (f: () => void) => {
    c.beginPath();
    f();
    c.stroke();
  };
  [-1, 1].forEach((s) => {
    if (rupa === "tawa")
      garis(() => c.arc(s * 62, -22, 32, Math.PI * 1.1, Math.PI * 1.9));
    else {
      c.fillStyle = "#4a2a14";
      c.beginPath();
      c.arc(s * 60, -30, rupa === "seram" ? 13 : 20, 0, 7);
      c.fill();
    }
    if (rupa === "masam")
      garis(() => {
        c.moveTo(s * 98, -92);
        c.lineTo(s * 32, -66);
      });
  });
  if (rupa === "masam")
    garis(() => c.arc(0, 108, 62, Math.PI * 1.15, Math.PI * 1.85));
  else {
    c.beginPath();
    c.arc(0, 18, rupa === "senyum" ? 78 : 96, 0.08, Math.PI - 0.08);
    c.closePath();
    c.fillStyle = "#fffdf4";
    c.fill();
    c.stroke();
    if (rupa === "seram")
      for (let i = -2; i < 3; i++)
        garis(() => {
          c.moveTo(i * 32, 24);
          c.lineTo(i * 28, 90 - Math.abs(i) * 12);
        });
  }
  c.restore();
};

export const buatHargaMuka = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { putih, pendar, tataLangit } = buatLangit(scene, true);
  const { papanBaru, tataWarung } = buatLatarWarung(kit, pendar, true);
  papanBaru.visible = false;

  // ---- papan harga yang berganti sesuai muka pembeli ----
  const papan = buatPapan(kit, () => {});
  const muka = papan.children[papan.children.length - 1] as THREE.Mesh;
  const bahan = (
    muka.material as THREE.Material[]
  )[4] as THREE.MeshBasicMaterial;
  const lembar = HARGA.map(([, rupa, harga, warna]) =>
    kanvas(1024, 720, (c) => {
      c.fillStyle = "#fff6df";
      c.fillRect(0, 0, 1024, 720);
      c.textAlign = "center";
      c.textBaseline = "middle";
      tulis(c, "BAKWAN", 130, 150, "#6b3216");
      wajah(c, rupa);
      c.font = `800 ${harga.length > 5 ? 150 : 190}px "Baloo 2"`;
      c.fillStyle = warna;
      c.fillText(harga, 715, 455);
      c.strokeStyle = "#6b3216";
      c.lineWidth = 30;
      c.strokeRect(15, 15, 994, 690);
    }),
  );

  // ---- piring bakwan dan nota ----
  const buatPiring = () => {
    const g = new THREE.Group();
    mesh(new THREE.CylinderGeometry(0.17, 0.1, 0.035, 28), putih, 0, 0, 0, g);
    for (let i = 0; i < 4; i++) {
      const p = mesh(
        new THREE.IcosahedronGeometry(0.068, 1),
        M([0xd9983c, 0xc9822c, 0xe0a84a, 0xcf8c34][i]),
        i === 3 ? 0 : Math.cos(i * 2.1) * 0.075,
        i === 3 ? 0.12 : 0.05,
        i === 3 ? 0 : Math.sin(i * 2.1) * 0.06,
        g,
      );
      p.scale.y = 0.72;
      p.rotation.set(i, i * 2, 0);
      mesh(
        new THREE.SphereGeometry(0.014, 8, 6),
        M(0xf08a3c),
        p.position.x + 0.03,
        p.position.y + 0.045,
        p.position.z + 0.035,
        g,
      );
      mesh(
        new THREE.SphereGeometry(0.013, 8, 6),
        M(0x5aa83a),
        p.position.x - 0.03,
        p.position.y + 0.04,
        p.position.z + 0.04,
        g,
      );
    }
    scene.add(g);
    return g;
  };
  const piring = Array.from({ length: 5 }, buatPiring);
  const nota = new THREE.Group();
  mesh(
    new THREE.PlaneGeometry(0.24, 0.62),
    new THREE.MeshBasicMaterial({
      side: THREE.DoubleSide,
      map: kanvas(240, 620, (c) => {
        c.fillStyle = "#fffdf6";
        c.fillRect(0, 0, 240, 620);
        c.fillStyle = "#6b3216";
        c.font = '800 44px "Baloo 2"';
        c.textAlign = "center";
        c.fillText("TAGIHAN", 120, 56);
        c.fillStyle = "rgba(80,60,50,.6)";
        for (let i = 0; i < 9; i++) {
          c.fillRect(24, 96 + i * 44, 90 + ((i * 37) % 40), 12);
          c.fillRect(166, 96 + i * 44, 50, 12);
        }
        c.fillStyle = "#d9342b";
        c.fillRect(24, 510, 192, 14);
        c.fillRect(70, 546, 146, 30);
      }),
    }),
    0,
    -0.2,
    0,
    nota,
  );
  scene.add(nota);

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const siti = pemain(kit, "siti", 2.3);
  const kades = pemain(kit, "kades", 0.6);
  const seringaiAsep = buatSeringai(asep);
  const seringaiKades = buatSeringai(kades);
  const tamu = ["ujang", "nining", "aki", "ibu", "chef", "rara", "dedi"].map(
    (n, i) => pemain(kit, n, 4 + i * 1.3),
  );
  const TEMPAT = [
    [-1.3, 1.95],
    [1.32, 1.95],
    [-0.62, 1.3],
    [0.62, 1.3],
    [-1.75, 0.8],
    [1.75, 0.8],
    [0, 0.85],
  ];

  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const gerakAsep: Gerak = [
    [0, { hadap: 0.35, kepala: [0.2, 0.1, -0.08], mata: 0.6 }],
    [W.lima, { hadap: 0.4, kepala: [0.08, 0.15, 0], mata: 0.85 }],
    [
      W.mahal,
      {
        kiri: [0.7, 1.1],
        kanan: [0.7, 1.1],
        hadap: 0.4,
        kepala: [0, 0.15, 0.1],
        mata: 1.4,
      },
    ],
    [W.aturan, { hadap: 0.4, kepala: [0.05, 0.15, 0], mata: 1.1 }],
    [
      W.senyum,
      {
        kiri: [1.9, -0.35],
        kanan: [1.9, -0.35],
        hadap: 0.15,
        kepala: [-0.05, 0.05, 0.14],
        mata: 0.95,
      },
    ],
    [
      W.dua,
      {
        kiri: [0.5, 0.4],
        kanan: [0.5, 0.4],
        hadap: 0.25,
        kepala: [0, 0.1, 0.1],
        mata: 1,
      },
    ],
    [
      W.seram,
      {
        kiri: [0.3, 0.3],
        kanan: [0.3, 0.3],
        hadap: 0.05,
        kepala: [0.12, 0, 0],
        mata: 1.65,
      },
    ],
    [W.kades, { hadap: 0.4, kepala: [0, 0.2, 0], mata: 1.2 }],
    [
      W.kenapa,
      { kanan: [1.9, -0.4], hadap: 0.4, kepala: [0, 0.15, 0.12], mata: 1.1 },
    ],
    [W.dulu, { hadap: 0.4, kepala: [0, 0.2, 0.05], mata: 1.1 }],
    [
      W.ramai,
      {
        kiri: [0.8, 0.9],
        kanan: [0.8, 1.1],
        hadap: -0.1,
        kepala: [-0.08, -0.35, 0.05],
        mata: 1.35,
      },
    ],
    [W.nota, { hadap: 0.45, kepala: [0, 0.2, 0], mata: 1.15 }],
    [
      W.muka,
      {
        kanan: [0.2, 0.3],
        kiri: [1.55, 0.35],
        hadap: 0.45,
        kepala: [0, 0.15, 0.14],
        mata: 0.8,
      },
    ],
    [
      W.gratis,
      {
        kiri: [2.7, 0.35],
        kanan: [2.7, 0.35],
        hadap: 0.2,
        kepala: [-0.08, 0, 0],
        mata: 1.2,
      },
    ],
  ];
  const gerakSiti: Gerak = [
    [
      0,
      {
        kanan: [1.2, 0],
        kiri: [0.1, 0.9],
        hadap: -0.4,
        kepala: [0, -0.1, 0.05],
      },
    ],
    [
      T("e22s1") - 0.05,
      {
        kanan: [1.5, 0.1],
        kiri: [0.1, 0.9],
        hadap: -0.4,
        kepala: [0.08, -0.15, 0],
        mata: 0.8,
      },
    ],
    [
      W.lima,
      {
        ...PINGGANG,
        kiri: [1.9, 0.55],
        hadap: -0.3,
        kepala: [0, -0.1, 0],
        mata: 0.95,
      },
    ],
    [
      W.aturan,
      {
        ...PINGGANG,
        kanan: [1.9, 0.1],
        hadap: -0.35,
        kepala: [0.05, -0.1, 0.06],
      },
    ],
    [
      W.senyum,
      { ...PINGGANG, hadap: -0.4, kepala: [0.05, -0.1, 0], mata: 1.05 },
    ],
    [
      W.dua,
      {
        ...PINGGANG,
        kiri: [1.9, 0.55],
        hadap: -0.3,
        kepala: [0, -0.1, 0.12],
        mata: 0.8,
      },
    ],
    [W.seram, { hadap: -0.3, kepala: [-0.05, -0.1, 0], mata: 1.45 }],
    [
      W.naik,
      {
        kiri: [1.6, 0.6],
        kanan: [1.6, 0.6],
        hadap: -0.3,
        kepala: [-0.12, -0.05, 0],
        mata: 1.5,
      },
    ],
    [W.kades, { ...PINGGANG, hadap: -0.35, kepala: [0, -0.1, 0], mata: 1 }],
    [
      W.sepuluh,
      {
        ...PINGGANG,
        kiri: [1.9, 0.55],
        hadap: -0.35,
        kepala: [0.05, -0.1, 0],
        mata: 0.6,
      },
    ],
    [
      W.dulu,
      {
        ...PINGGANG,
        kanan: [0.9, 0.8],
        hadap: -0.3,
        kepala: [0.05, -0.05, 0.06],
        mata: 0.9,
      },
    ],
    [
      Frasa("e22s6", 1),
      {
        ...PINGGANG,
        kiri: [0.9, 0.8],
        hadap: -0.25,
        kepala: [0.12, -0.05, -0.06],
        mata: 0.8,
      },
    ],
    [
      W.nota,
      {
        kiri: [1.15, 0],
        kanan: [1.15, 0],
        hadap: -0.1,
        kepala: [0.32, 0, 0],
        mata: 0.8,
      },
    ],
    [
      W.muka,
      {
        kiri: [0.95, 0],
        kanan: [0.95, 0],
        hadap: -0.35,
        kepala: [0.05, -0.15, 0],
        mata: 1.25,
      },
    ],
    [
      W.pasrah,
      {
        kiri: [0.5, 0.6],
        kanan: [0.5, 0.6],
        hadap: -0.3,
        kepala: [0.12, -0.05, 0.05],
        mata: 0.65,
      },
    ],
    [
      W.gratis,
      {
        kiri: [2.6, 0.4],
        kanan: [2.6, 0.4],
        hadap: -0.15,
        kepala: [-0.08, 0, 0.06],
        mata: 0.7,
      },
    ],
  ];
  const gerakKades: Gerak = [
    [0, { ...PINGGANG, hadap: 0 }],
    [
      W.kades,
      {
        kanan: [2.5, 0.35],
        kiri: [0.1, 0.9],
        hadap: 0,
        kepala: [0, 0, 0.08],
        mata: 1.35,
      },
    ],
    [
      W.sepuluh,
      {
        kanan: [2.5, 0.35],
        kiri: [0.1, 0.9],
        hadap: 0.25,
        kepala: [0, 0.15, 0.05],
        mata: 1.15,
      },
    ],
    [W.kenapa, { hadap: 0 }],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.6, 7.6), ke: b(0, 1.45, 6.1), lama: 1 },
      { mulai: W.mahal, dari: b(0, 1.45, 5.9), ke: b(0, 1.42, 5.6) },
      { mulai: W.senyum, dari: b(-0.45, 1.4, 4.2), ke: b(-0.5, 1.4, 3.7) },
      { mulai: W.dua, dari: b(0, 1.45, 6.1), ke: b(0, 1.45, 5.9) },
      {
        mulai: W.seram,
        dari: b(-0.5, 1.4, 3.9),
        ke: b(-0.58, 1.4, 2.7),
        lama: 0.9,
      },
      { mulai: W.naik, dari: b(0, 1.45, 5.9), ke: b(0, 1.45, 5.7) },
      {
        mulai: W.kades,
        dari: b(0, 1.45, 5.2, 2.6),
        ke: b(0, 1.42, 3.9, 2.6),
        lama: 0.9,
      },
      { mulai: W.sepuluh, dari: b(0, 1.45, 6), ke: b(0, 1.45, 5.7) },
      { mulai: W.kenapa, dari: b(0, 1.42, 5.9), ke: b(0, 1.42, 5.5) },
      { mulai: W.ramai, dari: b(0, 1.42, 5.8), ke: b(0, 1.6, 7.8), lama: 1.4 },
      { mulai: W.nota, dari: b(0.5, 1.4, 5), ke: b(0.58, 1.4, 4.2) },
      { mulai: W.muka, dari: b(0, 1.42, 5.8), ke: b(0, 1.42, 5.4) },
      { mulai: W.gratis, dari: b(0, 1.45, 5.8), ke: b(0, 1.65, 8), lama: 1.8 },
    ],
    Z_PAPAN,
    TOTAL_DETIK,
  );
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 210);
  const v = new THREE.Vector3();

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    const ramai = d >= W.ramai;
    const masamAsep = d < W.senyum;
    asep.pose(d, gerakAsep, mulutPada("asep", d), masamAsep);
    siti.pose(
      d,
      gerakSiti,
      mulutPada("siti", d),
      antara(W.naik, W.dulu) ||
        antara(W.nota, W.gratis) ||
        antara(T("e22s1"), W.senyum),
    );
    kades.pose(d, gerakKades, 0);
    seringaiAsep(halus((d - W.seram) / 0.3) * (d < W.kades ? 1 : 0));
    seringaiKades(
      antara(W.kades, W.kenapa) ? halus((d - W.kades - 0.15) / 0.3) : 0,
    );

    const lebar = antara(W.kades, W.kenapa) ? 0.88 : 0.62;
    taruh(asep.g, -lebar, loncat(d, W.gratis + 0.1, 0.2, 0.45), 3);
    taruh(siti.g, lebar, loncat(d, W.gratis, 0.12, 0.4), 3);
    if (antara(W.naik, W.kades))
      siti.g.position.x += 0.12 * halus((d - W.naik) / 0.25);
    kades.g.visible = antara(W.kades, W.kenapa);
    taruh(kades.g, 0, 0, 2.6);
    kades.g.visible = antara(W.kades, W.kenapa);
    asep.g.visible = !antara(W.kades, W.sepuluh) && !antara(W.nota, W.muka);
    siti.g.visible = !antara(W.kades, W.sepuluh);

    // ---- papan harga di belakang, di antara keduanya ----
    let n = 0;
    HARGA.forEach(([t], i) => {
      if (d >= t) n = i;
    });
    const balik = d - HARGA[n][0];
    if (bahan.map !== lembar[n]) bahan.map = lembar[n];
    muka.scale.x = n
      ? Math.max(0.03, Math.abs(Math.cos(Math.PI * halus(balik / 0.32))))
      : 1;
    muka.scale.y =
      1 + (n && balik < 0.5 ? Math.sin((balik / 0.5) * Math.PI) * 0.12 : 0);
    papan.position.set(antara(W.nota, W.muka) ? 0.42 : 0, 0.82, 1.5);
    papan.scale.set(1.34, 1.13, 1);
    papan.visible =
      !antara(W.kades, W.sepuluh) &&
      !antara(W.senyum, W.dua) &&
      !antara(W.seram, W.naik);

    // ---- tamu warung ----
    tamu.forEach((t, i) => {
      const lesu = antara(W.dulu, W.ramai);
      t.pose(
        d,
        [
          [
            0,
            {
              kepala: [0.25, 0, 0],
              mata: 0.55,
              kiri: [0.2, 0.15],
              kanan: [0.2, 0.15],
            },
          ],
          [
            W.ramai,
            {
              kepala: [-0.08, 0, i % 2 ? 0.1 : -0.1],
              mata: 0.6,
              kiri: [0.8, 0.5],
              kanan: [1.35, -0.05],
            },
          ],
          [
            W.gratis,
            {
              kepala: [-0.1, 0, 0],
              mata: 0.7,
              kiri: [2.7, 0.3],
              kanan: [2.7, 0.3],
            },
          ],
        ],
        ramai ? 0.35 + 0.45 * Math.abs(Math.sin(d * 8 + i * 1.7)) : 0,
        lesu,
      );
      const [x, z] = TEMPAT[i];
      const gembira =
        ramai && !antara(W.nota, W.muka)
          ? Math.abs(Math.sin(d * 7 + i * 1.3)) * 0.05
          : 0;
      taruh(
        t.g,
        x,
        gembira + (d >= W.gratis ? Math.abs(Math.sin(d * 8 + i)) * 0.1 : 0),
        z,
      );
      t.g.rotation.y = -x * 0.22;
      t.g.visible = d >= W.dulu && (i < 2 || i > 3 || ramai);
    });

    // ---- piring ----
    piring[0].visible = !antara(W.nota, W.gratis + 9);
    telapak(siti, false, v);
    if (d < W.lima) telapak(siti, true, v);
    piring[0].visible = d < W.lima;
    piring[0].position.set(v.x, v.y + 0.07, v.z + 0.1);
    piring.slice(1).forEach((p, i) => {
      const t = tamu[i];
      p.visible = ramai && t.g.visible && d < W.gratis;
      telapak(t, true, v);
      p.position.set(v.x, v.y + 0.06, v.z + 0.08);
    });

    // ---- nota di tangan Bu Siti ----
    nota.visible = antara(W.nota - 0.01, W.gratis + 0.5);
    telapak(siti, false, v);
    const tengah = v.clone();
    telapak(siti, true, v);
    tengah.lerp(v, 0.5);
    const lempar = Math.max(0, d - W.gratis);
    nota.position.set(
      tengah.x + lempar * 0.8,
      tengah.y + 0.1 + lempar * 1.4,
      tengah.z + 0.1,
    );
    nota.rotation.set(-0.15, -0.15, lempar * 6);

    tataLangit(d, CAHAYA_ALAMI[0], false);
    tataCahaya(CAHAYA_ALAMI[0]);
    tataWarung(d, CAHAYA_ALAMI[0].lampu, false);
    tataKamera(d, kamera, antara(W.seram + 0.3, W.naik) ? 0.012 : 0);
  };
  return { scene, tata, kabut, lensa };
};
