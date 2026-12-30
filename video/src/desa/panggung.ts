import * as THREE from "three";
import { buatKit } from "./kit";
import { buatTokoh, type Pose } from "./tokoh";
import { Frasa, mulutPada, Selesai, T, TOTAL_DETIK } from "../waktu";

const jepit = (v: number) => Math.min(1, Math.max(0, v));
const halus = (v: number) => {
  const k = jepit(v);
  return k * k * (3 - 2 * k);
};
/** Muncul memantul: 0 -> 1 */
const muncul = (d: number, t: number, lama = 0.35) => {
  const k = jepit((d - t) / lama);
  return k <= 0 ? 0 : 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);
};

/** Bingkai: titik yang dilihat (x, y pada garis tokoh) dan jaraknya dari kamera. */
type Bingkai = { x: number; y: number; jarak: number; tinggi?: number };
type Sudut = { mulai: number; dari: Bingkai; ke: Bingkai; lama?: number };

const Z_TOKOH = 3;
const Z_PAPAN = -2.35;
const SANDAL = [
  0xe5483b, 0x2b7fbd, 0xf2c230, 0x34a853, 0xe67e22, 0x8e44ad, 0x1abc9c,
];
const CERAH = [0xe5483b, 0xf2c230, 0x3f8fd8, 0x44a85b, 0xffffff, 0xe67e22];

/** Suasana tiap babak: pagi, siang, senja. */
const SUASANA = [
  {
    atas: 0x4fa8e8,
    bawah: 0xfff0cf,
    surya: 0xffeccb,
    kuat: 0.6,
    langit: 0xfff6e6,
    tanah: 0x9a9a78,
    isi: 0.86,
    lampu: 0.35,
    arah: [-6, 8, 9],
  },
  {
    atas: 0x2f93e6,
    bawah: 0xcdefff,
    surya: 0xfff8e4,
    kuat: 0.62,
    langit: 0xffffff,
    tanah: 0xa0a080,
    isi: 0.9,
    lampu: 0.15,
    arah: [4, 11, 8],
  },
  {
    atas: 0x5b4a9c,
    bawah: 0xffb35c,
    surya: 0xffc488,
    kuat: 0.62,
    langit: 0xffdcc0,
    tanah: 0x8a7080,
    isi: 0.8,
    lampu: 1,
    arah: [7, 6, 8],
  },
];

const kanvas = (
  w: number,
  h: number,
  gambar: (c: CanvasRenderingContext2D) => void,
) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  gambar(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  return t;
};

export const buatPanggung = () => {
  const kit = buatKit();
  const { scene, M, MT, mesh, blendMesh } = kit;
  const putih = new THREE.MeshBasicMaterial({ color: 0xffffff });

  // ---- langit ----
  const uLangit = {
    atas: { value: new THREE.Color() },
    bawah: { value: new THREE.Color() },
  };
  const kubah = new THREE.Mesh(
    new THREE.SphereGeometry(120, 32, 20),
    new THREE.ShaderMaterial({
      uniforms: uLangit,
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader:
        "varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
      fragmentShader:
        "uniform vec3 atas;uniform vec3 bawah;varying vec3 vP;void main(){gl_FragColor=vec4(mix(bawah,atas,smoothstep(0.02,0.42,vP.y)),1.0);}",
    }),
  );
  scene.add(kubah);
  const cahayaTex = kanvas(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,.45)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const pendar = (warna: number, ukuran: number) => {
    const m = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: cahayaTex,
        color: warna,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
      }),
    );
    m.scale.setScalar(ukuran);
    return m;
  };
  const matahari = new THREE.Group();
  matahari.add(
    new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 48),
      new THREE.MeshBasicMaterial({ color: 0xfff0b8 }),
    ),
    pendar(0xff9a4a, 34),
  );
  matahari.position.set(-7, 13, -60);
  scene.add(matahari);
  const awan = [
    [-6, 13.5, -34, 1.5],
    [6.5, 16, -36, 1.9],
    [10, 11, -32, 1.1],
    [-12, 17, -38, 1.7],
  ].map(([x, y, z, s]) => {
    const a = new THREE.Group();
    [
      [0, 0, 1],
      [1.1, -0.15, 0.75],
      [-1.1, -0.2, 0.7],
      [0.4, 0.4, 0.7],
    ].forEach(([dx, dy, r]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), putih);
      m.position.set(dx, dy, 0);
      a.add(m);
    });
    a.position.set(x, y, z);
    a.scale.setScalar(s);
    a.userData.x = x;
    scene.add(a);
    return a;
  });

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
  const tanam = (g: THREE.Group, x: number, z: number) => {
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
  const pasang = (warna: number) => {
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
    const s = pasang(c);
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

  // ---- cahaya ----
  const isi = new THREE.HemisphereLight(0xffffff, 0x9a9a78, 1);
  const surya = new THREE.DirectionalLight(0xffffff, 1);
  surya.target.position.set(0, 0, 0);
  surya.castShadow = true;
  surya.shadow.mapSize.set(2048, 2048);
  Object.assign(surya.shadow.camera, {
    left: -8,
    right: 8,
    top: 8,
    bottom: -8,
    near: 0.5,
    far: 36,
  });
  surya.shadow.bias = -0.0008;
  surya.shadow.normalBias = 0.03;
  scene.add(isi, surya, surya.target);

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
    uLangit.atas.value.setHex(w.atas);
    uLangit.bawah.value.setHex(w.bawah);
    isi.color.setHex(w.langit);
    isi.groundColor.setHex(w.tanah);
    isi.intensity = w.isi * Math.PI;
    surya.color.setHex(w.surya);
    surya.intensity = w.kuat * Math.PI;
    surya.position.set(w.arah[0], w.arah[1], w.arah[2]);
    matahari.visible = b3;
    putih.color.setHex(b3 ? 0xffd9c0 : 0xffffff);
    lampu.forEach((b) => {
      const kedip = akhir
        ? (Math.floor(d * 5) + b.i) % 2
          ? 1
          : 0.35
        : 0.9 + 0.1 * Math.sin(d * 3 + b.i * 1.7);
      b.pendar.material.opacity = w.lampu * kedip;
      b.inti.color.setHex(akhir && kedip < 0.5 ? 0xd98a3a : 0xffedb8);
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
    awan.forEach(
      (a, i) => (a.position.x = a.userData.x + d * (0.05 + i * 0.015)),
    );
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
