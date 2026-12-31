import * as THREE from "three";
import { buatAngin, buatBukit, buatGunung, teksturTanah } from "./alami";
import { kanvas } from "./alat";
import type { Kit } from "./kit";

/** Muka gedung; lantai terasnya setinggi 0,42. */
export const Z_BALAI = -6;
const LANTAI = 0.42;

/** Halaman dan gedung balai desa beratap joglo, dilihat dari depan. */
export const buatBalaiLuar = (kit: Kit) => {
  const { scene, M, MT, mesh } = kit;
  const g = new THREE.Group();
  g.position.z = Z_BALAI;
  scene.add(g);
  const kayu = MT(0x9a6236, "plank");
  const tua = MT(0x6b3f1e, "plank");
  const krem = M(0xf4e4bd);
  const hijau = M(0x2f7a45);
  const kotak = (
    l: number,
    t: number,
    d: number,
    m: THREE.Material,
    x: number,
    y: number,
    z: number,
    induk: THREE.Object3D = g,
  ) => mesh(new THREE.BoxGeometry(l, t, d), m, x, y, z, induk);

  // ---- halaman: rumput, jalan tanah, pagar tanaman ----
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.wrapS = rumput.wrapT = THREE.RepeatWrapping;
  rumput.repeat.set(26, 26);
  mesh(
    new THREE.PlaneGeometry(130, 120).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0x96c95a, map: rumput }),
    0,
    0,
    -44,
  );
  const tanah = teksturTanah();
  tanah.wrapS = tanah.wrapT = THREE.RepeatWrapping;
  tanah.repeat.set(2, 5);
  const jalan = mesh(
    new THREE.PlaneGeometry(3, 18).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: tanah }),
    0,
    0.012,
    5.6,
  );
  jalan.castShadow = false;
  for (let i = 0; i < 26; i++)
    [-1, 1].forEach((s) => {
      const b = mesh(
        new THREE.SphereGeometry(0.16 + ((i * 7) % 4) * 0.02, 16, 12),
        M(i % 2 ? 0xe9e2d0 : 0xcfc6b4),
        s * 1.62,
        0.05,
        -3.2 + i * 0.42,
      );
      b.scale.set(1, 0.6, 0.85);
    });
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 9; i++) {
      const x = s * (2.5 + i * 0.62);
      const p = mesh(
        new THREE.SphereGeometry(0.36, 22, 16),
        M([0x4f9a3a, 0x5fae45, 0x458c38][i % 3]),
        x,
        0.26,
        Z_BALAI + 2.5,
      );
      p.scale.y = 0.86;
      for (let k = 0; k < 4; k++)
        mesh(
          new THREE.SphereGeometry(0.05, 10, 8),
          M([0xf3a6c4, 0xffd34d, 0xffffff][(i + k) % 3]),
          x - 0.2 + k * 0.13,
          0.42 + (k % 2) * 0.1,
          Z_BALAI + 2.5 + 0.3 - (k % 2) * 0.05,
        );
    }
  });

  // ---- pondasi, teras, dan undakan ----
  kotak(9.6, LANTAI, 4.6, M(0xb9aa92), 0, LANTAI / 2, -0.7);
  const tegel = kanvas(512, 512, (c) => {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        c.fillStyle = (i + j) % 2 ? "#a9623f" : "#c4a87c";
        c.fillRect(i * 128, j * 128, 128, 128);
      }
  });
  tegel.wrapS = tegel.wrapT = THREE.RepeatWrapping;
  tegel.repeat.set(5, 2.4);
  mesh(
    new THREE.PlaneGeometry(9.5, 4.5).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: tegel }),
    0,
    LANTAI + 0.006,
    -0.7,
    g,
  );
  [0, 1].forEach((i) =>
    kotak(
      3 - i * 0.2,
      0.14 + i * 0.14,
      0.4,
      M(i ? 0xcabca4 : 0xb9aa92),
      0,
      (0.14 + i * 0.14) / 2,
      2.12 - i * 0.36,
    ),
  );

  // ---- dinding, jendela, pintu ----
  const ZD = -1.2;
  const TD = 2.7;
  kotak(9, TD, 0.16, krem, 0, LANTAI + TD / 2, ZD);
  kotak(9.06, 0.62, 0.2, hijau, 0, LANTAI + 0.31, ZD);
  kotak(9.1, 0.07, 0.26, tua, 0, LANTAI + 0.65, ZD);
  const kaca = new THREE.MeshLambertMaterial({
    color: 0x9fd0dc,
    emissive: 0x000000,
  });
  [-1, 1].forEach((s) =>
    [1.85, 3.5].forEach((x0) => {
      const x = s * x0;
      kotak(1.1, 1.3, 0.08, tua, x, LANTAI + 1.55, ZD + 0.07);
      kotak(0.92, 1.12, 0.06, kaca, x, LANTAI + 1.55, ZD + 0.1).castShadow =
        false;
      kotak(0.05, 1.12, 0.05, tua, x, LANTAI + 1.55, ZD + 0.14);
      kotak(0.92, 0.05, 0.05, tua, x, LANTAI + 1.72, ZD + 0.14);
      [-1, 1].forEach((k) => {
        const t = mesh(
          new THREE.CylinderGeometry(0.06, 0.15, 1.12, 16),
          M(0xd23f4f),
          x + k * 0.35,
          LANTAI + 1.55,
          ZD + 0.13,
          g,
        );
        t.scale.z = 0.25;
      });
      // Pot gantung di bawah jendela
      kotak(0.95, 0.16, 0.2, kayu, x, LANTAI + 0.86, ZD + 0.2);
      for (let i = 0; i < 7; i++) {
        mesh(
          new THREE.SphereGeometry(0.085, 12, 10),
          M(0x5fae45),
          x - 0.39 + i * 0.13,
          LANTAI + 0.99,
          ZD + 0.22,
          g,
        );
        mesh(
          new THREE.SphereGeometry(0.042, 10, 8),
          M([0xffd34d, 0xf3a6c4, 0xe5483b][i % 3]),
          x - 0.39 + i * 0.13,
          LANTAI + 1.08,
          ZD + 0.27,
          g,
        );
      }
    }),
  );
  kotak(1.7, 2.3, 0.1, tua, 0, LANTAI + 1.15, ZD + 0.06);
  // Pintu ganda terbuka; di dalamnya terlihat meja kades
  const dalam = new THREE.MeshLambertMaterial({
    color: 0x6a4a30,
    emissive: 0x2a1a0e,
  });
  kotak(1.46, 2.14, 0.04, dalam, 0, LANTAI + 1.08, ZD + 0.12);
  kotak(0.8, 0.5, 0.05, kayu, 0, LANTAI + 0.3, ZD + 0.16);
  kotak(0.42, 0.52, 0.05, hijau, 0, LANTAI + 0.3, ZD + 0.19);
  [-1, 1].forEach((s) => {
    const p = new THREE.Group();
    p.position.set(s * 0.76, LANTAI + 1.08, ZD + 0.14);
    p.rotation.y = -s * 0.95;
    g.add(p);
    kotak(0.72, 2.12, 0.06, kayu, s * 0.36, 0, 0, p);
    [-0.52, 0.52].forEach((y) =>
      kotak(0.5, 0.78, 0.03, tua, s * 0.36, y, 0.04, p),
    );
    mesh(
      new THREE.SphereGeometry(0.045, 14, 10),
      M(0xf2c230),
      s * 0.64,
      -0.02,
      0.08,
      p,
    );
  });

  // ---- tiang teras berukir ----
  [-4.35, -2.55, 2.55, 4.35].forEach((x) => {
    kotak(0.38, 0.3, 0.38, M(0x8f8472), x, LANTAI + 0.15, 1.2);
    kotak(0.2, TD, 0.2, kayu, x, LANTAI + TD / 2, 1.2);
    [0.5, 2.25].forEach((y) =>
      kotak(0.26, 0.08, 0.26, M(0xf2c230), x, LANTAI + y, 1.2),
    );
    [-1, 1].forEach((s) => {
      const p = kotak(
        0.62,
        0.09,
        0.1,
        tua,
        x + s * 0.24,
        LANTAI + TD - 0.24,
        1.2,
      );
      p.rotation.z = s * 0.75;
    });
  });
  kotak(9.4, 0.18, 0.2, tua, 0, LANTAI + TD - 0.02, 1.2);
  // Pagar teras
  [-1, 1].forEach((s) => {
    kotak(1.7, 0.07, 0.09, tua, s * 3.45, LANTAI + 0.62, 1.2);
    for (let i = 0; i < 8; i++)
      mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.58, 10),
        kayu,
        s * (2.78 + i * 0.19),
        LANTAI + 0.3,
        1.2,
        g,
      );
  });

  // ---- atap joglo bertingkat ----
  const genteng = kanvas(512, 512, (c) => {
    c.fillStyle = "#c4532f";
    c.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 8; j++)
      for (let i = -1; i < 9; i++) {
        const x = i * 64 + (j % 2) * 32;
        c.fillStyle = ["#cf5d36", "#b94a29", "#d86a40"][(i + j * 2 + 3) % 3];
        c.beginPath();
        c.moveTo(x, j * 64);
        c.lineTo(x + 64, j * 64);
        c.lineTo(x + 64, j * 64 + 40);
        c.quadraticCurveTo(x + 32, j * 64 + 78, x, j * 64 + 40);
        c.fill();
        c.strokeStyle = "rgba(70,20,8,.45)";
        c.lineWidth = 5;
        c.stroke();
      }
  });
  genteng.wrapS = genteng.wrapT = THREE.RepeatWrapping;
  const bidang = (t: number[][], ulangX: number, ulangY: number) => {
    // Empat titik: kiri bawah, kanan bawah, kanan atas, kiri atas
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(t.flat(), 3));
    const l = (a: number[], b: number[]) =>
      Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const masuk = (l(t[0], t[1]) - l(t[2], t[3])) / 2 / l(t[0], t[1]);
    geo.setAttribute(
      "uv",
      new THREE.Float32BufferAttribute(
        [0, 0, ulangX, 0, ulangX * (1 - masuk), ulangY, ulangX * masuk, ulangY],
        2,
      ),
    );
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    geo.computeVertexNormals();
    return mesh(
      geo,
      new THREE.MeshLambertMaterial({ map: genteng, side: THREE.DoubleSide }),
      0,
      0,
      0,
      g,
    );
  };
  const tingkat = (
    l0: number,
    d0: number,
    y0: number,
    l1: number,
    d1: number,
    y1: number,
    zc: number,
    u: number,
  ) => {
    const p = (x: number, y: number, z: number) => [x, y, zc + z];
    const [a, b2, c, e] = [l0 / 2, d0 / 2, l1 / 2, d1 / 2];
    bidang(
      [p(-a, y0, b2), p(a, y0, b2), p(c, y1, e), p(-c, y1, e)],
      l0 * 0.62,
      u,
    );
    bidang(
      [p(a, y0, b2), p(a, y0, -b2), p(c, y1, -e), p(c, y1, e)],
      d0 * 0.62,
      u,
    );
    bidang(
      [p(a, y0, -b2), p(-a, y0, -b2), p(-c, y1, -e), p(c, y1, -e)],
      l0 * 0.62,
      u,
    );
    bidang(
      [p(-a, y0, -b2), p(-a, y0, b2), p(-c, y1, e), p(-c, y1, -e)],
      d0 * 0.62,
      u,
    );
    // Bubungan di keempat sudut
    [-1, 1].forEach((s) =>
      [-1, 1].forEach((k) => {
        const kurva = new THREE.LineCurve3(
          new THREE.Vector3(s * a, y0, zc + k * b2),
          new THREE.Vector3(s * c, y1, zc + k * e),
        );
        mesh(
          new THREE.TubeGeometry(kurva, 1, 0.07, 10),
          M(0xa8401f),
          0,
          0,
          0,
          g,
        );
      }),
    );
  };
  const A = LANTAI + TD;
  tingkat(10.9, 6.2, A - 0.12, 5.6, 2.7, A + 1.05, -0.6, 2.2);
  tingkat(5.9, 3, A + 1, 3, 0.5, A + 2.55, -0.6, 2.4);
  kotak(10.9, 0.14, 0.1, tua, 0, A - 0.16, 2.48);
  const bubung = mesh(
    new THREE.CapsuleGeometry(0.11, 3, 8, 16).rotateZ(Math.PI / 2),
    M(0xa8401f),
    0,
    A + 2.57,
    -0.6,
    g,
  );
  bubung.castShadow = true;
  [-1.55, 1.55].forEach((x) =>
    mesh(
      new THREE.ConeGeometry(0.13, 0.42, 16),
      M(0xf2c230),
      x,
      A + 2.82,
      -0.6,
      g,
    ),
  );
  // Lisplang berumbai kuning
  for (let i = 0; i < 44; i++) {
    const r = mesh(
      new THREE.ConeGeometry(0.075, 0.17, 4),
      M(i % 2 ? 0xf2c230 : 0xe5483b),
      -5.25 + i * 0.244,
      A - 0.3,
      2.5,
      g,
    );
    r.rotation.x = Math.PI;
    r.castShadow = false;
  }

  // ---- papan nama ----
  kotak(4.7, 0.86, 0.1, tua, 0, A + 0.42, 2.42);
  const nama = mesh(
    new THREE.PlaneGeometry(4.54, 0.7),
    new THREE.MeshBasicMaterial({
      map: kanvas(1816, 280, (c) => {
        c.fillStyle = "#2f6b3a";
        c.fillRect(0, 0, 1816, 280);
        c.strokeStyle = "#f2c230";
        c.lineWidth = 10;
        c.strokeRect(16, 16, 1784, 248);
        c.font = '800 158px "Baloo 2"';
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillStyle = "#fff3cf";
        c.fillText("BALAI DESA SUKAMAJU", 908, 152);
      }),
    }),
    0,
    A + 0.42,
    2.48,
    g,
  );
  nama.castShadow = false;
  [-1.9, 1.9].forEach((x) => kotak(0.1, 0.5, 0.1, tua, x, A - 0.1, 2.4));

  // ---- lampu teras ----
  const bola = new THREE.MeshLambertMaterial({
    color: 0xfff1c4,
    emissive: 0x000000,
  });
  const lampu = [-1.7, 1.7].map((x) => {
    mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6),
      M(0x2a2a30),
      x,
      A - 0.3,
      0.9,
      g,
    );
    mesh(new THREE.ConeGeometry(0.19, 0.13, 20), hijau, x, A - 0.52, 0.9, g);
    mesh(
      new THREE.SphereGeometry(0.09, 18, 12),
      bola,
      x,
      A - 0.62,
      0.9,
      g,
    ).castShadow = false;
    const l = new THREE.PointLight(0xffd08a, 0, 8, 1.3);
    l.position.set(x, A - 0.75, 1.1);
    g.add(l);
    return l;
  });

  // ---- tiang bendera ----
  const tiang = new THREE.Group();
  tiang.position.set(-3.5, 0, Z_BALAI + 4.2);
  scene.add(tiang);
  mesh(
    new THREE.CylinderGeometry(0.42, 0.5, 0.22, 28),
    M(0xe9e2d0),
    0,
    0.11,
    0,
    tiang,
  );
  mesh(
    new THREE.CylinderGeometry(0.035, 0.05, 4.7, 14),
    M(0xe6e8ea),
    0,
    2.5,
    0,
    tiang,
  );
  mesh(new THREE.SphereGeometry(0.09, 18, 12), M(0xf2c230), 0, 4.9, 0, tiang);
  const bendera = [
    [0xd8201f, 0.225],
    [0xffffff, -0.225],
  ].map(([w, y]) => {
    const f = new THREE.PlaneGeometry(1.35, 0.45, 24, 1);
    f.translate(0.7, y, 0);
    const m = mesh(
      f,
      new THREE.MeshLambertMaterial({ color: w, side: THREE.DoubleSide }),
      0,
      4.35,
      0,
      tiang,
    );
    m.userData.asal = f.attributes.position.clone();
    return m;
  });

  // ---- papan pengumuman dan kentongan ----
  const papan = new THREE.Group();
  papan.position.set(3.55, 0, Z_BALAI + 4);
  papan.rotation.y = -0.18;
  scene.add(papan);
  [-0.72, 0.72].forEach((x) => kotak(0.1, 1.75, 0.1, tua, x, 0.87, 0, papan));
  kotak(1.7, 1.02, 0.08, kayu, 0, 1.25, 0, papan);
  const isi = mesh(
    new THREE.PlaneGeometry(1.54, 0.88),
    new THREE.MeshLambertMaterial({
      map: kanvas(1078, 616, (c) => {
        c.fillStyle = "#fff6df";
        c.fillRect(0, 0, 1078, 616);
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillStyle = "#c9342a";
        c.font = '800 104px "Baloo 2"';
        c.fillText("PENGUMUMAN", 539, 92);
        c.fillStyle = "#3a1c10";
        c.font = '800 80px "Baloo 2"';
        [
          "Dilarang melanggar",
          "larangan yang dilarang",
          "Tertanda: Pak Kades",
        ].forEach((t, i) => c.fillText(t, 539, 245 + i * 118));
      }),
    }),
    0,
    1.25,
    0.046,
    papan,
  );
  isi.castShadow = false;
  const atapPapan = kotak(1.95, 0.07, 0.5, M(0xb94a29), 0, 1.86, 0.03, papan);
  atapPapan.rotation.x = 0.18;
  const ketuk = mesh(
    new THREE.CapsuleGeometry(0.13, 0.62, 10, 20),
    MT(0xb5713c, "plank"),
    -4.35,
    LANTAI + 1.72,
    1.55,
    g,
  );
  ketuk.castShadow = true;
  mesh(
    new THREE.CapsuleGeometry(0.03, 0.42, 6, 10),
    M(0x2a1a10),
    -4.35,
    LANTAI + 1.72,
    1.665,
    g,
  );

  // ---- pohon dan perbukitan ----
  const angin = buatAngin();
  const goyang = new Set<THREE.Material>();
  const tanam = (p: THREE.Group, x: number, z: number) => {
    const daun = (p.children[1] as THREE.Mesh).material as THREE.Material;
    if (!goyang.has(daun)) {
      goyang.add(daun);
      angin.goyang(daun, 0.03, 2);
    }
    p.position.set(x, 0, z);
    scene.add(p);
  };
  tanam(kit.RINDANG.obj(1.05, 0), -7.6, -7.2);
  tanam(kit.MANGGA.obj(1.05, 1), 7.7, -7.4);
  tanam(kit.KELAPA.obj(1, 0), -5.3, -12);
  tanam(kit.KELAPA.obj(1, 1), 5.6, -12.4);
  tanam(kit.KELAPA.obj(0.95, 0), 10.5, -10);
  tanam(kit.RINDANG.obj(1, 1), -12, -12);
  tanam(kit.MANGGA.obj(1, 0), 13, -14);
  const gunung = buatGunung(38, 33, 1.4);
  gunung.position.set(-14, -1, -105);
  scene.add(
    gunung,
    buatBukit(-72, 11, 2.2, 0x7fa886, 420),
    buatBukit(-46, 6, 5.3, 0x6f9f5c, 460),
    buatBukit(-30, 3.4, 8.1, 0x639a48, 420),
  );

  /** `malam`: jendela, pintu, dan lampu teras menyala. */
  const tata = (d: number, malam: boolean) => {
    angin.waktu.value = d;
    kaca.color.setHex(malam ? 0xffd27a : 0x9fd0dc);
    kaca.emissive.setHex(malam ? 0xc98a2c : 0x000000);
    dalam.emissive.setHex(malam ? 0x9a6424 : 0x2a1a0e);
    bola.emissive.setHex(malam ? 0xffc860 : 0x000000);
    lampu.forEach((l) => (l.intensity = malam ? 2.6 : 0));
    bendera.forEach((m) => {
      const p = m.geometry.attributes.position;
      const a = m.userData.asal as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        const x = a.getX(i);
        p.setZ(i, Math.sin(x * 5 - d * 5) * 0.09 * x);
        p.setY(i, a.getY(i) + Math.sin(x * 3.4 - d * 4) * 0.035 * x);
      }
      p.needsUpdate = true;
      m.geometry.computeVertexNormals();
    });
  };
  return { g, tata };
};
