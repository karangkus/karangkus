import * as THREE from "three";
import { buatAngin, buatBukit, buatGunung, buatPantulan } from "./alami";
import { kanvas } from "./alat";
import type { Kit } from "./kit";

export const Z_TERJUN = -5.2;
/** Dasar sungai tempat kaki tokoh berpijak; permukaan air di y = 0. */
export const DASAR_SUNGAI = -0.2;

/** Batu kali lonjong yang tidak rata, dengan topi lumut bila `lumut`. */
export const buatBatu = (
  kit: Kit,
  r: number,
  benih: number,
  lumut = true,
  warna = 0x9c9a92,
) => {
  const g = new THREE.Group();
  const bentuk = (jari: number) => {
    const s = new THREE.SphereGeometry(jari, 64, 44);
    const p = s.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i) / jari, p.getY(i) / jari, p.getZ(i) / jari];
      const n =
        1 +
        0.09 * Math.sin(x * 2.6 + benih * 3) * Math.cos(z * 2.9 + benih) +
        0.05 * Math.sin(y * 5 + x * 3 + benih * 7);
      p.setXYZ(i, x * jari * n, y * jari * n * 0.66, z * jari * n * 0.9);
    }
    s.computeVertexNormals();
    return s;
  };
  // Lumut hanya di bagian atas, berbaur halus lewat warna titik
  const geo = bentuk(r);
  const pos = geo.attributes.position;
  const isi = new Float32Array(pos.count * 3);
  const w = new THREE.Color();
  const hijau = new THREE.Color(0x6fa23c);
  for (let i = 0; i < pos.count; i++) {
    const tepi =
      0.26 + 0.1 * Math.sin(Math.atan2(pos.getZ(i), pos.getX(i)) * 5 + benih);
    const k = lumut
      ? Math.min(1, Math.max(0, (pos.getY(i) / r - tepi) * 9))
      : 0;
    w.setHex(warna)
      .lerp(hijau, k)
      .toArray(isi, i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(isi, 3));
  kit.mesh(
    geo,
    new THREE.MeshLambertMaterial({ vertexColors: true }),
    0,
    0,
    0,
    g,
  );
  kit.scene.add(g);
  return g;
};

/** Daun kering yang melengkung. */
export const buatDaun = (kit: Kit, warna: number) => {
  const b = new THREE.Shape();
  b.moveTo(0, -0.13);
  b.bezierCurveTo(0.1, -0.05, 0.08, 0.08, 0, 0.14);
  b.bezierCurveTo(-0.08, 0.08, -0.1, -0.05, 0, -0.13);
  const geo = new THREE.ShapeGeometry(b, 10);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++)
    p.setZ(i, p.getX(i) ** 2 * 3.5 + p.getY(i) ** 2 * 1.2);
  geo.computeVertexNormals();
  const g = new THREE.Group();
  kit.mesh(
    geo,
    new THREE.MeshLambertMaterial({ color: warna, side: THREE.DoubleSide }),
    0,
    0,
    0,
    g,
  );
  kit.mesh(
    new THREE.CylinderGeometry(0.004, 0.006, 0.3, 6),
    kit.M(0x7a4a22),
    0,
    -0.02,
    0.006,
    g,
  );
  kit.scene.add(g);
  return g;
};

