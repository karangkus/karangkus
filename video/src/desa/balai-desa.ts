import * as THREE from "three";
import { buatBukit, poles } from "./alami";
import { kanvas } from "./alat";
import type { Kit } from "./kit";

export const Z_DINDING = -0.6;

const huruf = (c: CanvasRenderingContext2D, px: number, tebal = 800) => {
  c.font = `${tebal} ${px}px "Baloo 2"`;
  c.textAlign = "center";
  c.textBaseline = "middle";
};

/** Ruang balai desa berjendela besar, untuk layar mendatar. */
export const buatBalaiDesa = (kit: Kit) => {
  const { scene, M, MT, mesh } = kit;

  // ---- halaman di luar jendela ----
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.wrapS = rumput.wrapT = THREE.RepeatWrapping;
  rumput.repeat.set(20, 16);
  mesh(
    new THREE.PlaneGeometry(90, 70).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0x96c95a, map: rumput }),
    0,
    -0.02,
    -36,
  );
  scene.add(
    buatBukit(-46, 7, 2.2, 0x7fa886, 360),
    buatBukit(-30, 4, 5.3, 0x639a48, 360),
  );
  [
    [-4.6, -8, 0],
    [4.4, -8.5, 1],
    [-8, -13, 1],
    [8.5, -13, 0],
  ].forEach(([x, z, v]) => {
    const p = kit.RINDANG.obj(0.9, v);
    p.position.set(x, 0, z);
    scene.add(p);
  });
  const kelapa = kit.KELAPA.obj(0.85, 0);
  kelapa.position.set(2.4, 0, -11);
  scene.add(kelapa);

  // ---- lantai tegel ----
  const tegel = kanvas(512, 512, (c) => {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        c.fillStyle = (i + j) % 2 ? "#a9623f" : "#c4a87c";
        c.fillRect(i * 128, j * 128, 128, 128);
        c.strokeStyle = "rgba(80,40,20,.35)";
        c.lineWidth = 4;
        c.strokeRect(i * 128 + 2, j * 128 + 2, 124, 124);
      }
  });
  tegel.wrapS = tegel.wrapT = THREE.RepeatWrapping;
  tegel.repeat.set(5, 4);
  mesh(
    new THREE.PlaneGeometry(14, 10).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: tegel }),
    0,
    0,
    4,
  );

  // ---- dinding papan dengan dua jendela ----
  const papan = MT(0xe9c98f, "plank");
  const tua = MT(0x7a4a26, "plank");
  const JENDELA = 2.35;
  const LEBAR = 1.7;
  const [BAWAH, ATAS] = [1.05, 2.55];
  const balok = (
    x: number,
    y: number,
    l: number,
    t: number,
    m: THREE.Material = papan,
    z = Z_DINDING,
    d = 0.12,
  ) => mesh(new THREE.BoxGeometry(l, t, d), m, x, y, z);
  balok(0, BAWAH / 2, 14, BAWAH);
  balok(0, (ATAS + 4.6) / 2, 14, 4.6 - ATAS);
  balok(0, (BAWAH + ATAS) / 2, (JENDELA - LEBAR / 2) * 2, ATAS - BAWAH);
  [-1, 1].forEach((s) => {
    const dalam = JENDELA + LEBAR / 2;
    balok(s * ((dalam + 7) / 2), (BAWAH + ATAS) / 2, 7 - dalam, ATAS - BAWAH);
    const x = s * JENDELA;
    [BAWAH, ATAS].forEach((y) =>
      balok(x, y, LEBAR + 0.24, 0.12, tua, Z_DINDING + 0.05, 0.2),
    );
    [-1, 1].forEach((k) =>
      balok(
        x + (k * LEBAR) / 2,
        (BAWAH + ATAS) / 2,
        0.12,
        ATAS - BAWAH,
        tua,
        Z_DINDING + 0.05,
        0.2,
      ),
    );
    // Daun jendela terbuka ke luar dan gorden batik
    [-1, 1].forEach((k) => {
      const g = mesh(
        new THREE.CylinderGeometry(0.13, 0.2, ATAS - BAWAH + 0.18, 18),
        M(0xd23f4f),
        x + k * (LEBAR / 2 - 0.06),
        (BAWAH + ATAS) / 2 + 0.05,
        Z_DINDING + 0.2,
      );
      g.scale.z = 0.4;
      mesh(
        new THREE.TorusGeometry(0.13, 0.03, 10, 24).rotateX(Math.PI / 2),
        M(0xf2c230),
        x + k * (LEBAR / 2 - 0.06),
        1.55,
        Z_DINDING + 0.2,
      ).scale.z = 0.5;
    });
    mesh(
      new THREE.CylinderGeometry(0.035, 0.035, LEBAR + 0.5, 12).rotateZ(
        Math.PI / 2,
      ),
      tua,
      x,
      ATAS + 0.12,
      Z_DINDING + 0.22,
    );
  });
  balok(0, 0.12, 14, 0.24, tua, Z_DINDING + 0.05, 0.16);
  [-5.4, 5.4, -1.12, 1.12].forEach((x) =>
    balok(x, 2.3, 0.2, 4.6, tua, Z_DINDING + 0.08, 0.16),
  );
  balok(0, 3.42, 14, 0.2, tua, Z_DINDING + 0.1, 0.2);

  // ---- dinding samping dan langit-langit ----
  const pinggir = (o: THREE.Mesh) => {
    // Tidak menghalangi cahaya matahari panggung
    o.castShadow = false;
    return o;
  };
  [-1, 1].forEach((s) => {
    pinggir(mesh(new THREE.BoxGeometry(0.12, 5, 9), papan, s * 5.55, 2.5, 3.8));
    pinggir(
      mesh(new THREE.BoxGeometry(0.16, 0.24, 9), tua, s * 5.5, 0.12, 3.8),
    );
    pinggir(mesh(new THREE.BoxGeometry(0.2, 0.2, 9), tua, s * 5.46, 3.42, 3.8));
    [1.2, 3.4, 5.6].forEach((z) =>
      pinggir(mesh(new THREE.BoxGeometry(0.16, 5, 0.2), tua, s * 5.48, 2.5, z)),
    );
  });
  pinggir(mesh(new THREE.BoxGeometry(11.2, 0.08, 9), papan, 0, 4.62, 3.8));
  [0.6, 2.4, 4.2, 6].forEach((z) =>
    pinggir(mesh(new THREE.BoxGeometry(11.2, 0.22, 0.2), tua, 0, 4.48, z)),
  );

  // ---- papan nama, peta desa, jam ----
  const gambar = (
    l: number,
    t: number,
    x: number,
    y: number,
    lukis: (c: CanvasRenderingContext2D) => void,
  ) => {
    balok(x, y, l + 0.1, t + 0.1, tua, Z_DINDING + 0.13, 0.06);
    const m = mesh(
      new THREE.PlaneGeometry(l, t),
      new THREE.MeshLambertMaterial({
        map: kanvas(1024, Math.round((1024 * t) / l), lukis),
      }),
      x,
      y,
      Z_DINDING + 0.17,
    );
    m.castShadow = false;
  };
  gambar(2.6, 0.5, 0, 2.98, (c) => {
    c.fillStyle = "#2f6b3a";
    c.fillRect(0, 0, 1024, 197);
    huruf(c, 84);
    c.fillStyle = "#fff3cf";
    c.fillText("BALAI DESA SUKAMAJU", 512, 106);
  });
  gambar(1.5, 1.05, 0, 2.05, (c) => {
    c.fillStyle = "#f6e6b8";
    c.fillRect(0, 0, 1024, 717);
    c.strokeStyle = "#5fb4d8";
    c.lineWidth = 46;
    c.beginPath();
    c.moveTo(-20, 180);
    c.bezierCurveTo(300, 60, 420, 520, 1050, 380);
    c.stroke();
    for (let i = 0; i < 12; i++) {
      c.fillStyle = ["#9ccf5a", "#7fbf4a", "#d9c84a"][i % 3];
      c.fillRect(60 + (i % 4) * 100, 430 + Math.floor(i / 4) * 82, 92, 74);
    }
    c.fillStyle = "#5fb4d8";
    c.beginPath();
    c.ellipse(800, 180, 130, 74, 0, 0, 7);
    c.fill();
    for (let i = 0; i < 7; i++) {
      const [x, y] = [600 + (i % 4) * 105, 540 + Math.floor(i / 4) * 95];
      c.fillStyle = "#c9553a";
      c.beginPath();
      c.moveTo(x - 38, y);
      c.lineTo(x, y - 38);
      c.lineTo(x + 38, y);
      c.fill();
      c.fillStyle = "#fff6df";
      c.fillRect(x - 28, y, 56, 36);
    }
    huruf(c, 60);
    c.fillStyle = "#5a3216";
    c.fillText("PETA DESA", 400, 62);
  });

  // ---- jam dinding dan visi misi di atas jendela ----
  const jam = new THREE.Group();
  jam.position.set(-JENDELA, 3, Z_DINDING + 0.14);
  scene.add(jam);
  mesh(
    new THREE.CylinderGeometry(0.29, 0.29, 0.08, 40).rotateX(Math.PI / 2),
    tua,
    0,
    0,
    0,
    jam,
  );
  const muka = mesh(
    new THREE.CircleGeometry(0.245, 40),
    new THREE.MeshLambertMaterial({
      map: kanvas(512, 512, (c) => {
        c.fillStyle = "#fffaf0";
        c.fillRect(0, 0, 512, 512);
        huruf(c, 74);
        c.fillStyle = "#3a1c10";
        for (let i = 1; i <= 12; i++)
          c.fillText(
            String(i),
            256 + Math.sin((i * Math.PI) / 6) * 196,
            262 - Math.cos((i * Math.PI) / 6) * 196,
          );
        c.lineCap = "round";
        c.strokeStyle = "#3a1c10";
        [
          [2.62, 105, 20],
          [0, 150, 13],
        ].forEach(([a, r, l]) => {
          c.lineWidth = l;
          c.beginPath();
          c.moveTo(256, 256);
          c.lineTo(256 + Math.sin(a) * r, 256 - Math.cos(a) * r);
          c.stroke();
        });
      }),
    }),
    0,
    0,
    0.045,
    jam,
  );
  muka.castShadow = false;
  gambar(1.7, 0.62, JENDELA, 3, (c) => {
    c.fillStyle = "#fff6df";
    c.fillRect(0, 0, 1024, 373);
    huruf(c, 108);
    c.fillStyle = "#2f6b3a";
    c.fillText("VISI: RUKUN", 512, 122);
    c.fillStyle = "#c9342a";
    c.fillText("MISI: RUKUN JUGA", 512, 262);
  });

  // ---- lampu gantung ----
  const bola = new THREE.MeshLambertMaterial({
    color: 0xfff1c4,
    emissive: 0x6a5220,
  });
  const lampu = [-1.72, 1.72].map((x) => {
    mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 1.4, 6),
      M(0x2a2a30),
      x,
      4,
      1.3,
    );
    mesh(new THREE.ConeGeometry(0.26, 0.18, 24), M(0x2f7a45), x, 3.28, 1.3);
    mesh(new THREE.SphereGeometry(0.1, 18, 12), bola, x, 3.17, 1.3).castShadow =
      false;
    const l = new THREE.PointLight(0xffd9a0, 0, 9, 1.2);
    l.position.set(x, 3, 1.6);
    scene.add(l);
    return l;
  });

  // ---- bangku warga di kedua sisi ----
  [-1, 1].forEach((s) => {
    const b = new THREE.Group();
    b.position.set(s * 3.35, 0, 1.9);
    b.rotation.y = -s * 0.75;
    scene.add(b);
    mesh(new THREE.BoxGeometry(1.5, 0.07, 0.42), tua, 0, 0.46, 0, b);
    mesh(new THREE.BoxGeometry(1.5, 0.2, 0.05), tua, 0, 0.86, -0.2, b);
    [-0.62, 0.62].forEach((x) => {
      mesh(new THREE.BoxGeometry(0.07, 0.46, 0.38), tua, x, 0.23, 0, b);
      mesh(new THREE.BoxGeometry(0.07, 0.5, 0.05), tua, x, 0.7, -0.2, b);
    });
  });

  // ---- rak buku dan tanaman di pinggir ----
  [-1, 1].forEach((s) => {
    const x = s * 4.35;
    [0.25, 0.75, 1.25, 1.75].forEach((y) =>
      balok(x, y, 1.3, 0.06, tua, Z_DINDING + 0.35, 0.45),
    );
    [-0.65, 0.65].forEach((k) =>
      balok(x + k, 0.95, 0.07, 1.8, tua, Z_DINDING + 0.35, 0.45),
    );
    for (let i = 0; i < 24; i++) {
      const t = 0.27 + ((i * 7) % 5) * 0.025;
      balok(
        x - 0.52 + (i % 8) * 0.14,
        0.28 + Math.floor(i / 8) * 0.5 + t / 2,
        0.1,
        t,
        M([0xc9553a, 0x3f7fb0, 0xe0a83a, 0x4f8f4a, 0x8a5a9a][(i * 3) % 5]),
        Z_DINDING + 0.4,
        0.28,
      );
    }
    const pot = new THREE.Group();
    mesh(
      new THREE.CylinderGeometry(0.24, 0.17, 0.36, 24),
      M(0xc9693a),
      0,
      0.18,
      0,
      pot,
    );
    for (let i = 0; i < 11; i++) {
      const d = mesh(
        new THREE.SphereGeometry(1, 14, 12),
        M([0x4f9a3a, 0x6fb84a, 0x3f8a4a][i % 3]),
        Math.sin(i * 2.4) * 0.18,
        0.68,
        Math.cos(i * 2.4) * 0.14,
        pot,
      );
      d.scale.set(0.09, 0.4, 0.03);
      d.rotation.set(Math.cos(i * 2.4) * 0.5, i, -Math.sin(i * 2.4) * 0.6);
    }
    pot.position.set(s * 3.25, 0, 0.3);
    scene.add(pot);
  });

  /** Lampu gantung menyala atau padam. */
  return (nyala: boolean) => {
    bola.emissive.setHex(nyala ? 0xffc860 : 0x2a2010);
    lampu.forEach((l) => (l.intensity = nyala ? 1.9 : 0));
  };
};

