import * as THREE from "three";
import { CAHAYA_ALAMI } from "./alami";
import { buatCahaya, buatLangit, halus, kanvas, muncul } from "./alat";
import { bidik as b, buatKamera, loncat, taruh, Z } from "./alat-adegan";
import { buatBulan, buatPeluit, type Gerak, joget, pemain } from "./babak";
import { buatKit } from "./kit";
import { CAHAYA_MALAM } from "./latar-kolam";
import { buatLatarWarung, CERAH, Z_PAPAN } from "./latar-warung";
import type { Pose } from "./tokoh";
import { EP26 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP26;

export const WAKTU_JOGET = {
  utang: Frasa("e26s1", 1) - 0.05,
  stop: T("e26k1") - 0.65,
  aturan: Frasa("e26k1", 1),
  musik: T("e26musik") - 0.05,
  galak: T("e26s2") - 0.1,
  heran: T("e26a1") - 0.1,
  maaf: T("e26s3") - 0.1,
  malam: T("e26p1") + 0.45,
  pesta: T("e26a2") - 0.1,
  bukan: T("e26k2") - 0.1,
  kenapa: T("e26a3") - 0.1,
  listrik: T("e26k3") - 0.1,
};
const W = WAKTU_JOGET;
const PADAM = { ...CAHAYA_MALAM, lampu: 0, kuat: 0.6, isi: 0.55 };

/** `dekat`: dibuka dengan wajah Bu Siti memenuhi layar, lalu mundur memperlihatkan Asep. */
export const buatMarahJoget = (dekat = false) => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { pendar, tataLangit } = buatLangit(scene, true);
  const { papanBaru, tataWarung } = buatLatarWarung(kit, pendar, true);
  papanBaru.visible = false;
  const bulan = buatBulan(kit, pendar);

  // ---- pengeras suara dan not balok ----
  const speaker = [-1, 1].map((s) => {
    const g = new THREE.Group();
    mesh(new THREE.BoxGeometry(0.62, 1.15, 0.5), M(0x3a3038), 0, 0.58, 0, g);
    mesh(new THREE.BoxGeometry(0.66, 0.06, 0.54), M(0xf2c230), 0, 1.17, 0, g);
    const bunyi = [
      [0.36, 0.22],
      [0.86, 0.14],
    ].map(([y, r]) => {
      const c = mesh(
        new THREE.CylinderGeometry(r, r, 0.05, 30).rotateX(Math.PI / 2),
        M(0x8a8490),
        0,
        y,
        0.25,
        g,
      );
      mesh(
        new THREE.SphereGeometry(r * 0.42, 18, 12),
        M(0x1c181c),
        0,
        0,
        0.02,
        c,
      ).scale.z = 0.5;
      return c;
    });
    g.position.set(s * 1.38, 0, 1.5);
    g.rotation.y = -s * 0.25;
    scene.add(g);
    return { g, bunyi };
  });
  const notTex = kanvas(128, 128, (c) => {
    c.fillStyle = "#fff";
    c.beginPath();
    c.ellipse(38, 98, 22, 16, -0.4, 0, 7);
    c.ellipse(94, 86, 22, 16, -0.4, 0, 7);
    c.fill();
    c.fillRect(52, 24, 9, 74);
    c.fillRect(107, 12, 9, 74);
    c.beginPath();
    c.moveTo(52, 24);
    c.lineTo(116, 10);
    c.lineTo(116, 32);
    c.lineTo(52, 46);
    c.fill();
  });
  const not = Array.from({ length: 14 }, (_, i) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: notTex,
        color: CERAH[i % CERAH.length],
        transparent: true,
        depthWrite: false,
      }),
    );
    scene.add(s);
    return s;
  });
  // Urat marah di kepala Bu Siti
  const urat = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const a = mesh(
      new THREE.TorusGeometry(0.05, 0.013, 8, 14, Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xe5262b }),
      Math.cos((i * Math.PI) / 2 + Math.PI / 4) * 0.095,
      Math.sin((i * Math.PI) / 2 + Math.PI / 4) * 0.095,
      0,
      urat,
    );
    a.rotation.z = (i * Math.PI) / 2 + Math.PI;
    a.castShadow = false;
  }
  scene.add(urat);

  // ---- tokoh ----
  const asep = pemain(kit, "asep", 1);
  const siti = pemain(kit, "siti", 2.3);
  const kades = pemain(kit, "kades", 0.6);
  const ujang = pemain(kit, "ujang", 3.7);
  const peluit = buatPeluit(kit, kades);
  const warga = ["nining", "aki", "chef", "ibu", "rara", "dedi"].map((n, i) =>
    pemain(kit, n, 4 + i * 1.3),
  );
  const TEMPAT = [
    [-1.32, 1.1],
    [1.32, 1.1],
    [-0.55, 0.45],
    [0.55, 0.45],
    [-1.55, -0.3],
    [1.55, -0.3],
  ];

  // ---- naskah gerak ----
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const gerakSiti: Gerak = [
    [0, { ...PINGGANG, kiri: [1.55, 0.2], hadap: -0.45, mata: 1.15 }],
    [
      Frasa("e26s1", 1),
      {
        hadap: -0.45,
        kiri: [1.7, 0.4],
        kanan: [0.5, 1.7],
        kepala: [0.1, -0.05, 0],
        mata: 1.25,
      },
    ],
    [W.stop, { ...PINGGANG, hadap: -0.05, kepala: [0, 0.35, 0], mata: 1.35 }],
    [W.aturan, { ...PINGGANG, hadap: 0.1, kepala: [0.05, 0.2, 0], mata: 0.8 }],
    [W.musik, { hadap: 0, mata: 1 }],
    [W.galak, { hadap: -0.2, kepala: [0.06, -0.1, 0], mata: 1.15 }],
    [W.heran, { hadap: -0.1, kepala: [-0.05, 0, 0], mata: 0.8 }],
    [W.maaf, { hadap: -0.1, kepala: [-0.12, 0, 0], mata: 0.6 }],
    [W.malam, { hadap: 0 }],
  ];
  const gerakAsep: Gerak = [
    [
      0,
      {
        hadap: 0.35,
        kiri: [1.4, 0.3],
        kanan: [1.4, 0.3],
        kepala: [0.1, 0.1, 0.1],
        mata: 1.35,
      },
    ],
    [W.stop, { hadap: 0.35, kepala: [0, 0.25, 0], mata: 1.3 }],
    [W.musik, { hadap: 0.3, kepala: [0, 0.1, 0], mata: 1.25 }],
    [W.galak, { hadap: 0.2, mata: 1 }],
    [W.heran, { hadap: 0.25, kepala: [0, 0.1, 0], mata: 1.15 }],
    [
      W.malam,
      { hadap: 0.6, kiri: [0.3, 0.6], kepala: [0, 0.15, 0], mata: 1.4 },
    ],
    [
      Frasa("e26a2", 1),
      { hadap: 0.4, kanan: [1, 1], kepala: [0, 0.1, 0.12], mata: 1.1 },
    ],
    [W.bukan, { hadap: 0.45, kepala: [0.05, 0.1, 0], mata: 1.2 }],
    [
      W.kenapa,
      {
        hadap: 0.35,
        kiri: [0.6, 1.3],
        kanan: [0.6, 1.3],
        kepala: [0, 0.1, 0.1],
        mata: 1.1,
      },
    ],
    [W.listrik + 0.2, { hadap: 0.2, kepala: [0, 0.1, 0], mata: 1.5 }],
  ];
  const gerakKades: Gerak = [
    [0, { hadap: 0, kiri: [1.9, -0.2], mata: 1.2 }],
    [
      T("e26k1") - 0.1,
      { hadap: 0, kiri: [1.6, 0.35], kanan: [0.1, 0.9], mata: 1.2 },
    ],
    [
      W.aturan,
      {
        hadap: 0,
        kiri: [1.9, 0.3],
        kanan: [0.1, 0.9],
        kepala: [0.05, 0, 0.08],
      },
    ],
    [W.malam, { hadap: -0.35, mata: 0.85 }],
    [W.listrik, { hadap: -0.1, kepala: [0.08, 0, 0], mata: 1.25 }],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      ...(dekat
        ? [
            {
              mulai: 0,
              dari: b(0.62, 1.3, 3.25),
              ke: b(0.62, 1.3, 2.95),
              lama: 1.1,
            },
            {
              mulai: W.utang,
              dari: b(0.62, 1.3, 2.95),
              ke: b(0, 1.42, 5.8),
              lama: 0.45,
            },
          ]
        : [{ mulai: 0, dari: b(0, 1.6, 7.8), ke: b(0, 1.42, 5.8), lama: 1 }]),
      { mulai: W.stop, dari: b(0, 1.45, 6.4), ke: b(0, 1.42, 6), lama: 0.5 },
      { mulai: W.musik, dari: b(0, 1.4, 5.8), ke: b(0, 1.4, 6.3) },
      { mulai: W.galak, dari: b(0.5, 1.4, 4.4), ke: b(0.5, 1.4, 3.9) },
      { mulai: W.heran, dari: b(0, 1.42, 5.9), ke: b(0, 1.4, 5.5) },
      { mulai: W.maaf, dari: b(0, 1.4, 5.7), ke: b(0, 1.42, 6.2) },
      { mulai: W.malam, dari: b(0, 1.7, 8.6), ke: b(0, 1.55, 7.2), lama: 2.6 },
      { mulai: W.bukan, dari: b(0, 1.42, 5.7), ke: b(0, 1.4, 5.3) },
      {
        mulai: W.listrik,
        dari: b(0, 1.42, 5.4),
        ke: b(0, 1.75, 8.8),
        lama: 1.6,
      },
    ],
    Z_PAPAN,
    TOTAL_DETIK,
  );
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_ALAMI[0].bawah, 18, 210);
  const muka = new THREE.PointLight(0xb9ccff, 0, 11, 1.4);
  muka.position.set(0, 2.6, 6);
  scene.add(muka);

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    const gelap = d >= W.malam;
    const semua = [asep, siti, kades, ujang, ...warga];
    semua.forEach((t) => {
      t.g.visible = false;
      t.g.rotation.z = 0;
      t.kaki.forEach((k) => (k.rotation.x = 0));
    });
    const marahSiti = d < W.heran || gelap;
    asep.pose(d, gerakAsep, mulutPada("asep", d));
    siti.pose(d, gerakSiti, mulutPada("siti", d), marahSiti);
    kades.pose(d, gerakKades, mulutPada("kades", d), gelap);
    ujang.pose(d, [[0, {}]], 0, true);
    peluit.visible = antara(W.stop, T("e26k1") - 0.05);
    // Ketukan dihitung dari awal lagu supaya goyangnya pas dengan kendang
    const irama = d - (gelap ? W.malam : W.musik);

    if (!gelap) {
      const lebar = antara(W.stop, W.musik) ? 0.86 : 0.6;
      const geser = 0.6 + (lebar - 0.6) * halus((d - W.stop) / 0.25);
      const x = d < W.musik ? geser : 0.62;
      taruh(asep.g, -x, 0, Z);
      taruh(siti.g, x, 0, Z);
      if (antara(W.stop, W.musik)) {
        const m = muncul(d, W.stop, 0.35);
        taruh(kades.g, 0, loncat(d, W.stop, 0.2, 0.4), 2.35 + m * 0.35);
        kades.g.scale.set(1.1, Math.max(0.05, 1.1 * m), 1.1);
      } else if (d >= W.heran) {
        taruh(kades.g, 0, 0, 1.95);
        joget(kades, irama, 1.2, 0.9);
      }
      if (d >= W.musik) {
        const k = halus((d - W.musik) / 0.6);
        joget(siti, irama, 0, k);
        if (d >= W.musik + 1.1) joget(asep, irama, Math.PI, 0.95);
      }
    } else {
      taruh(asep.g, -0.62, 0, 3.2);
      taruh(kades.g, 0.62, 0, 3);
      const kuat = d >= W.listrik ? 1.35 : 0.9;
      joget(kades, irama, 0, kuat);
      const lihat = d < W.bukan || d >= W.listrik;
      taruh(siti.g, -0.05, 0, 1.85);
      joget(siti, irama, 0.6, kuat);
      siti.g.visible = lihat;
      taruh(ujang.g, 0.95, 0, -0.5);
      warga.forEach((t, i) => {
        t.pose(d, [[0, { hadap: 0 }]], 0, true);
        taruh(t.g, TEMPAT[i][0], 0, TEMPAT[i][1]);
        joget(t, irama, i * 0.25, kuat);
      });
      ujang.g.visible = false;
    }

    speaker.forEach(({ g, bunyi }, i) => {
      g.visible = antara(W.musik, W.malam);
      const m = muncul(d, W.musik + i * 0.08, 0.3);
      const dentum = Math.pow(
        Math.abs(Math.cos((irama * Math.PI * 138) / 60)),
        6,
      );
      g.scale.set(1, Math.max(0.01, m * (1 + dentum * 0.05)), 1);
      bunyi.forEach((c) => c.scale.setScalar(1 + dentum * 0.12));
    });
    not.forEach((s, i) => {
      const f = (irama * 0.45 + i * 0.137) % 1;
      s.visible = antara(W.musik + 0.1, W.malam);
      s.position.set(
        (i % 2 ? 1 : -1) * (1.15 - f * 0.25) + Math.sin(irama * 3 + i) * 0.12,
        1.2 + f * 1.8,
        1.75,
      );
      s.scale.setScalar(0.34 * Math.sin(Math.PI * Math.max(0, f)) + 0.001);
    });
    urat.visible = d < W.musik || antara(W.galak, W.heran);
    urat.position.set(
      siti.g.position.x + 0.17,
      1.62 + siti.g.position.y,
      siti.g.position.z + 0.4,
    );
    urat.scale.setScalar(1 + 0.18 * Math.sin(d * 14));

    bulan.visible = gelap;
    muka.intensity = gelap ? 5 : 0;
    const w = gelap ? PADAM : CAHAYA_ALAMI[0];
    tataLangit(d, w, false);
    tataCahaya(w);
    kabut.color.setHex(w.bawah);
    tataWarung(d, w.lampu, false);
    tataKamera(d, kamera, antara(W.stop, W.stop + 0.3) ? 0.025 : 0);
    if (antara(Selesai("e26k3"), TOTAL_DETIK)) asep.kepala.rotation.z += 0.12;
  };
  return { scene, tata, kabut, lensa };
};
