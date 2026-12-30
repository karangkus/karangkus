import * as THREE from "three";
import { buatAngin, buatBukit, buatGunung } from "./alami";
import { kanvas } from "./alat";
import type { Kit } from "./kit";

export const Z_PAPAN = -2.35;
export const CERAH = [
  0xe5483b, 0xf2c230, 0x3f8fd8, 0x44a85b, 0xffffff, 0xe67e22,
];

/**
 * Warung Bu Siti beserta halaman, lampu, meja, dan kampung di belakangnya.
 * `alami`: gunung dan bukit bergradasi serta daun yang tertiup angin.
 */
export const buatLatarWarung = (
  kit: Kit,
  pendar: (warna: number, ukuran: number) => THREE.Sprite,
  alami = false,
) => {
  const { scene, M, MT, mesh, blendMesh } = kit;

  // ---- tanah ----
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.repeat.set(14, 14);
  mesh(
    new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0x96c95a, map: rumput }),
    0,
    0,
    0,
  );
  const pasir = kanvas(512, 512, (c) => {
    c.fillStyle = "#e6c993";
    c.fillRect(0, 0, 512, 512);
    // bercak dan kerikil bersebaran tetap (tanpa acak)
    for (let i = 0; i < 900; i++) {
      const x = (i * 197.3) % 512;
      const y = (i * 89.7 + (i % 13) * 31) % 512;
      c.fillStyle = i % 3 ? "rgba(176,132,78,.28)" : "rgba(255,240,205,.45)";
      c.beginPath();
      c.ellipse(x, y, 2 + (i % 5) * 1.6, 1 + (i % 4), i, 0, 7);
      c.fill();
    }
  });
  pasir.wrapS = pasir.wrapT = THREE.RepeatWrapping;
  pasir.repeat.set(8, 4);
  mesh(
    new THREE.PlaneGeometry(40, 19.2).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: pasir }),
    0,
    0.012,
    8.7,
  );
  // Jalan setapak batu dari tempat tokoh menuju warung
  for (let i = 0; i < 15; i++) {
    const b = mesh(
      new THREE.CylinderGeometry(0.27 + ((i * 7) % 4) * 0.03, 0.32, 0.06, 9),
      M([0xcfc6b4, 0xbdb39e, 0xd8d0c0][i % 3]),
      ((i % 3) - 1) * 0.62 + (((i * 5) % 4) - 1.5) * 0.05,
      0.03,
      1.6 - Math.floor(i / 3) * 0.72,
    );
    b.rotation.y = i;
  }
  for (let i = 0; i < 34; i++) {
    const x = -9 + i * 0.55;
    if (Math.abs(x) < 1.2) continue;
    mesh(
      new THREE.DodecahedronGeometry(0.12 + ((i * 7) % 5) * 0.022, 0),
      M(i % 3 ? 0xcfc5b0 : 0xb5aa95),
      x,
      0.05,
      -0.85 + ((i * 13) % 7) * 0.03,
    );
  }
  if (alami) {
    const merapi = buatGunung(38, 33, 1.4);
    merapi.position.set(-11, -2, -100);
    scene.add(
      merapi,
      buatBukit(-70, 11, 2.2, 0x7fa886, 420),
      buatBukit(-48, 6.2, 5.3, 0x6f9f5c, 460),
      buatBukit(-32, 2.7, 8.1, 0x639a48, 420),
    );
  } else
    [
      [-26, -48, 15, 0x6fa862],
      [2, -56, 20, 0x86b878],
      [26, -50, 16, 0x6a9e5e],
    ].forEach(([x, z, r, c]) =>
      mesh(new THREE.SphereGeometry(r, 28, 18), M(c), x, -r * 0.45, z),
    );

  // ---- warung (dimundurkan supaya selalu utuh di layar vertikal) ----
  const warung = new THREE.Group();
  warung.position.set(0, 0, -4.2);
  warung.scale.setScalar(0.76);
  scene.add(warung);
  warung.add(blendMesh("pondok_warung", null));

  const papan = (baris: [string, string], dasar: string, tepi: string) => {
    const g = new THREE.Group();
    const tex = kanvas(1024, 400, (c) => {
      c.fillStyle = tepi;
      c.fillRect(0, 0, 1024, 400);
      const gr = c.createLinearGradient(0, 0, 0, 400);
      gr.addColorStop(0, dasar);
      gr.addColorStop(1, tepi);
      c.fillStyle = gr;
      c.beginPath();
      c.roundRect(34, 34, 956, 332, 36);
      c.fill();
      c.strokeStyle = "#ffe9b0";
      c.lineWidth = 7;
      c.stroke();
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.lineJoin = "round";
      const tulis = (t: string, y: number, px: number, isi: string) => {
        c.font = `800 ${px}px "Baloo 2"`;
        c.lineWidth = 18;
        c.strokeStyle = "#2a1408";
        c.strokeText(t, 512, y);
        c.fillStyle = isi;
        c.fillText(t, 512, y);
      };
      tulis(baris[0], 122, 104, "#fff4d6");
      tulis(baris[1], 262, 186, "#ffd52e");
    });
    const sisi = M(0x4a2a14);
    const muka = new THREE.MeshBasicMaterial({ map: tex });
    const p = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.055, 0.1), [
      sisi,
      sisi,
      sisi,
      sisi,
      muka,
      sisi,
    ]);
    p.castShadow = true;
    g.add(p);
    [-0.95, 0.95].forEach((x) =>
      mesh(
        new THREE.BoxGeometry(0.09, 1.3, 0.09),
        M(0x5b3a1e),
        x,
        -0.35,
        -0.1,
        g,
      ),
    );
    g.position.set(0, 2.62, Z_PAPAN);
    g.rotation.x = 0.06;
    scene.add(g);
    return g;
  };
  const papanLama = papan(["WARUNG", "BU SITI"], "#a4552a", "#6b3216");
  const papanBaru = papan(["TOKO SANDAL", "BU SITI"], "#d23f6f", "#8a1f4a");

  // Bohlam mengelilingi papan nama
  type Lampu = {
    inti: THREE.MeshBasicMaterial;
    pendar: THREE.Sprite;
    i: number;
  };
  const lampu: Lampu[] = [];
  const bohlam = (
    induk: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    r: number,
    ukuran: number,
  ) => {
    const inti = new THREE.MeshBasicMaterial({ color: 0xffe9a8 });
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), inti);
    m.position.set(x, y, z);
    const p = pendar(0xffb347, ukuran);
    p.position.set(x, y, z + 0.03);
    induk.add(m, p);
    lampu.push({ inti, pendar: p, i: lampu.length });
  };
  const lingkar = new THREE.Group();
  lingkar.position.set(0, 2.62, Z_PAPAN + 0.06);
  lingkar.rotation.x = 0.06;
  scene.add(lingkar);
  for (let i = 0; i < 11; i++)
    [-0.53, 0.53].forEach((y) =>
      bohlam(lingkar, -1.35 + i * 0.27, y, 0, 0.036, 0.3),
    );
  for (let i = 1; i < 4; i++)
    [-1.35, 1.35].forEach((x) =>
      bohlam(lingkar, x, -0.53 + i * 0.265, 0, 0.036, 0.3),
    );

  // Tiang, untaian lampu, dan umbul-umbul
  const kayu = M(0x6b4423);
  [-2.35, 2.35].forEach((x) =>
    mesh(new THREE.CylinderGeometry(0.05, 0.065, 3.5, 8), kayu, x, 1.75, -0.9),
  );
  const untai = (
    a: number[],
    b: number[],
    turun: number,
    n: number,
    bendera: boolean,
  ) => {
    const titik = Array.from({ length: n + 1 }, (_, i) => {
      const k = i / n;
      return new THREE.Vector3(
        a[0] + (b[0] - a[0]) * k,
        a[1] + (b[1] - a[1]) * k - Math.sin(Math.PI * k) * turun,
        a[2] + (b[2] - a[2]) * k,
      );
    });
    mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(titik), 40, 0.012, 5),
      M(0x3a2a20),
      0,
      0,
      0,
    );
    titik.slice(1, -1).forEach((t, i) => {
      if (!bendera) return bohlam(scene, t.x, t.y - 0.07, t.z, 0.05, 0.62);
      const f = mesh(
        new THREE.ConeGeometry(0.13, 0.26, 3),
        M(CERAH[i % 6]),
        t.x,
        t.y - 0.14,
        t.z,
      );
      f.rotation.x = Math.PI;
      f.scale.z = 0.12;
    });
  };
  untai([-2.35, 3.45, -0.9], [2.35, 3.45, -0.9], 0.3, 12, true);
  untai([-2.35, 3.2, -0.9], [-1.3, 3.15, Z_PAPAN], 0.22, 5, false);
  untai([2.35, 3.2, -0.9], [1.3, 3.15, Z_PAPAN], 0.22, 5, false);

  // Meja kopi dan bangku di teras
  const asap: THREE.Mesh[] = [];
  const meja = (x: number, z: number) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    scene.add(g);
    mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.06, 24),
      MT(0xc08a4e, "plank"),
      0,
      0.6,
      0,
      g,
    );
    mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.6, 10), kayu, 0, 0.3, 0, g);
    [0.6, 3.7].forEach((r, i) =>
      mesh(
        new THREE.CylinderGeometry(0.17, 0.14, 0.36, 14),
        M(i ? 0xe5483b : 0x2b9f8a),
        Math.cos(r) * 0.68,
        0.18,
        Math.sin(r) * 0.5,
        g,
      ),
    );
    [-0.14, 0.17].forEach((cx, i) => {
      mesh(
        new THREE.CylinderGeometry(0.065, 0.05, 0.13, 14),
        M(0xf7f2e6),
        cx,
        0.7,
        i * 0.12,
        g,
      );
      mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.01, 14),
        M(0x3a1f10),
        cx,
        0.765,
        i * 0.12,
        g,
      );
      for (let k = 0; k < 3; k++) {
        const a = new THREE.Mesh(
          new THREE.SphereGeometry(0.05, 10, 8),
          new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            depthWrite: false,
          }),
        );
        a.userData = { x: cx, z: i * 0.12, f: k / 3 + i * 0.17 };
        g.add(a);
        asap.push(a);
      }
    });
  };
  meja(-1.62, -0.35);
  meja(1.62, -0.35);

  // ---- kampung di belakang ----
  const rumah = (
    x: number,
    z: number,
    ry: number,
    dinding: number,
    atap: number,
  ) => {
    const g = new THREE.Group();
    g.add(
      blendMesh("rumah", null),
      blendMesh("rumah_dinding", dinding),
      blendMesh("rumah_atap", atap),
    );
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
  };
  rumah(-7.6, -11, 0.4, 0xe9dcc0, 0xa9502e);
  rumah(7.8, -12, -0.4, 0xdfe7d0, 0xb5532f);
  const angin = buatAngin();
  const daunGoyang = new Set<THREE.Material>();
  const tanam = (g: THREE.Group, x: number, z: number) => {
    const daun = (g.children[1] as THREE.Mesh).material as THREE.Material;
    if (alami && !daunGoyang.has(daun)) {
      daunGoyang.add(daun);
      angin.goyang(daun, 0.03, 2);
    }
    g.position.set(x, 0, z);
    scene.add(g);
  };
  tanam(kit.RINDANG.obj(1.05, 0), -3.9, -7.4);
  tanam(kit.MANGGA.obj(1.1, 1), 4, -7.8);
  tanam(kit.KELAPA.obj(1.15, 0), -3.2, -9.5);
  tanam(kit.KELAPA.obj(1.05, 1), 5.6, -6.5);
  const motor = kit.makeMoto(0xd94b3d);
  motor.position.set(2.75, 0, -1.7);
  motor.rotation.y = -0.7;
  scene.add(motor);
  for (let i = 0; i < 18; i++) {
    const kiri = i % 2 ? -1 : 1;
    const x = kiri * (2.05 + ((i * 7) % 5) * 0.2);
    const z = -2.4 + ((i * 5) % 7) * 0.16 - (i > 11 ? 0.5 : 0);
    if (kiri > 0 && x > 2.2) continue;
    mesh(new THREE.IcosahedronGeometry(0.2, 1), M(0x4f9a34), x, 0.13, z);
    mesh(
      new THREE.IcosahedronGeometry(0.1, 0),
      M([0xf3a6c4, 0xffd34d, 0xe8503a, 0xffffff][i % 4]),
      x,
      0.33,
      z + 0.05,
    );
  }

  /** Lampu dan asap kopi; `terang` 0..1, `kelap` untuk kelap-kelip penutup. */
  const tataWarung = (d: number, terang: number, kelap: boolean) => {
    lampu.forEach((b) => {
      const kedip = kelap
        ? (Math.floor(d * 5) + b.i) % 2
          ? 1
          : 0.35
        : 0.9 + 0.1 * Math.sin(d * 3 + b.i * 1.7);
      b.pendar.material.opacity = terang * kedip;
      b.inti.color.setHex(
        terang <= 0 ? 0x5c5044 : kelap && kedip < 0.5 ? 0xd98a3a : 0xffedb8,
      );
    });
    asap.forEach((a) => {
      const f = (d * 0.55 + a.userData.f) % 1;
      a.position.set(
        a.userData.x + Math.sin(f * 7 + a.userData.f * 9) * 0.03,
        0.8 + f * 0.5,
        a.userData.z,
      );
      a.scale.setScalar(0.5 + f * 1.3);
      (a.material as THREE.MeshBasicMaterial).opacity =
        Math.sin(Math.PI * f) * 0.45;
    });
    angin.waktu.value = d;
  };
  return { papanLama, papanBaru, kayu, tataWarung };
};

/** Sepasang sandal jepit. */
export const buatSandal = (kit: Kit, warna: number) => {
  const { M, mesh } = kit;
  const g = new THREE.Group();
  [-0.085, 0.085].forEach((x) => {
    const alas = mesh(
      new THREE.SphereGeometry(0.1, 16, 8),
      M(warna),
      x,
      0.02,
      0,
      g,
    );
    alas.scale.set(0.72, 0.2, 1.45);
    // Tali jepit berbentuk V
    [-1, 1].forEach((sisi) => {
      const tali = mesh(
        new THREE.CylinderGeometry(0.011, 0.011, 0.12, 6),
        M(0xfffaf0),
        x + sisi * 0.027,
        0.05,
        -0.02,
        g,
      );
      tali.rotation.set(Math.PI / 2, 0, sisi * 0.5);
    });
  });
  return g;
};