/** Meja kades dengan taplak hijau; permukaannya di y = 0,8. */
export const buatMeja = (kit: Kit) => {
  const { scene, M, MT, mesh } = kit;
  const g = new THREE.Group();
  const kayu = MT(0x9a6236, "plank");
  mesh(new THREE.BoxGeometry(2.3, 0.08, 0.85), kayu, 0, 0.76, 0, g);
  mesh(
    new THREE.BoxGeometry(2.1, 0.62, 0.06),
    MT(0x7a4a26, "plank"),
    0,
    0.42,
    0.34,
    g,
  );
  [-1, 1].forEach((s) =>
    mesh(new THREE.BoxGeometry(0.09, 0.74, 0.75), kayu, s * 1.05, 0.37, 0, g),
  );
  const kain = mesh(
    new THREE.BoxGeometry(1.1, 0.02, 0.87),
    M(0x2f7a45),
    0,
    0.805,
    0,
    g,
  );
  kain.castShadow = false;
  mesh(new THREE.BoxGeometry(1.1, 0.26, 0.012), M(0x2f7a45), 0, 0.68, 0.435, g);
  for (let i = 0; i < 22; i++)
    mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.07, 6),
      M(0xf2c230),
      -0.53 + i * 0.0505,
      0.52,
      0.437,
      g,
    );
  const nama = mesh(
    new THREE.PlaneGeometry(0.62, 0.16),
    new THREE.MeshBasicMaterial({
      map: kanvas(620, 160, (c) => {
        c.fillStyle = "#3a1c10";
        c.fillRect(0, 0, 620, 160);
        huruf(c, 92);
        c.fillStyle = "#ffd23f";
        c.fillText("KEPALA DESA", 310, 86);
      }),
    }),
    0,
    0.36,
    0.375,
    g,
  );
  nama.castShadow = false;
  scene.add(g);
  poles(g);
  return g;
};

