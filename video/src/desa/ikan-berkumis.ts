import * as THREE from "three";
import { poles } from "./alami";
import { halus, jepit, muncul } from "./alat";
import {
  bidik as b,
  buatCipratan,
  buatKamera,
  buatPapan,
  loncat,
  taruh,
  tulis,
  Z,
} from "./alat-adegan";
import { buatKit } from "./kit";
import { buatLatarKolam, buatLele, Z_SAUNG } from "./latar-kolam";
import { buatTokoh, type Pose } from "./tokoh";
import { perhalus } from "./tokoh-alami";
import { EP8 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP8;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export const WAKTU_IKAN = {
  datang: T("e8u1") - 0.1,
  bisik: T("e8u2") - 0.15,
  kaget: T("e8a3") - 0.1,
  ikan: T("e8u3") - 0.15,
  malam: T("e8k1") + 0.45,
  naik: T("e8cicip") + 0.15,
  sentuh: T("e8cicip") + 1.75,
  jijik: T("e8ludah"),
  ludah: T("e8ludah") + 0.75,
  turun: T("e8ludah") + 1.05,
  tamat: T("e8u4") - 0.1,
};
const W = WAKTU_IKAN;

export const buatIkanBerkumis = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { putih, pendar, kabut, tataLatar } = buatLatarKolam(kit);
  const { lele, mata, senyum } = buatLele(kit, putih);

  const papan = buatPapan(kit, (c) => {
    c.fillStyle = "#e5483b";
    c.fillRect(0, 0, 1024, 250);
    tulis(c, "TUTUP", 142, 190, "#fff");
    tulis(c, "IKAN BERKUMIS", 362, 126, "#2a1408");
    tulis(c, "BUKA: MALAM", 540, 140, "#2f8f2f");
  });

  // ---- kuncup perasa: titik merah muda di kumis lalu di seluruh kulit ----
  const rasaM = new THREE.MeshBasicMaterial({ color: 0xff6fa5 });
  const titik = (p: THREE.Vector3, r: number) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), rasaM);
    m.position.copy(p);
    lele.add(m);
    return m;
  };
  const kurva = new THREE.CatmullRomCurve3([
    V(0.03, -0.012, 0.5),
    V(0.1, -0.005, 0.52),
    V(0.19, -0.04, 0.5),
    V(0.25, -0.11, 0.47),
    V(0.3, -0.1, 0.45),
  ]);
  const rasaKumis = Array.from({ length: 14 }, (_, i) => {
    const p = kurva.getPoint(0.12 + ((i >> 1) / 7) * 0.88);
    p.x *= i % 2 ? 1 : -1;
    p.z += 0.01;
    return titik(p, 0.014);
  });
  const badan = lele.children[0] as THREE.Mesh;
  badan.updateMatrix();
  const pos = badan.geometry.attributes.position;
  const rasaKulit: THREE.Mesh[] = [];
  for (let i = 0; i < pos.count && rasaKulit.length < 46; i += 7) {
    const p = V(0, 0, 0).fromBufferAttribute(pos, i).applyMatrix4(badan.matrix);
    if (p.z < -0.1 || Math.abs(p.x) > 0.16 || p.z > 0.44) continue;
    if (rasaKulit.some((m) => m.position.distanceTo(p) < 0.055)) continue;
    rasaKulit.push(titik(p, 0.011));
  }
  const lidah = mesh(
    new THREE.SphereGeometry(0.045, 20, 14),
    M(0xf2708a),
    0,
    -0.075,
    0.52,
    lele,
  );

  // ---- kumis panjang yang mencicipi pipi Asep ----
  const kumisPanjang = new THREE.Mesh(new THREE.BufferGeometry(), M(0x1d1712));
  kumisPanjang.castShadow = true;
  scene.add(kumisPanjang);

  // ---- tokoh ----
  const asep = buatTokoh(kit, kit.CHIBI.asep, 1);
  const ujang = buatTokoh(kit, kit.CHIBI.ujang, 3.7);
  [asep, ujang].forEach((t) => {
    t.g.scale.setScalar(1.1);
    scene.add(t.g);
  });
  perhalus(kit, asep, kit.CHIBI.asep, false);
  perhalus(kit, ujang, kit.CHIBI.ujang, false);
  // Janggut yang tumbuh selama lima jam menunggu
  const janggut = new THREE.Group();
  janggut.position.set(0, -0.2, 0.22);
  for (let i = 0; i < 9; i++) {
    const a = (i / 8 - 0.5) * 2;
    const h = mesh(
      new THREE.ConeGeometry(0.055, 0.3 - Math.abs(a) * 0.12, 10),
      M(0x24170f),
      a * 0.17,
      -0.12 + Math.abs(a) * 0.08,
      0.03 - Math.abs(a) * 0.06,
      janggut,
    );
    h.rotation.set(Math.PI, 0, a * 0.35);
  }
  asep.kepala.add(janggut);
  [asep, ujang].forEach((t) => poles(t.g));

  // Lalat yang setia mengitari Asep (petunjuk untuk kalimat terakhir)
  const lalat = Array.from({ length: 4 }, (_, i) => {
    const g = new THREE.Group();
    mesh(new THREE.SphereGeometry(0.018, 10, 8), M(0x18140f), 0, 0, 0, g);
    [-1, 1].forEach((s) => {
      const y = mesh(
        new THREE.SphereGeometry(0.018, 8, 6),
        putih,
        s * 0.018,
        0.012,
        0,
        g,
      );
      y.scale.set(1, 0.3, 0.6);
    });
    g.userData.i = i;
    scene.add(g);
    return g;
  });

  // ---- joran ----
  const batang = new THREE.Mesh(new THREE.BufferGeometry(), M(0x3a2415));
  batang.castShadow = true;
  const senar = new THREE.Mesh(
    new THREE.BufferGeometry(),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  );
  scene.add(batang, senar);
  const tabung = (m: THREE.Mesh, t: THREE.Vector3[], n: number, r: number) => {
    m.geometry.dispose();
    m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(t), n, r, 8);
  };
  const tangan = V(0, 0, 0);
  const tataJoran = (tampak: boolean) => {
    batang.visible = senar.visible = tampak;
    if (!tampak) return;
    asep.g.updateMatrixWorld(true);
    asep.lenganKi.localToWorld(tangan.set(0, -0.3, 0.02));
    const ujung = V(tangan.x - 0.36, tangan.y + 1.4, tangan.z - 1);
    tabung(
      batang,
      [
        tangan.clone(),
        V(tangan.x - 0.12, tangan.y + 0.8, tangan.z - 0.36),
        ujung,
      ],
      20,
      0.02,
    );
    tabung(senar, [ujung, V(ujung.x, -0.1, ujung.z - 0.2)], 4, 0.006);
  };

  // ---- lentera di tiang dermaga ----
  const lentera = new THREE.Group();
  mesh(
    new THREE.SphereGeometry(0.12, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xffe2a0 }),
    0,
    0,
    0,
    lentera,
  );
  lentera.add(pendar(0xff9a3c, 1.5));
  lentera.position.set(0, 0.6, 1.48);
  scene.add(lentera);
  const hangat = new THREE.PointLight(0xffc48a, 9, 12, 1.6);
  hangat.position.set(0.3, 1.9, 5.2);
  scene.add(hangat);

  const cipratan = buatCipratan(
    scene,
    new THREE.MeshBasicMaterial({ color: 0xe4f8ff }),
    [
      [W.ikan + 0.1, 0.6, 1.1, 0.7],
      [W.naik + 0.05, 0.62, 0.7, 0.9],
      [W.ludah - 0.12, 0.3, 1.9, 0.75],
      [W.turun + 0.25, 0.62, 0.7, 1],
    ],
  );

  // ---- naskah gerak ----
  const mancing: Pose = { kiri: [0.95, 0.2], hadap: 0.2 };
  const gerakAsep: [number, Pose][] = [
    [0, { ...mancing, kepala: [0.12, 0, 0.12] }],
    [T("e8a1"), { ...mancing, kanan: [0.7, 0.7], kepala: [0.05, 0.1, -0.1] }],
    [Frasa("e8a1", 2), { ...mancing, kepala: [0.32, 0, 0.1] }],
    [W.datang, { ...mancing, hadap: 0.4, kepala: [0, 0.25, 0] }],
    [
      T("e8a2"),
      { ...mancing, kanan: [1, 0.6], hadap: 0.35, kepala: [-0.05, 0.2, 0.1] },
    ],
    [
      Frasa("e8a2", 1),
      { ...mancing, kanan: [0.6, 1.2], hadap: 0.3, kepala: [0.1, 0.1, -0.12] },
    ],
    [W.kaget, { kiri: [0.3, 1.6], kanan: [0.3, 1.6], mata: 1.4 }],
    [W.malam, { ...mancing, kepala: [0, -0.1, 0.05] }],
    [
      W.naik + 0.5,
      { ...mancing, hadap: 0.05, kepala: [0, -0.15, 0], mata: 1.1 },
    ],
    [W.sentuh, { ...mancing, hadap: 0, kepala: [0, -0.1, -0.12], mata: 1.45 }],
    [
      T("e8a4"),
      { ...mancing, hadap: 0, kepala: [0.04, 0.12, -0.12], mata: 1.4 },
    ],
    [
      W.ludah + 0.08,
      { kiri: [1.6, -0.4], kanan: [1.6, -0.4], kepala: [0.15, -0.3, -0.1] },
    ],
    [
      W.tamat,
      {
        kiri: [0.05, 0.4],
        kanan: [0.05, 0.4],
        hadap: 0.2,
        kepala: [0, 0.3, 0],
      },
    ],
    [
      Selesai("e8u4") + 0.25,
      { kanan: [0.5, 2.5], hadap: 0, kepala: [0.25, 0.75, 0], mata: 0.9 },
    ],
  ];
  const gerakUjang: [number, Pose][] = [
    [0, { hadap: -0.4 }],
    [T("e8u1"), { kiri: [0.8, 0.6], hadap: -0.35, kepala: [0, -0.15, 0.06] }],
    [T("e8a2"), { hadap: -0.4, kepala: [0, -0.15, 0] }],
    [W.bisik, { kiri: [2.05, -0.4], hadap: 0, kepala: [0.12, 0, -0.1] }],
    [
      Frasa("e8u2", 1),
      {
        kiri: [2.05, -0.4],
        kanan: [0.8, 0.7],
        kepala: [0.08, 0, 0.1],
        mata: 1.2,
      },
    ],
    [
      W.ikan,
      { kanan: [1.2, 0.9], hadap: 0.4, kepala: [0, 0.25, 0], mata: 1.1 },
    ],
    [
      Frasa("e8u3", 1),
      { kanan: [0.9, 1.2], kiri: [0.6, 0.6], hadap: 0.25, kepala: [0, 0, 0.1] },
    ],
    [
      Frasa("e8u3", 3),
      {
        kanan: [0.4, 2.1],
        kiri: [0.4, 1.4],
        hadap: 0.1,
        kepala: [-0.08, 0, 0],
      },
    ],
    [W.tamat, { hadap: -0.45, kepala: [0, -0.2, 0] }],
    [
      Selesai("e8u4") + 0.1,
      { kiri: [2, -0.35], hadap: -0.2, kepala: [-0.05, 0.25, 0], mata: 0.8 },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.6, 8), ke: b(0, 1.5, 6.2), lama: 1.3 },
      { mulai: W.datang, dari: b(0.04, 1.45, 6.2), ke: b(0.04, 1.45, 5.8) },
      { mulai: W.bisik, dari: b(0.5, 1.3, 4.3), ke: b(0.5, 1.3, 3.5) },
      { mulai: W.kaget, dari: b(-0.5, 1.35, 4.2), ke: b(-0.5, 1.35, 3.8) },
      { mulai: W.ikan, dari: b(0, 1.5, 6.1), ke: b(0, 1.45, 5.8), lama: 1 },
      {
        mulai: Frasa("e8u3", 1),
        dari: b(0.1, 1.3, 5.8),
        ke: b(0.12, 1.25, 5.2),
      },
      { mulai: Frasa("e8u3", 3), dari: b(0, 1.45, 5.8), ke: b(0, 1.5, 6.2) },
      { mulai: W.malam, dari: b(0, 1.55, 7.4), ke: b(0, 1.5, 6), lama: 2.4 },
      { mulai: T("e8a4"), dari: b(0, 1.5, 5.6), ke: b(0, 1.45, 4.9) },
      { mulai: W.jijik, dari: b(0, 1.5, 5.9), ke: b(0, 1.5, 6.1) },
      { mulai: W.tamat, dari: b(0, 1.45, 6), ke: b(0, 1.45, 5.5) },
    ],
    Z_SAUNG,
    TOTAL_DETIK,
  );

  const pipi = V(0, 0, 0);
  const mulutIkan = V(0, 0, 0);

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    const gelap = d >= W.malam;
    [asep.g, ujang.g, papan, lele, kumisPanjang].forEach(
      (o) => (o.visible = false),
    );
    janggut.visible = false;

    if (d < W.datang) {
      taruh(asep.g, -0.62, 0, Z);
      taruh(papan, 0.62, 0, 2.5);
      const k = halus(d / 0.55);
      janggut.visible = true;
      janggut.scale.set(0.6 + 0.4 * k, Math.max(0.05, k), 0.6 + 0.4 * k);
    } else if (d < W.bisik) {
      taruh(asep.g, -0.56, 0, Z);
      taruh(ujang.g, 0.6, 0, Z);
    } else if (d < W.kaget) taruh(ujang.g, 0.5, 0, Z);
    else if (d < W.ikan) taruh(asep.g, -0.5, loncat(d, W.kaget + 0.1), Z);
    else if (!gelap) taruh(ujang.g, -0.66, 0, Z);
    else {
      taruh(asep.g, -0.55, loncat(d, W.sentuh, 0.08, 0.25), Z);
      if (d >= W.tamat)
        taruh(ujang.g, 2.2 - 1.6 * halus((d - W.tamat) / 0.35), 0, Z);
    }

    asep.pose(d, gerakAsep, mulutPada("asep", d));
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));
    tataJoran(asep.g.visible && d < W.ludah && !antara(W.kaget, W.ikan));
    lalat.forEach((l, i) => {
      l.visible = asep.g.visible;
      const s = d * (2.6 + i * 0.5) + i * 1.9;
      l.position.set(
        asep.g.position.x + Math.cos(s) * (0.5 + 0.06 * Math.sin(d * 7 + i)),
        1.62 + Math.sin(d * 3.1 + i * 2) * 0.2,
        Z + 0.12 + Math.sin(s) * 0.45,
      );
      l.rotation.y = -s;
    });

    // ---- ikan ----
    const rasa = (daftar: THREE.Mesh[], mulai: number) =>
      daftar.forEach((m, i) => {
        const k = gelap ? 0 : muncul(d, mulai + i * 0.03, 0.25);
        m.visible = k > 0;
        m.scale.setScalar(
          Math.max(0.001, k * (1 + 0.18 * Math.sin(d * 9 + i))),
        );
      });
    rasa(rasaKumis, W.ikan + 0.55);
    rasa(rasaKulit, Frasa("e8u3", 1));
    let julur = 0;
    if (antara(W.ikan, W.malam)) {
      const k = muncul(d, W.ikan + 0.1, 0.5);
      julur = muncul(d, Frasa("e8u3", 3), 0.3);
      taruh(lele, 0.6, -1.3 + k * 1.87, 1.2);
      lele.scale.setScalar(2.7);
      lele.rotation.set(
        -0.62 + Math.sin(d * 3) * 0.04,
        Math.sin(d * 1.8) * 0.16 - 0.1,
        Math.sin(d * (julur ? 9 : 3)) * (julur ? 0.12 : 0.05),
      );
    } else if (gelap) {
      const naik = halus((d - W.naik) / 1.1);
      const turun = Math.pow(jepit((d - W.turun) / 0.5), 2);
      const geleng = jepit((d - W.jijik - 0.15) / 0.15) * (d < W.ludah ? 1 : 0);
      julur = antara(W.jijik + 0.1, W.turun + 0.4) ? 1 : 0;
      taruh(
        lele,
        0.72,
        -2 + naik * 2.35 - turun * 2.6 + Math.sin(d * 2) * 0.03,
        -0.35,
      );
      lele.visible = naik > 0 && turun < 1;
      lele.scale.setScalar(4.1);
      lele.rotation.set(
        -0.7 + (antara(W.ludah - 0.12, W.ludah + 0.2) ? 0.16 : 0),
        -0.22 + geleng * Math.sin(d * 34) * 0.16,
        geleng * Math.sin(d * 34 + 1) * 0.08,
      );
      const ulur =
        halus((d - W.sentuh + 0.45) / 0.45) * (1 - halus((d - W.jijik) / 0.25));
      if (ulur > 0.02) {
        lele.updateMatrixWorld(true);
        asep.g.updateMatrixWorld(true);
        lele.localToWorld(mulutIkan.set(-0.07, -0.005, 0.52));
        const colek = Math.abs(Math.sin((d - W.sentuh) * 5)) * 0.05;
        asep.kepala.localToWorld(pipi.set(0.33 + colek, -0.08, 0.17));
        const ujung = mulutIkan.clone().lerp(pipi, ulur);
        const t1 = mulutIkan.clone().lerp(ujung, 0.35);
        t1.y += 0.26 * ulur + Math.sin(d * 5) * 0.03;
        const t2 = mulutIkan.clone().lerp(ujung, 0.75);
        t2.y -= 0.1 * ulur + Math.sin(d * 5 + 1) * 0.03;
        tabung(kumisPanjang, [mulutIkan.clone(), t1, t2, ujung], 40, 0.034);
        kumisPanjang.visible = true;
      }
    }
    lidah.visible = julur > 0;
    lidah.scale.set(0.9, 0.45, Math.max(0.01, 1.7 * julur));
    senyum.visible = !julur;
    const jijik = antara(W.jijik, W.turun + 0.5);
    const kedip = jijik ? 0.35 : (d + 0.6) % 2.3 < 0.12 ? 0.12 : 1;
    mata.forEach((m) => (m.scale.y = kedip));

    cipratan(d);
    lentera.visible = hangat.visible = gelap;
    tataLatar(d, gelap);
    // Lima jam menunggu: bayangan menyapu cepat selama judul.
    if (d < 0.55) {
      const s = 1 - halus(d / 0.55);
      scene.traverse((o) => {
        if (o instanceof THREE.DirectionalLight) o.position.x = 6 - s * 16;
      });
    }
    tataKamera(
      d,
      kamera,
      antara(W.naik, W.naik + 0.5) || antara(W.turun + 0.2, W.turun + 0.5)
        ? 0.02
        : 0,
    );
  };
  return { scene, tata, kabut, lensa };
};
