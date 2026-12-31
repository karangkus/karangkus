import * as THREE from "three";
import { CAHAYA_ALAMI, poles } from "./alami";
import { buatCahaya, buatLangit, halus, jepit, kanvas, muncul } from "./alat";
import {
  bidik as b,
  buatKamera,
  buatPapan,
  langkah,
  loncat,
  taruh,
  tulis,
  Z,
} from "./alat-adegan";
import { buatAsap, buatKeringat, type Gerak, pemain, telapak } from "./babak";
import { buatKit } from "./kit";
import { buatMotor } from "./motor";
import { buatLatarKampung, Z_GARASI } from "./latar-kampung";
import type { Pose } from "./tokoh";
import { EP25 } from "../waktu";

const { T, Frasa, mulutPada, TOTAL_DETIK } = EP25;

export const WAKTU_AKI = {
  bisik: T("e25u1") - 0.12,
  sakit: T("e25a2") - 0.12,
  bahaya: T("e25u2") - 0.12,
  nyala: T("e25a4") - 0.1,
  brum: T("e25brum") - 0.05,
  pintu: T("e25pintu") - 0.05,
  lampu: T("e25pintu") + 1.25,
  kerja: T("e25a3") - 0.1,
  juara: T("e25u3") - 0.1,
  tantang: T("e25g1") - 0.35,
  mauLewat: T("e25a5") - 0.1,
  ikut: T("e25g3") - 0.1,
  wus: T("e25wus") - 0.05,
  tiba: T("e25tiba") - 0.05,
  peci: T("e25tiba") + 0.45,
  mendarat: T("e25tiba") + 1.55,
  sampai: T("e25tiba") + 1.7,
  lama: T("e25g4") - 0.1,
  makanya: T("e25k1") - 0.05,
  cuci: T("e25p1") + 0.45,
  bersih: T("e25g2") - 0.15,
};
const W = WAKTU_AKI;