/** Stempel bergagang kayu; `warna` tinta di alasnya. Alas di y = 0. */
export const buatStempel = (kit: Kit, warna: number) => {
  const { scene, M, mesh } = kit;
  const g = new THREE.Group();
  mesh(new THREE.BoxGeometry(0.24, 0.05, 0.13), M(warna), 0, 0.025, 0, g);
  mesh(new THREE.BoxGeometry(0.22, 0.05, 0.12), M(0x6b3f1e), 0, 0.07, 0, g);
  mesh(
    new THREE.CylinderGeometry(0.03, 0.045, 0.14, 18),
    M(0xb5713c),
    0,
    0.16,
    0,
    g,
  );
  mesh(new THREE.SphereGeometry(0.055, 20, 14), M(0xb5713c), 0, 0.25, 0, g);
  scene.add(g);
  return g;
};

export const cap = (
  c: CanvasRenderingContext2D,
  teks: string,
  warna: string,
  x: number,
  y: number,
  px = 96,
) => {
  c.save();
  c.translate(x, y);
  c.rotate(-0.16);
  huruf(c, px);
  const l = c.measureText(teks).width / 2 + 34;
  c.strokeStyle = c.fillStyle = warna;
  c.lineWidth = 12;
  c.strokeRect(-l, -px * 0.68, l * 2, px * 1.3);
  c.fillText(teks, 0, px * 0.08);
  c.restore();
};

