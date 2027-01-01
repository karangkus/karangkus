import * as THREE from "three";
import { buatCahaya, buatLangit, halus, jepit, muncul } from "./alat";
import { bidik as b, buatKamera, loncat, taruh, Z } from "./alat-adegan";
import { buatBulan, buatPeluit, type Gerak, pemain, telapak } from "./babak";
import { buatKit } from "./kit";
import { CAHAYA_MALAM } from "./latar-kolam";
import {
  buatLatarSawah,
  buatPematangLebar,
  type Rumpun,
  Z_SAUNG_SAWAH,
} from "./latar-sawah";
import type { Pose } from "./tokoh";
import { EP12 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = EP12;

export const WAKTU_KUNANG = {
  sindir: T("e12a1") - 0.1,
  ganggu: T("e12k2") - 0.1,
  siapa: T("e12a2") - 0.1,
  suruh: T("e12k3") - 0.1,
  klik: T("e12gelap") + 0.1,
  satu: T("e12gelap") + 0.95,
  puluhan: T("e12gelap") + 1.7,
  semua: T("e12gelap") + 2.4,
  jelas: T("e12u1") - 0.15,
  terang: Frasa("e12u1", 1),
  jomblo: T("e12a4") - 0.1,
  hinggap: T("e12hinggap"),
  suka: T("e12u2") - 0.1,
};
const W = WAKTU_KUNANG;

/** Setelah senter mati: lebih gelap, supaya kunang-kunang jadi bintangnya. */
const GELAP = { ...CAHAYA_MALAM, kuat: 0.4, isi: 0.36 };

export const buatKunangKunang = () => {
  const kit = buatKit();
  const { scene, M, mesh } = kit;
  const { pendar, tataLangit } = buatLangit(scene, true);
  const latar = buatLatarSawah(kit);
  latar.orang.visible = false;
  latar.air.visible = false;
  latar.pantulan.mesh.visible = false;
  latar.airJauh.color.setHex(0x55708a);
  buatPematangLebar(kit, latar);
  buatBulan(kit, pendar);
  latar.ladang(
    Array.from(
      { length: 46 * 13 },
      (_, i): Rumpun => ({
        x: -10.4 + (i % 46) * 0.46 + ((i * 7) % 5) * 0.03,
        z: 1.05 - Math.floor(i / 46) * 0.47,
        model: 0,
        skala: 1 + ((i * 13) % 7) * 0.03,
        putar: i * 1.7,
        warna: 0x5fae4a,
      }),
    ),
  );
  latar.tataJauh(1);

  // ---- tokoh dan senter ----
  const asep = pemain(kit, "asep", 1);
  const kades = pemain(kit, "kades", 0.6);
  const ujang = pemain(kit, "ujang", 3.7);
  const peluit = buatPeluit(kit, kades);
  const senter = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.24, 18).rotateX(Math.PI / 2),
    M(0xd23f4f),
    0,
    0,
    0,
    senter,
  );
  mesh(
    new THREE.CylinderGeometry(0.085, 0.05, 0.1, 22).rotateX(Math.PI / 2),
    M(0xe8e4d8),
    0,
    0,
    0.16,
    senter,
  );
  const kaca = mesh(
    new THREE.CircleGeometry(0.078, 24),
    new THREE.MeshBasicMaterial({ color: 0xfff3c0 }),
    0,
    0,
    0.212,
    senter,
  );
  const sorot = new THREE.Mesh(
    new THREE.ConeGeometry(0.55, 3.6, 36, 1, true)
      .translate(0, -1.8, 0)
      .rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader:
        "varying float k;void main(){k=clamp(position.z/3.6,0.0,1.0);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
      fragmentShader:
        "varying float k;void main(){gl_FragColor=vec4(1.0,0.93,0.68,0.3*pow(1.0-k,1.7));}",
    }),
  );
  sorot.position.z = 0.2;
  senter.add(sorot);
  const silau = pendar(0xfff0b0, 0.9);
  silau.position.z = 0.25;
  senter.add(silau);
  scene.add(senter);
  const cahayaSenter = new THREE.PointLight(0xffe9b0, 14, 9, 1.5);
  scene.add(cahayaSenter);
  // Cahaya lembut kunang-kunang di muka tokoh
  const hangat = new THREE.PointLight(0xe6ff9a, 0, 10, 1.4);
  hangat.position.set(0, 2.3, 4.7);
  scene.add(hangat);

  // ---- kunang-kunang ----
  const N = 230;
  const kunang = Array.from({ length: N }, (_, i) => {
    const g = pendar(i % 4 ? 0xd8ff5a : 0xfff27a, 0.34);
    const inti = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: g.material.map,
        color: 0xffffe0,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    inti.scale.setScalar(0.34);
    g.add(inti);
    const dekat = i % 5 === 0;
    const z = dekat
      ? 1.6 + ((i * 0.7548) % 1) * 2.6
      : 1.2 - ((i * 0.7548) % 1) * 9;
    const lebar = 1.5 + (4 - z) * 0.5;
    g.userData = {
      x: (((i * 0.618) % 1) * 2 - 1) * lebar,
      y: 0.35 + ((i * 0.5698) % 1) * (dekat ? 2.4 : 2.2 + (1.2 - z) * 0.16),
      z,
      f: (i * 0.37) % 1,
    };
    scene.add(g);
    return g;
  });
  // Yang satu ini punya badan, sebab ia akan hinggap di hidung Asep
  const si = new THREE.Group();
  mesh(
    new THREE.SphereGeometry(0.035, 18, 14),
    M(0xc8552f),
    0,
    0,
    0,
    si,
  ).scale.set(0.8, 0.8, 1.3);
  const perut = mesh(
    new THREE.SphereGeometry(0.046, 18, 14),
    new THREE.MeshBasicMaterial({ color: 0xf4ff8a }),
    0,
    -0.006,
    0.055,
    si,
  );
  const sayap = [-1, 1].map((s) => {
    const m = mesh(
      new THREE.SphereGeometry(0.035, 14, 10),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.55,
      }),
      s * 0.035,
      0.05,
      -0.01,
      si,
    );
    m.scale.set(0.8, 1.1, 0.4);
    m.castShadow = false;
    return m;
  });
  const sinar = pendar(0xdcff5a, 0.3);
  si.add(sinar);
  scene.add(si);
  const hati = new THREE.Shape();
  hati.moveTo(0, -0.1);
  hati.bezierCurveTo(-0.16, 0.02, -0.1, 0.14, 0, 0.06);
  hati.bezierCurveTo(0.1, 0.14, 0.16, 0.02, 0, -0.1);
  const cinta = Array.from({ length: 5 }, () => {
    const m = new THREE.Mesh(
      new THREE.ShapeGeometry(hati, 16),
      new THREE.MeshBasicMaterial({ color: 0xff5f86, side: THREE.DoubleSide }),
    );
    scene.add(m);
    return m;
  });

  // ---- naskah gerak ----
  const PINGGANG: Pose = { kiri: [0.1, 0.9], kanan: [0.1, 0.9] };
  const nyenter: Pose = { kanan: [1.35, 0.1] };
  const kagum: Pose = {
    kiri: [0.3, 0.7],
    kanan: [0.3, 0.7],
    kepala: [-0.2, 0.15, 0],
    mata: 1.35,
  };
  const gerakAsep: Gerak = [
    [0, { ...nyenter, hadap: 0.25, kepala: [0, 0.2, 0.05] }],
    [T("e12k1"), { ...nyenter, hadap: 0.35, kepala: [0, 0.2, 0], mata: 1.35 }],
    [
      W.sindir,
      {
        ...nyenter,
        kiri: [0.4, 1.3],
        hadap: 0.35,
        kepala: [-0.05, 0.1, 0.12],
        mata: 0.85,
      },
    ],
    [W.ganggu, { ...nyenter, hadap: 0.35, kepala: [0, 0.1, 0], mata: 1.15 }],
    [
      W.siapa,
      {
        ...nyenter,
        kiri: [0.5, 1.6],
        hadap: 0.1,
        kepala: [0, -0.35, 0.05],
        mata: 1.2,
      },
    ],
    [W.suruh, { ...nyenter, hadap: 0.35, kepala: [0.1, 0.1, 0] }],
    [W.klik, { hadap: 0.05, kepala: [0, 0, 0], mata: 1.2 }],
    [W.satu, { hadap: 0, kepala: [-0.05, 0.4, 0], mata: 1.3 }],
    [W.puluhan, kagum],
    [T("e12a3") - 0.1, { ...kagum, kiri: [0.6, 1.5], kanan: [0.6, 1.5] }],
    [W.jelas, { hadap: 0.35, kepala: [-0.05, 0.1, 0.05] }],
    [
      W.jomblo,
      {
        hadap: 0.2,
        kiri: [1.7, -0.35],
        kanan: [1.7, -0.35],
        kepala: [0.12, 0.1, 0.1],
        mata: 1.1,
      },
    ],
    [W.hinggap, { hadap: 0, kepala: [0, 0, 0], mata: 1.25 }],
    [T("e12a5") - 0.1, { hadap: 0, kepala: [-0.05, 0, 0.05], mata: 1.4 }],
    [
      W.suka,
      { hadap: 0.15, kiri: [0.3, 0.5], kepala: [-0.03, 0.1, 0.1], mata: 1.2 },
    ],
  ];
  const gerakKades: Gerak = [
    [0, { hadap: -0.4, kiri: [1.9, -0.2], mata: 1.2 }],
    [
      T("e12k1") - 0.1,
      {
        ...PINGGANG,
        kiri: [1.5, 0.25],
        hadap: -0.4,
        kepala: [0.05, -0.1, 0],
        mata: 1.2,
      },
    ],
    [W.sindir, { ...PINGGANG, hadap: -0.4, mata: 0.8 }],
    [
      W.ganggu,
      {
        hadap: -0.3,
        kiri: [0.8, 1.1],
        kanan: [0.1, 0.9],
        kepala: [0, -0.1, 0.06],
        mata: 1.15,
      },
    ],
    [
      W.suruh,
      { hadap: -0.35, kiri: [1, 0.4], kepala: [0.1, -0.1, 0], mata: 0.8 },
    ],
  ];
  const gerakUjang: Gerak = [
    [
      W.jelas - 1,
      { hadap: -0.3, kiri: [0.9, 1.2], kepala: [-0.08, -0.15, 0.05] },
    ],
    [
      W.terang,
      {
        hadap: -0.35,
        kiri: [1.9, 0.1],
        kanan: [0.1, 0.9],
        kepala: [0, -0.1, -0.06],
      },
    ],
    [W.jomblo, { hadap: -0.4, ...PINGGANG, kepala: [0.08, -0.1, 0] }],
    [W.hinggap, { hadap: -0.45, kepala: [0.05, -0.15, 0] }],
    [
      W.suka,
      { hadap: -0.35, kiri: [1.35, 0.1], kepala: [0, -0.1, 0.08], mata: 0.85 },
    ],
    [
      Frasa("e12u2", 1),
      { ...PINGGANG, hadap: -0.2, kepala: [0.08, 0, -0.1], mata: 0.8 },
    ],
  ];

  const { lensa, tataKamera } = buatKamera(
    [
      { mulai: 0, dari: b(0, 1.6, 7.6), ke: b(0, 1.42, 6), lama: 1 },
      { mulai: W.sindir, dari: b(0, 1.42, 6), ke: b(0, 1.4, 5.5) },
      { mulai: W.klik, dari: b(0, 1.45, 5.6), ke: b(0, 1.5, 6), lama: 1 },
      {
        mulai: W.puluhan,
        dari: b(0, 1.5, 6),
        ke: b(0, 2, 8.6, Z, 1.9),
        lama: 2.4,
      },
      { mulai: W.jelas, dari: b(0, 1.5, 6.1), ke: b(0, 1.42, 5.5) },
      { mulai: W.jomblo, dari: b(0, 1.42, 5.6), ke: b(0, 1.4, 5.2) },
      { mulai: W.hinggap, dari: b(-0.5, 1.4, 4), ke: b(-0.5, 1.4, 3), lama: 1 },
      { mulai: W.suka, dari: b(0, 1.42, 5.3), ke: b(0, 1.55, 6.8) },
    ],
    Z_SAUNG_SAWAH,
    TOTAL_DETIK,
  );
  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(CAHAYA_MALAM.bawah, 16, 170);
  const v = new THREE.Vector3();

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const nyala = d < W.klik;
    [asep.g, kades.g, ujang.g].forEach((o) => (o.visible = false));
    asep.pose(d, gerakAsep, mulutPada("asep", d));
    kades.pose(d, gerakKades, mulutPada("kades", d));
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));

    const x = d >= W.puluhan && d < W.jelas ? 0.5 : 0.58;
    taruh(asep.g, -x, loncat(d, 0.35, 0.14, 0.35), Z);
    if (d < W.jelas) taruh(kades.g, x, 0, Z);
    else if (d < W.hinggap || d >= W.suka) taruh(ujang.g, x, 0, Z);
    peluit.visible = d < T("e12k1") - 0.1;

    // ---- senter ----
    telapak(asep, true, v);
    taruh(senter, v.x + 0.02, v.y + 0.02, v.z + 0.1);
    senter.visible = d < W.jelas;
    const ayun = Math.sin(d * 1.7) * 0.14;
    senter.rotation.set(nyala ? -0.16 : 0.9, nyala ? 0.42 + ayun : 0, 0);
    sorot.visible = silau.visible = nyala;
    kaca.visible = true;
    (kaca.material as THREE.MeshBasicMaterial).color.setHex(
      nyala ? 0xfff3c0 : 0x3c4048,
    );
    cahayaSenter.intensity = nyala ? 4.5 : 0;
    cahayaSenter.position.set(ayun, 1.9, 4.9);

    // ---- kunang-kunang menyala bertahap ----
    kunang.forEach((g, i) => {
      const u = g.userData;
      const mulai =
        i === 0
          ? W.satu
          : i < 26
            ? W.puluhan + i * 0.025
            : W.semua + ((i * 0.618) % 1) * 1.2;
      const k = muncul(d, mulai, 0.4);
      g.visible = k > 0;
      if (!g.visible) return;
      // Kedipan: naik cepat, padam perlahan
      const f = (d * 0.62 + u.f) % 1;
      const terang =
        i === 0 && d < W.puluhan
          ? 1
          : f < 0.12
            ? f / 0.12
            : Math.exp(-(f - 0.12) * 3.4);
      const redup = d >= W.jelas && u.z > 1.4 ? 0.55 : 1;
      g.position.set(
        (i === 0 ? 0.05 : u.x) + Math.sin(d * 0.7 + i) * 0.16,
        (i === 0 ? 1.75 : u.y) + Math.sin(d * 0.9 + i * 2.1) * 0.12,
        i === 0 ? 2.4 : u.z,
      );
      const s = (0.12 + 0.88 * terang) * k * redup;
      g.scale.setScalar(0.4 * s + 0.02);
      g.material.opacity = Math.min(1, 0.15 + terang);
      (g.children[0] as THREE.Sprite).material.opacity = terang;
    });
    hangat.intensity =
      4.5 * halus((d - W.puluhan) / 2) * (0.9 + 0.1 * Math.sin(d * 3));

    // ---- si kunang-kunang yang naksir ----
    const u = halus((d - W.hinggap + 0.5) / 1.1);
    si.visible = d >= W.hinggap - 0.5;
    asep.g.updateMatrixWorld(true);
    asep.kepala.localToWorld(v.set(0, 0, 0.43));
    si.position.set(
      v.x + (1 - u) * (1.3 + Math.sin(d * 5) * 0.2),
      v.y + (1 - u) * 0.8 + Math.sin(d * 6) * 0.12 * (1 - u),
      v.z + (1 - u) * 0.3,
    );
    si.scale.setScalar(1.7);
    si.rotation.set(0.15, 1.25, 0);
    sayap.forEach((m, i) => {
      m.rotation.z = (i ? 1 : -1) * (u < 1 ? Math.sin(d * 60) * 0.7 : 0.35);
    });
    const kedip = Math.sin(d * 9) > 0 ? 1 : 0.18;
    sinar.material.opacity = kedip;
    (perut.material as THREE.MeshBasicMaterial).color.setHex(
      kedip === 1 ? 0xf4ff9a : 0x8a9a3a,
    );
    if (u >= 1) {
      // Mata Asep juling menatap hidungnya
      asep.mata.forEach((o) => {
        const asal = (o.userData.x ??= o.position.x);
        o.position.x = asal - Math.sign(asal) * 0.035;
      });
    } else
      asep.mata.forEach((o) => {
        if (o.userData.x !== undefined) o.position.x = o.userData.x;
      });
    cinta.forEach((m, i) => {
      const f = ((d - W.suka) * 0.55 + i * 0.2) % 1;
      m.visible = d >= W.suka + i * 0.3;
      m.position.set(
        v.x + 0.1 + Math.sin(f * 6 + i) * 0.1,
        v.y + 0.42 + f * 0.8,
        v.z + 0.1,
      );
      m.scale.setScalar(Math.sin(Math.PI * jepit(f)) * 1.1 + 0.001);
    });

    const w = nyala ? CAHAYA_MALAM : GELAP;
    tataLangit(d, w, false);
    tataCahaya(w);
    kabut.color.setHex(w.bawah);
    latar.angin.waktu.value = d;
    tataKamera(d, kamera);
    if (d >= Selesai("e12u2")) asep.kepala.rotation.z += Math.sin(d * 5) * 0.05;
  };
  return { scene, tata, kabut, lensa };
};