export const buatMotorAki = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { putih, pendar, tataLangit } = buatLangit(scene, true);
  const { angin, bukaPintu, diJembatan } = buatLatarKampung(kit);
  const papan = buatPapan(kit, (c) => {
    c.fillStyle = "#e5483b";
    c.fillRect(0, 0, 1024, 270);
    tulis(c, "MATIKAN", 152, 180, "#fff");
    tulis(c, "MESIN!", 390, 170, "#2a1408");
    tulis(c, "ADA AKI", 570, 130, "#e5483b");
  });

  [-0.5, 0.5].forEach((x) =>
    mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 0.7, 8),
      M(0x6b4423),
      x,
      -0.35,
      -0.06,
      papan,
    ),
  );

  // ---- dua motor ----
  const { motor, roda: rodaMotor } = buatMotor(kit, 0x3f8fd8);
  const { motor: balap, roda: rodaBalap } = buatMotor(kit, 0xd9342b);
  const nomor = new THREE.MeshBasicMaterial({
    map: kanvas(256, 256, (c) => {
      c.fillStyle = "#fff6df";
      c.fillRect(0, 0, 256, 256);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = '800 230px "Baloo 2"';
      c.fillStyle = "#1c120c";
      c.fillText("7", 128, 142);
    }),
  });
  const muka = mesh(
    new THREE.SphereGeometry(0.24, 26, 18),
    M(0xd9342b),
    0,
    0.82,
    0.55,
    balap,
  );
  muka.scale.set(1, 0.95, 0.72);
  const plat = mesh(
    new THREE.CircleGeometry(0.12, 28),
    nomor,
    0,
    0.93,
    0.735,
    balap,
  );
  plat.rotation.x = -0.35;
  const lampu = mesh(
    new THREE.SphereGeometry(0.08, 18, 12),
    new THREE.MeshBasicMaterial({ color: 0xfff6cf }),
    0,
    0.74,
    0.7,
    balap,
  );
  const silau = pendar(0xfff0b8, 1.8);
  silau.position.set(0, 0.74, 0.86);
  balap.add(silau);

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const ujang = pemain(kit, "ujang", 3.7);
  const kades = pemain(kit, "kades", 0.6);
  const aki = pemain(kit, "aki", 2.9);
  const cariPeci = (t: typeof aki) =>
    t.kepala.children.filter(
      (o) =>
        o instanceof THREE.Mesh &&
        o.geometry.type === "CylinderGeometry" &&
        Math.abs(o.geometry.parameters.radiusTop - 0.27) < 0.001,
    );
  const peciAki = cariPeci(aki);
  const peciKades = cariPeci(kades);
  const peci = mesh(
    new THREE.CylinderGeometry(0.29, 0.325, 0.2, 32),
    M(0x1c1a1e),
    0,
    0,
    0,
  );
  const helm = new THREE.Group();
  mesh(
    new THREE.SphereGeometry(0.43, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.56),
    new THREE.MeshLambertMaterial({ color: 0xd9342b, side: THREE.DoubleSide }),
    0,
    0.05,
    -0.03,
    helm,
  );
  mesh(
    new THREE.TorusGeometry(0.424, 0.022, 10, 40).rotateX(Math.PI / 2),
    M(0xfff6df),
    0,
    -0.02,
    -0.03,
    helm,
  );
  const garis = mesh(
    new THREE.TorusGeometry(0.436, 0.03, 8, 30, Math.PI),
    M(0xfff6df),
    0,
    0.05,
    -0.03,
    helm,
  );
  garis.rotation.y = Math.PI / 2;
  // Kacamata pembalap yang dinaikkan ke helm
  [-1, 1].forEach((s) => {
    const k = mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 0.05, 24).rotateX(Math.PI / 2),
      M(0x2b2320),
      s * 0.11,
      0.25,
      0.33,
      helm,
    );
    k.rotation.x = -0.6;
    const l = mesh(
      new THREE.CylinderGeometry(0.066, 0.066, 0.06, 24).rotateX(Math.PI / 2),
      M(0x8fd0ea),
      s * 0.11,
      0.253,
      0.335,
      helm,
    );
    l.rotation.x = -0.6;
  });
  helm.position.y = 0.08;
  helm.rotation.x = -0.26;
  aki.kepala.add(helm);
  poles(helm);
  // Sarung kotak-kotak yang berkibar di leher seperti jubah
  const kotak = kanvas(256, 256, (c) => {
    c.fillStyle = "#2f7a5a";
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4; i++) {
      c.fillStyle = "rgba(255,246,223,.55)";
      c.fillRect(i * 64 + 8, 0, 9, 256);
      c.fillRect(0, i * 64 + 8, 256, 9);
      c.fillStyle = "rgba(20,40,60,.4)";
      c.fillRect(i * 64 + 30, 0, 22, 256);
      c.fillRect(0, i * 64 + 30, 256, 22);
    }
  });
  const sarungGeo = new THREE.PlaneGeometry(0.62, 0.95, 8, 14);
  const sarung = new THREE.Mesh(
    sarungGeo,
    new THREE.MeshLambertMaterial({ map: kotak, side: THREE.DoubleSide }),
  );
  sarung.castShadow = true;
  aki.g.add(sarung);
  const dasar = (sarungGeo.attributes.position.array as Float32Array).slice();
  const kibar = (d: number, kuat: number) => {
    const p = sarungGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = 0.475 - dasar[i * 3 + 1];
      const x = dasar[i * 3];
      p.setXYZ(
        i,
        x * (0.62 + v * 0.7) + Math.sin(d * 9 + v * 5) * 0.05 * v * kuat,
        0.86 - v * (1 - 0.62 * kuat),
        -0.24 - v * 0.95 * kuat + Math.sin(d * 13 + v * 7 + x * 4) * 0.09 * v,
      );
    }
    p.needsUpdate = true;
    sarungGeo.computeVertexNormals();
  };
  /** Mendudukkan tokoh di motornya, menghadap arah motor. */
  const naik = (t: typeof aki, m: THREE.Object3D, d: number, getar: number) => {
    t.g.position.copy(m.position);
    t.g.position.y += 0.46 + Math.sin(d * 50) * 0.008 * getar;
    t.g.rotation.copy(m.rotation);
    t.kaki.forEach((k, i) => {
      k.rotation.set(-0.85, 0, (i ? 1 : -1) * 0.5);
      const lutut = k.children.find((o) => o instanceof THREE.Group);
      if (lutut) lutut.rotation.x = 1.15;
    });
    t.g.position.add(new THREE.Vector3(0, 0, -0.14).applyEuler(m.rotation));
    t.g.visible = true;
  };

  // ---- asap, debu, busa, spons ----
  const asap = buatAsap(kit, 34, 0xf1efe8);
  const keringat = buatKeringat(kit, 6);
  const spons = mesh(
    new THREE.BoxGeometry(0.2, 0.09, 0.14),
    M(0xf2c230),
    0,
    0,
    0,
  );
  const busa = Array.from({ length: 26 }, (_, i) => {
    const m = mesh(
      new THREE.SphereGeometry(0.05 + (i % 4) * 0.018, 14, 10),
      putih,
      0,
      0,
      0,
    );
    m.castShadow = false;
    return m;
  });
  const ember = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.2, 0.15, 0.3, 24),
    M(0x44a85b),
    0,
    0.15,
    0,
    ember,
  );
  mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.02, 24),
    putih,
    0,
    0.3,
    0,
    ember,
  );
  scene.add(ember);

  // ---- naskah gerak ----
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const nuntun: Pose = { kiri: [1.05, 0.05], kanan: [1.05, 0.05] };
  const setang: Pose = { kiri: [1.15, 0.12], kanan: [1.15, 0.12] };
  const gerakAsep: Gerak = [
    [0, { ...nuntun, hadap: 0.75, kepala: [0.2, -0.35, 0.08], mata: 0.75 }],
    [W.bisik, { ...nuntun, hadap: 0.3, kepala: [0, -0.4, 0], mata: 1.25 }],
    [
      W.sakit,
      { ...nuntun, hadap: 0.1, kepala: [0.05, -0.45, 0.1], mata: 1.05 },
    ],
    [W.bahaya, { ...nuntun, hadap: 0.2, kepala: [0, -0.4, 0], mata: 1.35 }],
    [
      W.nyala,
      { ...nuntun, hadap: 0.25, kepala: [-0.06, -0.3, 0.14], mata: 0.8 },
    ],
    [
      W.brum - 0.3,
      { ...nuntun, hadap: 0.7, kepala: [0.3, -0.1, 0.05], mata: 0.9 },
    ],
    [
      W.brum + 0.05,
      {
        kiri: [1.4, 0.8],
        kanan: [1.4, 0.8],
        hadap: 0.1,
        kepala: [-0.1, 0, 0],
        mata: 1.6,
      },
    ],
    [
      W.kerja,
      {
        kiri: [1.8, -0.35],
        kanan: [1.8, -0.35],
        hadap: -0.2,
        kepala: [0.08, -0.2, 0.1],
        mata: 1.45,
      },
    ],
    [
      W.tantang,
      { kiri: [0.3, 1.2], kanan: [0.3, 1.2], hadap: -0.5, mata: 1.5 },
    ],
    [
      W.mauLewat,
      {
        kiri: [1.35, 0.55],
        kanan: [1.35, 0.55],
        hadap: -0.35,
        kepala: [-0.05, 0.1, 0.12],
        mata: 1.5,
      },
    ],
    [
      W.ikut + 0.4,
      {
        kiri: [1.8, -0.35],
        kanan: [1.8, -0.35],
        hadap: -0.3,
        kepala: [0.08, 0, -0.08],
        mata: 1.6,
      },
    ],
    [W.wus, { ...setang, kepala: [0, -0.85, 0], mata: 1.6 }],
    [W.wus + 0.95, { ...setang, kepala: [0.12, -0.25, 0], mata: 1.3 }],
    [W.tiba, { ...setang, kepala: [0.1, -0.4, 0.05], mata: 1.2 }],
    [W.lama - 0.2, { ...setang, kepala: [0.25, -0.75, 0.1], mata: 0.6 }],
    [
      W.cuci,
      {
        kiri: [0.7, 0.3],
        kanan: [1.25, 0],
        hadap: 0.75,
        kepala: [0.25, -0.2, 0.06],
        mata: 0.7,
      },
    ],
    [
      W.bersih,
      {
        kiri: [0.7, 0.3],
        kanan: [1.25, 0],
        hadap: 0.6,
        kepala: [0.05, -0.5, 0.06],
        mata: 0.8,
      },
    ],
  ];
  const gerakUjang: Gerak = [
    [0, { hadap: 0.6, kepala: [0, 0, 0] }],
    [
      W.bisik,
      {
        hadap: 0.3,
        kanan: [2.05, -0.38],
        kepala: [0.1, 0.1, 0.06],
        mata: 1.35,
      },
    ],
    [
      Frasa("e25u1", 1),
      {
        hadap: 0.25,
        kiri: [0.6, 1.1],
        kanan: [2.05, -0.38],
        kepala: [0.08, 0.1, 0],
        mata: 1.2,
      },
    ],
    [
      W.bahaya,
      {
        hadap: 0.2,
        kanan: [2.05, -0.38],
        kepala: [0.05, 0.1, -0.08],
        mata: 1.35,
      },
    ],
    [
      W.nyala + 0.5,
      {
        hadap: 0.5,
        kiri: [1.35, 0.45],
        kanan: [1.35, 0.45],
        kepala: [0, 0.05, 0.1],
        mata: 1.55,
      },
    ],
    [W.brum, { kiri: [0.4, 2.2], kanan: [0.4, 2.2], hadap: 0.2, mata: 1.6 }],
    [W.kerja, { hadap: 0.2, kepala: [0.05, 0.1, 0], mata: 1.1 }],
    [
      Frasa("e25u3", 1),
      {
        hadap: 0.1,
        kanan: [1.4, 0.9],
        kiri: [0.1, 0.9],
        kepala: [0.12, 0, -0.08],
        mata: 0.8,
      },
    ],
    [
      W.tantang,
      { hadap: -0.2, kiri: [0.3, 1.2], kanan: [0.3, 1.2], mata: 1.4 },
    ],
  ];
  const gerakAki: Gerak = [
    [0, { ...setang, kepala: [0.1, 0, 0], mata: 0.8 }],
    [
      T("e25g1") - 0.05,
      {
        kiri: [1.15, 0.12],
        kanan: [1.6, 0.35],
        kepala: [-0.1, 0.15, 0.08],
        mata: 1.2,
      },
    ],
    [
      Frasa("e25g1", 1),
      { ...setang, kanan: [0.4, 2.4], kepala: [0, -0.1, -0.08], mata: 1.1 },
    ],
    [W.mauLewat, { ...setang, kepala: [0, 0.35, 0.05], mata: 1 }],
    [
      W.ikut,
      { ...setang, kiri: [1.45, 0.75], kepala: [0, 0.4, -0.06], mata: 1.15 },
    ],
    [
      Frasa("e25g3", 1),
      { ...setang, kiri: [1.7, 0.5], kepala: [-0.08, 0.35, 0.1], mata: 0.85 },
    ],
    [W.wus - 0.05, { ...setang, kepala: [0.1, 0, 0], mata: 0.9 }],
    [W.tiba + 1.1, { ...PINGGANG, kepala: [0, -0.35, 0.05], mata: 0.9 }],
    [W.lama, { ...PINGGANG, kepala: [-0.05, -0.6, 0.12], mata: 0.8 }],
    [W.cuci, { ...PINGGANG, hadap: -0.35, kepala: [0, -0.1, 0.05] }],
    [
      W.bersih,
      {
        kiri: [1.35, 0.3],
        kanan: [0.1, 0.9],
        hadap: -0.35,
        kepala: [-0.05, -0.1, 0.1],
        mata: 0.85,
      },
    ],
  ];
  const gerakKades: Gerak = [
    [0, { hadap: -0.6, mata: 1 }],
    [
      W.peci - 0.1,
      { kiri: [0.4, 1.4], kanan: [0.4, 1.4], kepala: [-0.25, 0, 0], mata: 1.5 },
    ],
    [W.makanya, { ...PINGGANG, kepala: [0.06, 0, 0.08], mata: 0.65 }],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.6, 8), ke: b(0, 1.42, 6.6), lama: 1.2 },
      { mulai: W.bisik, dari: b(-0.05, 1.42, 6.6), ke: b(-0.05, 1.4, 6.1) },
      { mulai: W.nyala, dari: b(-0.05, 1.38, 6), ke: b(-0.03, 1.36, 5.8) },
      {
        mulai: W.brum,
        dari: b(-0.03, 1.36, 5.8),
        ke: b(-0.05, 1.42, 6.6),
        lama: 0.3,
      },
      {
        mulai: W.pintu,
        dari: b(0, 1.35, 5.6, Z_GARASI, 1.1),
        ke: b(0, 1.2, 4.2, Z_GARASI, 1),
        lama: 2.4,
      },
      { mulai: W.kerja, dari: b(-0.05, 1.42, 6.5), ke: b(-0.05, 1.4, 6.1) },
      {
        mulai: W.tantang,
        dari: b(0, 1.5, 6.6, 2.6, 1.2),
        ke: b(0, 1.5, 5.6, 2.6, 1.2),
        lama: 0.8,
      },
      { mulai: W.wus, dari: b(0, 1.35, 7.1), ke: b(0, 1.35, 7.3) },
      { mulai: W.tiba, dari: b(0, 1.42, 7.3), ke: b(0, 1.4, 7), lama: 2 },
      {
        mulai: W.makanya,
        dari: b(0, 1.4, 8.1, 1.95),
        ke: b(0, 1.38, 7.8, 1.95),
      },
      { mulai: W.cuci, dari: b(0, 1.4, 6.4), ke: b(0, 1.32, 5.7), lama: 2.4 },
    ],
    Z_GARASI - 3,
    TOTAL_DETIK,
  );
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 210);
  const v = new THREE.Vector3();

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    [asep.g, ujang.g, kades.g, aki.g, motor, balap, peci, spons, ember].forEach(
      (o) => (o.visible = false),
    );
    asep.pose(d, gerakAsep, mulutPada("asep", d));
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));
    kades.pose(d, gerakKades, mulutPada("kades", d));
    aki.pose(d, gerakAki, mulutPada("aki", d));
    [asep, ujang, kades].forEach((t) => langkah(t, d, 0));
    const helmAn = d < W.cuci;
    helm.visible = helmAn;
    peciAki.forEach((o) => (o.visible = !helmAn));
    kibar(d, d < W.cuci ? (antara(W.wus, W.tiba + 0.9) ? 1 : 0.45) : 0.05);
    papan.visible = d < W.pintu;
    taruh(papan, -0.02, 0.62, 0.5);
    papan.visible = d < W.pintu;
    silau.visible = lampu.visible = antara(W.lampu, W.cuci);

    // Tahap awal: menuntun motor pelan-pelan
    const jalan = d < W.brum;
    if (d < W.pintu || antara(W.kerja, W.tantang)) {
      const maju = d < W.bisik ? 0.25 * (1 - d / W.bisik) : 0;
      const kaget = loncat(d, W.brum + 0.1, 0.2, 0.4);
      taruh(asep.g, 0.44 - maju, kaget, 2.55);
      taruh(ujang.g, -0.84 - maju * 0.6, kaget, Z);
      taruh(motor, 0.5 - maju, 0, 3.15);
      motor.rotation.set(0, Math.PI / 2, 0);
      const bunyi = antara(W.brum, W.brum + 1.15);
      if (bunyi) {
        motor.position.y = Math.abs(Math.sin(d * 46)) * 0.05;
        motor.rotation.x = Math.sin(d * 60) * 0.04;
      }
      const melangkah = jalan && d < W.bisik ? 0.55 : 0;
      langkah(asep, d * 0.55, melangkah);
      langkah(ujang, d * 0.55, melangkah);
    } else if (d < W.kerja) {
      // Pintu garasi naik: roda, lampu, lalu Aki
      taruh(balap, 0, 0, -2.95 + 0.85 * halus((d - W.lampu) / 0.8));
      balap.rotation.set(0, 0, 0);
      naik(aki, balap, d, 1);
    } else if (d < W.wus) {
      const u = halus((d - W.tantang) / 0.5);
      taruh(balap, 0, 0, -1.6 + 4.1 * u);
      balap.rotation.set(0, 0.32 * u, 0);
      naik(aki, balap, d, 1);
      taruh(asep.g, 1.02, 0, 2.1);
      taruh(ujang.g, -1.02, 0, 2.1);
    } else if (d < W.tiba) {
      // Garis mulai: Aki melesat, Asep bengong lalu menyusul terseok
      const u = d - W.wus;
      const lari = Math.pow(jepit((u - 0.35) / 0.45), 2);
      if (lari < 1) {
        taruh(balap, 0.62 + lari * 4.5, u > 0.3 ? 0.16 : 0, 2.35);
        balap.rotation.set(u > 0.3 ? -0.35 : 0, Math.PI / 2, 0, "YXZ");
        naik(aki, balap, d, 1);
      }
      const susul = Math.pow(jepit((u - 0.95) / 1.15), 2.1);
      taruh(
        motor,
        -0.55 + susul * 3.2,
        Math.abs(Math.sin(d * 23)) * 0.025,
        3.4,
      );
      motor.rotation.set(
        0,
        Math.PI / 2,
        Math.sin(d * 11) * 0.09 * jepit(susul * 6),
        "YXZ",
      );
      naik(asep, motor, d, 1);
      taruh(ujang.g, -1, 0, 1.75);
    } else if (d < W.cuci) {
      // Jembatan: Aki sudah parkir, peci Pak Kades terbang, Asep baru datang
      const u = d - W.tiba;
      const masuk = 1 - Math.pow(1 - jepit((u - 0.2) / 0.65), 2.4);
      taruh(balap, -5.2 + 5.98 * masuk, 0, 3.1);
      balap.rotation.set(0, Math.PI / 2 - 1.42 * halus((u - 0.5) / 0.4), 0);
      balap.visible = u > 0.2;
      naik(aki, balap, d, d < W.sampai ? 1 : 0);
      aki.g.visible = balap.visible;
      const datang = halus((d - W.sampai) / (W.lama - W.sampai - 0.1));
      taruh(
        motor,
        -3.6 + 2.75 * datang,
        datang < 1 ? Math.abs(Math.sin(d * 23)) * 0.025 : 0,
        3.45,
      );
      motor.rotation.set(
        0,
        Math.PI / 2,
        Math.sin(d * 9) * 0.1 * (1 - datang),
        "YXZ",
      );
      naik(asep, motor, d, 0);
      taruh(kades.g, 0.02, 0, 1.95);
      const k = (d - W.peci) / (W.mendarat - W.peci);
      peciKades.forEach((o) => (o.visible = k < 0 || k >= 1));
      if (k >= 0 && k < 1) {
        kades.g.updateMatrixWorld(true);
        kades.kepala.localToWorld(v.set(0, 0.36, -0.02));
        const naikP = Math.sin(Math.PI * k);
        taruh(peci, Math.sin(k * 9) * 0.16 * naikP, v.y + naikP * 0.85, v.z);
        peci.rotation.set(0.3 * naikP, d * 16, 0.3 * naikP);
        peci.scale.setScalar(1.12);
      }
    } else {
      taruh(balap, 0.02, 0, 3.05);
      balap.rotation.set(0, Math.PI / 2 - 0.12, 0);
      taruh(asep.g, -0.5, 0, 2.5);
      taruh(aki.g, 0.82, 0, 2.62);
      aki.g.rotation.z = 0;
      aki.kaki.forEach((k) => k.rotation.set(0, 0, 0));
      taruh(ember, -1.02, 0, 3.35);
      telapak(asep, true, v);
      const gosok = Math.sin(d * 9) * 0.12;
      taruh(spons, v.x + 0.1 + gosok, v.y - 0.02, 3.14);
      asep.lenganKa.rotation.z += gosok;
    }
    peciKades.forEach((o) => {
      if (d < W.tiba || d >= W.cuci) o.visible = true;
    });

    rodaMotor.forEach(
      (r) => (r.rotation.z = jalan ? d * 1.5 : -motor.position.x * 3.4),
    );
    rodaBalap.forEach(
      (r) => (r.rotation.z = -d * (antara(W.wus, W.tiba + 0.85) ? 40 : 0)),
    );

    diJembatan(antara(W.tiba, W.cuci), d);
    bukaPintu(
      d < W.pintu ? 0 : d < W.cuci ? halus((d - W.pintu - 0.25) / 1.7) : 1,
    );
    keringat(
      d,
      d < W.bisik || d >= W.sampai,
      asep.g.position.x,
      1.62 + (antara(W.sampai, W.cuci) ? 0.46 : 0),
      asep.g.position.z,
    );

    // ---- asap ----
    asap.forEach((s, i) => {
      const f = (d * 0.7 + i * 0.0618 * 5) % 1;
      s.visible = true;
      if (antara(W.brum + 0.05, W.pintu)) {
        s.position.set(
          -0.2 - f * 0.9,
          0.35 + f * 0.7 + (i % 5) * 0.05,
          3.1 - (i % 3) * 0.1,
        );
        s.scale.setScalar(0.25 + f * 0.7);
        s.material.opacity =
          0.6 * Math.sin(Math.PI * f) * jepit((d - W.brum) * 4);
      } else if (antara(W.pintu + 0.4, W.kerja)) {
        const k = jepit((d - W.pintu - 0.4) / 0.8);
        s.position.set(
          (((i * 0.618) % 1) * 2 - 1) * 1.3,
          0.12 + f * 0.7,
          -1.25 + (i % 5) * 0.14 + f * 0.4,
        );
        s.scale.setScalar(0.7 + f * 0.8);
        s.material.opacity = 0.42 * Math.sin(Math.PI * f) * k;
      } else if (antara(W.wus + 0.35, W.tiba)) {
        // Debu yang ditinggalkan Aki, di belakang Asep supaya wajahnya terbaca
        const u = d - W.wus - 0.35;
        s.position.set(
          -1.5 + ((i * 0.618) % 1) * 3 + u * 0.2,
          0.1 + ((i * 0.37) % 1) * 1.1 + u * 0.25,
          1.9 + ((i * 0.7548) % 1) * 0.6,
        );
        s.scale.setScalar(0.8 + u * 0.7);
        s.material.opacity = 0.75 * jepit(u * 6) * Math.exp(-u * 1.3);
      } else if (antara(W.tiba + 0.35, W.lama)) {
        // Debu ban Aki saat mengerem
        const u = d - W.tiba - 0.35;
        s.position.set(
          -1 + ((i * 0.618) % 1) * 2.2 + u * 0.15,
          0.08 + ((i * 0.37) % 1) * 0.5 + u * 0.2,
          3 + ((i * 0.7548) % 1) * 0.5,
        );
        s.scale.setScalar(0.5 + u * 0.5);
        s.material.opacity = 0.7 * jepit(u * 6) * Math.exp(-u * 2);
      } else s.visible = false;
    });
    busa.forEach((m, i) => {
      m.visible = d >= W.cuci;
      const naikB = i % 3 === 0 ? (d * 0.35 + i * 0.13) % 1 : 0;
      m.position.set(
        -0.62 + ((i * 0.618) % 1) * 1.3 + Math.sin(d * 2 + i) * 0.02,
        0.5 + ((i * 0.37) % 1) * 0.42 + naikB * 0.9,
        3.22 + (i % 4) * 0.02,
      );
      m.scale.setScalar(1 - naikB * 0.6 + 0.06 * Math.sin(d * 5 + i));
    });
    silau.scale.setScalar(
      1.3 + 0.9 * muncul(d, W.lampu, 0.3) + Math.sin(d * 30) * 0.05,
    );

    tataLangit(d, CAHAYA_ALAMI[0], false);
    tataCahaya(CAHAYA_ALAMI[0]);
    angin.waktu.value = d;
    tataKamera(
      d,
      kamera,
      antara(W.brum, W.brum + 0.8) ||
        antara(W.wus + 0.3, W.wus + 0.7) ||
        antara(W.tiba + 0.3, W.tiba + 0.8)
        ? 0.03
        : antara(W.lampu, W.kerja)
          ? 0.008
          : 0,
    );
  };
  return { scene, tata, kabut, lensa };
};