type Lukis = (c: CanvasRenderingContext2D) => void;
/** Buku Aturan terbuka menghadap +z; tiap halaman kanvas 760×1000. */
export const buatBukuTerbuka = (
  kit: Kit,
  kiri: Lukis,
  kanan: Lukis,
  jepit: boolean,
) => {
  const { scene, M, mesh } = kit;
  const g = new THREE.Group();
  mesh(new THREE.BoxGeometry(1.66, 1.1, 0.04), M(0x8a2f2a), 0, 0, -0.1, g);
  [kiri, kanan].forEach((lukis, i) => {
    const s = i ? 1 : -1;
    for (let k = 0; k < 6; k++)
      mesh(
        new THREE.BoxGeometry(0.78 - k * 0.006, 1.02, 0.018),
        M(k % 2 ? 0xe8d8ae : 0xf6e9c6),
        s * 0.398,
        0,
        -0.075 + k * 0.018,
        g,
      );
    const h = mesh(
      new THREE.PlaneGeometry(0.75, 1.02),
      new THREE.MeshBasicMaterial({
        map: kanvas(760, 1000, (c) => {
          c.fillStyle = "#fdf3d6";
          c.fillRect(0, 0, 760, 1000);
          const b = c.createLinearGradient(i ? 0 : 760, 0, i ? 160 : 600, 0);
          b.addColorStop(0, "rgba(120,80,30,.3)");
          b.addColorStop(1, "rgba(120,80,30,0)");
          c.fillStyle = b;
          c.fillRect(0, 0, 760, 1000);
          huruf(c, 60);
          c.fillStyle = "#3a1c10";
          lukis(c);
        }),
      }),
      s * 0.383,
      0,
      0.026,
      g,
    );
    h.castShadow = false;
  });
  if (jepit) {
    // Halaman terakhir dijepit di tepi kanan
    [-0.28, 0.28].forEach((y) => {
      mesh(
        new THREE.BoxGeometry(0.16, 0.11, 0.13),
        M(0x2a2a30),
        0.8,
        y,
        -0.03,
        g,
      );
      const t = mesh(
        new THREE.TorusGeometry(0.045, 0.012, 8, 20),
        M(0xc9ced4),
        0.72,
        y,
        0.05,
        g,
      );
      t.scale.x = 1.5;
    });
    const l = mesh(
      new THREE.PlaneGeometry(0.52, 0.16),
      new THREE.MeshBasicMaterial({
        map: kanvas(520, 160, (c) => {
          c.fillStyle = "#e5483b";
          c.fillRect(0, 0, 520, 160);
          huruf(c, 60);
          c.fillStyle = "#fff";
          c.fillText("JANGAN DIBUKA", 260, 86);
        }),
      }),
      1.1,
      0.02,
      0.02,
      g,
    );
    l.castShadow = false;
  }
  scene.add(g);
  return g;
};