/** Sungai kampung: air dangkal berbatu, air terjun kecil, dan pohon rindang di kedua tepi. */
export const buatLatarSungai = (kit: Kit) => {
  const { scene, M, mesh } = kit;
  const datar = (l: number, p: number) =>
    new THREE.PlaneGeometry(l, p).rotateX(-Math.PI / 2);

  // ---- dasar berkerikil dan air bening ----
  const kerikil = kanvas(1024, 1024, (c) => {
    c.fillStyle = "#9c8a66";
    c.fillRect(0, 0, 1024, 1024);
    const w = [
      "#b9ab8c",
      "#8b8474",
      "#a8784e",
      "#cdc3a8",
      "#77705f",
      "#93a07a",
    ];
    for (let i = 0; i < 620; i++) {
      const x = (i * 197.3) % 1024;
      const y = (i * 331.7) % 1024;
      const r = 13 + ((i * 7) % 24);
      for (const dx of [-1024, 0, 1024])
        for (const dy of [-1024, 0, 1024]) {
          c.fillStyle = "rgba(50,40,20,.28)";
          c.beginPath();
          c.ellipse(x + dx + 3, y + dy + 5, r, r * 0.7, i, 0, 7);
          c.fill();
          c.fillStyle = w[i % 6];
          c.beginPath();
          c.ellipse(x + dx, y + dy, r, r * 0.7, i, 0, 7);
          c.fill();
        }
    }
  });
  kerikil.wrapS = kerikil.wrapT = THREE.RepeatWrapping;
  kerikil.repeat.set(9, 3.5);
  mesh(
    datar(44, 17),
    new THREE.MeshLambertMaterial({ map: kerikil }),
    0,
    DASAR_SUNGAI,
    3.6,
  );
  const riak = kanvas(1024, 1024, (c) => {
    c.clearRect(0, 0, 1024, 1024);
    c.fillStyle = "rgba(74,170,176,.52)";
    c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 210; i++) {
      c.strokeStyle = i % 3 ? "rgba(240,255,255,.5)" : "rgba(20,96,110,.25)";
      c.lineWidth = 3 + (i % 4) * 1.5;
      c.beginPath();
      const x = (i * 197.3) % 1024;
      const y = (i * 331.7) % 1024;
      c.moveTo(x, y);
      c.quadraticCurveTo(x + 50, y - 12 - (i % 9), x + 90 + (i % 60), y + 2);
      c.stroke();
    }
  });
  riak.wrapS = riak.wrapT = THREE.RepeatWrapping;
  riak.repeat.set(9, 3.5);
  const airM = new THREE.MeshLambertMaterial({ map: riak, transparent: true });
  const air = mesh(datar(44, 17), airM, 0, 0, 3.6);
  air.castShadow = false;
  const pantulan = buatPantulan(44, 17);
  pantulan.mesh.position.set(0, 0.004, 3.6);
  scene.add(pantulan.mesh);

  // ---- tepi seberang, undakan, dan air terjun ----
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.repeat.set(16, 12);
  const rumputM = new THREE.MeshLambertMaterial({
    color: 0x96c95a,
    map: rumput,
  });
  [-1, 1].forEach((s) => {
    mesh(datar(60, 80), rumputM, s * 31.9, 0.92, Z_TERJUN - 40);
    const tebing = mesh(
      new THREE.BoxGeometry(60, 1.25, 0.6),
      M(0x8a6238),
      s * 31.9,
      0.28,
      Z_TERJUN - 0.28,
    );
    tebing.receiveShadow = true;
  });
  const hulu = mesh(
    datar(4, 80),
    new THREE.MeshLambertMaterial({ color: 0x7cc3c6 }),
    0,
    0.74,
    Z_TERJUN - 40,
  );
  hulu.castShadow = false;
  const garis = kanvas(512, 512, (c) => {
    c.fillStyle = "#a9e0e4";
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i++) {
      c.fillStyle = i % 3 ? "rgba(255,255,255,.62)" : "rgba(60,150,165,.35)";
      c.fillRect(
        (i * 97.3) % 512,
        (i * 61.7) % 512,
        5 + (i % 9),
        90 + ((i * 7) % 160),
      );
    }
  });
  garis.wrapS = garis.wrapT = THREE.RepeatWrapping;
  const terjun = mesh(
    new THREE.CylinderGeometry(
      0.34,
      0.62,
      0.95,
      24,
      1,
      true,
      -Math.PI / 2,
      Math.PI,
    ),
    new THREE.MeshLambertMaterial({ map: garis, side: THREE.DoubleSide }),
    0,
    0.3,
    Z_TERJUN - 0.1,
  );
  terjun.scale.x = 5.2;
  const buih = Array.from({ length: 26 }, (_, i) => {
    const b = mesh(
      new THREE.SphereGeometry(0.13 + (i % 4) * 0.045, 14, 10),
      M(0xf4ffff),
      -1.7 + (i % 13) * 0.285,
      0,
      Z_TERJUN + 0.55 + (i > 12 ? 0.26 : 0),
    );
    b.castShadow = false;
    return b;
  });

  // ---- batu besar di tepi dan di tengah ----
  const batu = [
    [-2.3, 0.35, -4.7, 0.85],
    [2.35, 0.3, -4.75, 0.9],
    [-3.6, 0.1, -4.3, 0.7],
    [3.7, 0.12, -4.2, 0.75],
    [-5.2, 0.15, -4.5, 0.9],
    [5.4, 0.1, -4.5, 0.8],
    [-2.7, -0.02, -2.2, 0.55],
    [2.9, -0.03, -1.7, 0.6],
    [-1.35, -0.05, -3.2, 0.34],
    [1.25, -0.05, -2.9, 0.38],
    [-2.05, -0.06, 0.6, 0.42],
    [2.15, -0.06, 0.9, 0.45],
    [-0.4, -0.08, -1.4, 0.27],
  ].map(([x, y, z, r], i) => {
    const b = buatBatu(
      kit,
      r,
      i * 1.7 + 0.4,
      true,
      [0x9c9a92, 0x8a8880, 0xaaa496][i % 3],
    );
    b.position.set(x, y, z);
    b.rotation.y = i * 1.3;
    return b;
  });

  // ---- hutan, bukit, gunung ----
  const angin = buatAngin();
  const goyang = new Set<THREE.Material>();
  const tanam = (g: THREE.Group, x: number, z: number, miring = 0) => {
    const daun = (g.children[1] as THREE.Mesh).material as THREE.Material;
    if (!goyang.has(daun)) {
      goyang.add(daun);
      angin.goyang(daun, 0.03, 2);
    }
    g.position.set(x, 0.85, z);
    g.rotation.z = miring;
    scene.add(g);
  };
  tanam(kit.RINDANG.obj(0.95, 0), -3.7, -7.4, -0.1);
  tanam(kit.MANGGA.obj(0.95, 1), 3.9, -7.6, 0.1);
  tanam(kit.KELAPA.obj(0.95, 0), -5.4, -11.5);
  tanam(kit.KELAPA.obj(0.9, 1), 5.6, -12.2);
  tanam(kit.RINDANG.obj(1, 1), 7.4, -14);
  tanam(kit.MANGGA.obj(1.05, 0), -8, -15);
  tanam(kit.RINDANG.obj(0.9, 0), -4.6, -21);
  tanam(kit.RINDANG.obj(0.9, 1), 4.8, -22);
  for (let i = 0; i < 40; i++) {
    const s = kit.blendMesh("rumput", null);
    const kiri = i % 2 ? -1 : 1;
    s.position.set(
      kiri * (2.1 + ((i * 0.618) % 1) * 5),
      0.92,
      Z_TERJUN - 0.15 - (i % 5) * 0.35,
    );
    s.scale.setScalar(1.1 + (i % 4) * 0.2);
    s.rotation.y = i * 2.4;
    scene.add(s);
    if (i % 4 === 0)
      mesh(
        new THREE.SphereGeometry(0.075, 12, 10),
        M([0xf3a6c4, 0xffd34d, 0xffffff][i % 3]),
        s.position.x + 0.14,
        1.18,
        s.position.z + 0.12,
      );
  }
  const merapi = buatGunung(38, 33, 1.4);
  merapi.position.set(-9, -1, -100);
  scene.add(
    merapi,
    buatBukit(-70, 11, 2.2, 0x7fa886, 420),
    buatBukit(-48, 6.6, 5.3, 0x6f9f5c, 460),
    buatBukit(-32, 3.6, 8.1, 0x639a48, 420),
  );
  const tata = (d: number) => {
    riak.offset.set(-d * 0.02, d * 0.045);
    garis.offset.y = d * 0.8;
    buih.forEach((b, i) =>
      b.scale.setScalar(0.9 + 0.22 * Math.sin(d * 7 + i * 1.7)),
    );
    angin.waktu.value = d;
    pantulan.tata(d, 0.5);
  };
  return { tata, batu, terjun, airM, air, pantulan: pantulan.mesh };
};