/** Buku Aturan tertutup yang tebal, sampulnya menghadap +z. */
export const buatBukuTutup = (kit: Kit) => {
  const { scene, M, mesh } = kit;
  const g = new THREE.Group();
  mesh(new THREE.BoxGeometry(0.5, 0.64, 0.17), M(0xf1e2b8), 0.01, 0, 0, g);
  [-0.1, 0.1].forEach((z) =>
    mesh(new THREE.BoxGeometry(0.54, 0.68, 0.03), M(0x8a2f2a), 0, 0, z, g),
  );
  mesh(new THREE.BoxGeometry(0.03, 0.68, 0.2), M(0x8a2f2a), -0.26, 0, 0, g);
  const s = mesh(
    new THREE.PlaneGeometry(0.5, 0.64),
    new THREE.MeshBasicMaterial({
      map: kanvas(500, 640, (c) => {
        c.fillStyle = "#8a2f2a";
        c.fillRect(0, 0, 500, 640);
        c.strokeStyle = "#f2c230";
        c.lineWidth = 12;
        c.strokeRect(28, 28, 444, 584);
        huruf(c, 112);
        c.fillStyle = "#ffd23f";
        c.fillText("BUKU", 250, 230);
        huruf(c, 88);
        c.fillText("ATURAN", 250, 350);
        huruf(c, 40);
        c.fillText("DESA SUKAMAJU", 250, 500);
      }),
    }),
    0,
    0,
    0.117,
    g,
  );
  s.castShadow = false;
  scene.add(g);
  return g;
};

/** Bon utang sepanjang lantai: dari `y` jatuh lalu menjulur ke arah kamera. */
export const buatBon = (kit: Kit, turun: number, panjang: number) => {
  const l = 0.42;
  const total = turun + panjang;
  const geo = new THREE.PlaneGeometry(l, total, 1, 60);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const s = total / 2 - p.getY(i);
    const lantai = Math.max(0, s - turun);
    p.setY(
      i,
      s < turun ? -s : -turun + 0.012 + Math.abs(Math.sin(lantai * 3.2)) * 0.05,
    );
    p.setZ(i, lantai);
    p.setX(i, p.getX(i) + Math.sin(lantai * 1.3) * 0.16);
  }
  geo.computeVertexNormals();
  const m = kit.mesh(
    geo,
    new THREE.MeshLambertMaterial({
      side: THREE.DoubleSide,
      map: kanvas(256, 2048, (c) => {
        c.fillStyle = "#fffdf4";
        c.fillRect(0, 0, 256, 2048);
        huruf(c, 46);
        c.fillStyle = "#c9342a";
        c.fillText("UTANG", 128, 44);
        c.fillText("ASEP", 128, 92);
        c.fillStyle = "#3a2a1c";
        for (let i = 0; i < 42; i++) {
          huruf(c, 30, 700);
          c.fillText(
            [
              "Kopi 3.000",
              "Gorengan 2.000",
              "Mi rebus 7.000",
              "Kopi lagi 3.000",
            ][i % 4],
            128,
            150 + i * 45,
          );
        }
      }),
    }),
    0,
    0,
    0,
  );
  return m;
};