/** Dunia di bawah air, dipakai untuk gambar dekat hewan-hewan kecil. */
export const buatBawahAir = (kit: Kit) => {
  const { scene, M, mesh } = kit;
  const g = new THREE.Group();
  const mulai = scene.children.length;
  const latar = mesh(
    new THREE.PlaneGeometry(40, 26),
    new THREE.MeshBasicMaterial({
      fog: false,
      map: kanvas(64, 512, (c) => {
        const w = c.createLinearGradient(0, 0, 0, 512);
        w.addColorStop(0, "#c9f6ee");
        w.addColorStop(0.35, "#6fd0cf");
        w.addColorStop(0.7, "#2f97a6");
        w.addColorStop(1, "#1f6f82");
        c.fillStyle = w;
        c.fillRect(0, 0, 64, 512);
      }),
    }),
    0,
    4,
    -9,
  );
  latar.castShadow = false;
  const pasir = kanvas(512, 512, (c) => {
    c.fillStyle = "#d9c08c";
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 700; i++) {
      c.fillStyle = [
        "rgba(140,110,60,.35)",
        "rgba(255,240,200,.45)",
        "rgba(120,130,110,.4)",
      ][i % 3];
      c.beginPath();
      c.ellipse(
        (i * 197.3) % 512,
        (i * 89.7 + (i % 13) * 31) % 512,
        2 + (i % 6),
        1.5 + (i % 4),
        i,
        0,
        7,
      );
      c.fill();
    }
  });
  pasir.wrapS = pasir.wrapT = THREE.RepeatWrapping;
  pasir.repeat.set(8, 5);
  mesh(
    new THREE.PlaneGeometry(30, 18).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: pasir }),
    0,
    0,
    0,
  );
  // Berkas cahaya dari permukaan
  for (let i = 0; i < 6; i++) {
    const s = mesh(
      new THREE.PlaneGeometry(0.7 + (i % 3) * 0.3, 12),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.1,
        depthWrite: false,
        fog: false,
      }),
      -4 + i * 1.6,
      4,
      -5 + (i % 2),
    );
    s.rotation.z = -0.32;
    s.castShadow = false;
  }
  const tanaman = [
    [-2.1, -1.2],
    [-1.75, -1.7],
    [2.1, -1.3],
    [1.8, -2],
    [-2.7, -2.4],
    [2.8, -2.6],
  ].flatMap(([x, z], n) =>
    Array.from({ length: 5 }, (_, i) => {
      const t = mesh(
        new THREE.SphereGeometry(1, 14, 18),
        M([0x4f9a3a, 0x6fb84a, 0x3f8a4a][(n + i) % 3]),
        x + (i - 2) * 0.13,
        0.55,
        z + (i % 2) * 0.12,
      );
      t.scale.set(0.05, 0.62 + ((i * 7) % 4) * 0.17, 0.02);
      t.rotation.z = (i - 2) * -0.13;
      return t;
    }),
  );
  const batu = [
    [-1.55, 0.12, -0.5, 0.5],
    [1.6, 0.1, -0.7, 0.55],
    [-2.6, 0.3, -2.4, 0.95],
    [2.5, 0.35, -2.8, 1.1],
    [0.2, 0.2, -3.6, 0.8],
    [-0.75, 0.03, 0.9, 0.17],
    [0.95, 0.03, 1, 0.15],
  ];
  const berlumut = batu.map(([x, y, z, r], i) => {
    const b = buatBatu(
      kit,
      r,
      i * 2.1 + 1,
      true,
      [0x9c9a92, 0x8f8c84, 0xaaa496][i % 3],
    );
    b.position.set(x, y, z);
    return b;
  });
  const polos = batu.map(([x, y, z, r], i) => {
    const b = buatBatu(kit, r, i * 2.1 + 1, false, 0xe9e8e2);
    b.position.set(x, y, z);
    return b;
  });
  const gelembung = Array.from({ length: 22 }, (_, i) => {
    const b = mesh(
      new THREE.SphereGeometry(0.03 + (i % 4) * 0.014, 14, 10),
      new THREE.MeshBasicMaterial({
        color: 0xeaffff,
        transparent: true,
        opacity: 0.55,
      }),
      0,
      0,
      0,
    );
    b.castShadow = false;
    return b;
  });
  g.add(...scene.children.slice(mulai));
  scene.add(g);
  /** `bersih`: batu kinclong tanpa lumut dan tanaman. */
  const tata = (d: number, bersih: boolean) => {
    berlumut.forEach((b) => (b.visible = !bersih));
    polos.forEach((b) => (b.visible = bersih));
    tanaman.forEach((t) => (t.visible = !bersih));
    gelembung.forEach((b, i) => {
      const f = (d * 0.13 + i * 0.137) % 1;
      b.position.set(
        -2 + ((i * 0.618) % 1) * 4 + Math.sin(f * 9 + i) * 0.05,
        f * 4,
        -1 + (i % 5) * 0.35,
      );
    });
  };
  return { g, tata };
};
