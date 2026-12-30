import * as THREE from "three";
import {
  buatCahaya,
  buatLangit,
  halus,
  jepit,
  kanvas,
  muncul,
  type Suasana,
} from "./alat";
import { buatKit } from "./kit";
import { buatPantulan, CAHAYA_ALAMI, poles } from "./alami";
import { buatTokoh, type Pose, type Tokoh } from "./tokoh";
import { TANI1 } from "../waktu";

const { T, Selesai, Frasa, mulutPada, TOTAL_DETIK } = TANI1;

type Bidik = { x: number; y: number; z: number; jarak: number; tinggi: number };
type Sudut = { mulai: number; dari: Bidik; ke: Bidik; lama?: number };
type Rumpun = {
  x: number;
  z: number;
  y?: number;
  model?: 0 | 1 | 2;
  skala: number;
  warna?: number;
  /** rebah ke depan/samping, radian */
  rebah?: number;
  miring?: number;
  putar?: number;
};
const Z = 3;
const Z_SAUNG = -8.6;
const LUMPUR = -0.1;
const BIBIT = 0x9ad45a;
const HIJAU = 0x55a832;

export const WAKTU_SAWAH = {
  bajak: T("t1k1") + 0.4,
  plok: T("t1plok"),
  bibit: T("t1u4") - 0.15,
  genggam: T("t1a1") - 0.15,
  tancap: Selesai("t1a1") + 0.15,
  rebutan: T("t1u5") - 0.35,
  jarak: Frasa("t1u5", 1) - 0.05,
  mundur: T("t1a2") - 0.5,
  bruk: T("t1bruk"),
  panen: T("t1k2") + 0.4,
  tumbuh: T("t1tumbuh"),
  kering: T("t1u6") - 0.1,
  warung: T("t1s1") - 0.85,
  tabrak: Selesai("t1a3") + 0.5,
};
const W = WAKTU_SAWAH;

/** Campuran dua suasana hari, k = 0..1. */
const campur = (a: Suasana, b: Suasana, k: number) => {
  const w = (p: number, q: number) =>
    new THREE.Color(p).lerp(new THREE.Color(q), k).getHex();
  const n = (p: number, q: number) => p + (q - p) * k;
  return {
    atas: w(a.atas, b.atas),
    bawah: w(a.bawah, b.bawah),
    surya: w(a.surya, b.surya),
    kuat: n(a.kuat, b.kuat),
    langit: w(a.langit, b.langit),
    tanah: w(a.tanah, b.tanah),
    isi: n(a.isi, b.isi),
    lampu: n(a.lampu, b.lampu),
    arah: a.arah.map((v, i) => n(v, b.arah[i])),
  };
};

export const buatSawah = () => {
  const kit = buatKit();
  const { scene, M, mesh, blendMesh, blendGeo } = kit;
  const { putih, tataLangit } = buatLangit(scene);
  const bantu = new THREE.Object3D();
  const warna = new THREE.Color();

  // ---- tanah, air, dan pematang ----
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.repeat.set(16, 12);
  mesh(
    new THREE.PlaneGeometry(130, 90).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0x96c95a, map: rumput }),
    0,
    -0.3,
    -40,
  );
  const tanahTex = kanvas(1024, 1024, (c) => {
    c.fillStyle = "#b98e58";
    c.fillRect(0, 0, 1024, 1024);
    c.strokeStyle = "rgba(94,62,30,.55)";
    c.lineWidth = 5;
    for (let i = 0; i < 150; i++) {
      let x = (i * 197.3) % 1024;
      let y = (i * 331.7) % 1024;
      c.beginPath();
      c.moveTo(x, y);
      for (let k = 0; k < 4; k++) {
        x += (((i * 13 + k * 29) % 17) - 8) * 7;
        y += (((i * 7 + k * 41) % 17) - 8) * 7;
        c.lineTo(x, y);
      }
      c.stroke();
    }
  });
  tanahTex.wrapS = tanahTex.wrapT = THREE.RepeatWrapping;
  tanahTex.repeat.set(5, 5);
  const petak = (
    m: THREE.Material,
    y: number,
    l: number,
    p: number,
    z: number,
  ) => mesh(new THREE.PlaneGeometry(l, p).rotateX(-Math.PI / 2), m, 0, y, z);
  petak(
    new THREE.MeshLambertMaterial({ map: tanahTex }),
    LUMPUR - 0.02,
    44,
    19,
    4.4,
  );
  // Riak digambar ulang di tepi seberang supaya sambungan ubin tidak terlihat.
  const riak = (dasar: string, corak: string[]) => {
    const t = kanvas(1024, 1024, (c) => {
      c.fillStyle = dasar;
      c.fillRect(0, 0, 1024, 1024);
      for (let i = 0; i < 170; i++) {
        c.fillStyle = corak[i % corak.length];
        const x = (i * 197.3) % 1024;
        const y = (i * 331.7) % 1024;
        const r = 26 + ((i * 7) % 50);
        for (const dx of [-1024, 0, 1024])
          for (const dy of [-1024, 0, 1024]) {
            c.beginPath();
            c.ellipse(x + dx, y + dy, r, r * 0.42, 0, 0, 7);
            c.fill();
          }
      }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(9, 4);
    return t;
  };
  const airTex = riak("#6f8f72", [
    "rgba(196,226,222,.07)",
    "rgba(92,84,50,.10)",
    "rgba(134,176,164,.10)",
  ]);
  const lumpurTex = riak("#86592f", [
    "rgba(60,36,16,.26)",
    "rgba(172,122,72,.30)",
    "rgba(104,68,34,.34)",
  ]);
  const airM = new THREE.MeshLambertMaterial({
    map: airTex,
    transparent: true,
  });
  const air = petak(airM, 0, 44, 19, 4.4);
  const pantulan = buatPantulan(44, 19);
  pantulan.mesh.position.set(0, 0.004, 4.4);
  scene.add(pantulan.mesh);
  // Petak-petak seberang
  const airJauh = new THREE.MeshLambertMaterial({ color: 0x86b7b0 });
  petak(airJauh, -0.06, 60, 12, -11.6);
  const pematang = (z: number, x0: number, x1: number) => {
    for (let x = x0; x < x1; x += 1) {
      const p = blendMesh("pematang", null);
      p.position.set(x + 0.5, -0.04, z + Math.sin(x * 0.7) * 0.06);
      p.scale.set(1.12, 1.9 + ((x * 7) % 3) * 0.08, 1.15);
      scene.add(p);
    }
  };
  pematang(-5.2, -12, 12);
  pematang(-12.4, -16, 16);
  pematang(-17.6, -20, 20);
  const semak = blendGeo("rumput");
  const semakI = new THREE.InstancedMesh(
    semak,
    new THREE.MeshLambertMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
    }),
    90,
  );
  for (let i = 0; i < 90; i++) {
    bantu.position.set(
      -11 + ((i * 0.618) % 1) * 22,
      0.08,
      -5.2 + (i % 2 ? 0.26 : -0.26),
    );
    bantu.rotation.set(0, i * 2.4, 0);
    bantu.scale.setScalar(0.9 + (i % 5) * 0.16);
    bantu.updateMatrix();
    semakI.setMatrixAt(i, bantu.matrix);
  }
  scene.add(semakI);

  // ---- padi: tiga model game (daun, bunting, panen) yang ditata ulang tiap frame ----
  const padiGeo = (n: string) => {
    // Normal condong ke atas supaya daun tipis tidak menghitam dari belakang (sama seperti di game)
    const g = blendGeo(n).clone();
    const nr = g.attributes.normal;
    const v = new THREE.Vector3();
    for (let i = 0; i < nr.count; i++) {
      v.fromBufferAttribute(nr, i);
      v.set(v.x * 0.35, Math.abs(v.y) * 0.35 + 0.9, v.z * 0.35).normalize();
      nr.setXYZ(i, v.x, v.y, v.z);
    }
    return g;
  };
  const daunM = () => {
    const m = new THREE.MeshLambertMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
    });
    m.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace(/gl_FrontFacing/g, "true");
    };
    m.customProgramCacheKey = () => "daun";
    return m;
  };
  const geoPadi = ["padi_daun", "padi_bunting", "padi_panen"].map(padiGeo);
  const buatLadang = (maks: number) => {
    const isi = geoPadi.map((g) => {
      const m = new THREE.InstancedMesh(g, daunM(), maks);
      m.frustumCulled = false;
      m.receiveShadow = true;
      m.setColorAt(0, warna.setHex(0xffffff));
      scene.add(m);
      return m;
    });
    return (daftar: Rumpun[]) => {
      const n = [0, 0, 0];
      daftar.slice(0, maks).forEach((r) => {
        const j = r.model ?? 0;
        bantu.position.set(r.x, r.y ?? LUMPUR + 0.06, r.z);
        bantu.rotation.set(r.rebah ?? 0, r.putar ?? 0, r.miring ?? 0);
        bantu.scale.setScalar(Math.max(0.001, r.skala));
        bantu.updateMatrix();
        isi[j].setMatrixAt(n[j], bantu.matrix);
        isi[j].setColorAt(n[j]++, warna.setHex(r.warna ?? 0xffffff));
      });
      isi.forEach((m, j) => {
        m.count = n[j];
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
      });
    };
  };
  const ladang = buatLadang(900);
  const ladangJauh = buatLadang(900);
  const jauh = Array.from({ length: 17 * 44 }, (_, i) => {
    const x = -11 + (i % 44) * 0.52 + ((i * 7) % 5) * 0.03;
    const z = -5.9 - Math.floor(i / 44) * 0.66;
    return { x, z, putar: i * 1.7, s: 1 + ((i * 13) % 7) * 0.03 };
  }).filter(
    (r) =>
      (Math.abs(r.x) > 2 || Math.abs(r.z - Z_SAUNG) > 2) &&
      Math.abs(r.z + 12.4) > 0.5,
  );
  let fase = -1;
  const tataJauh = (f: number) => {
    if (f === fase) return;
    fase = f;
    ladangJauh(
      jauh.map((r) => ({
        ...r,
        y: -0.04,
        model: f === 2 ? 2 : f === 1 ? 1 : 0,
        skala: r.s,
        warna: f ? 0xffffff : HIJAU,
      })),
    );
  };

  // ---- latar: saung, gunung, pohon, rumah, orang-orangan ----
  const saung = blendMesh("saung", null);
  saung.position.set(0, -0.06, Z_SAUNG);
  saung.scale.setScalar(1.12);
  scene.add(saung);
  const gunung = (x: number, z: number, r: number, h: number, c: number) => {
    const g = new THREE.ConeGeometry(r, h, 48, 12);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i));
      const y = p.getY(i) / h + 0.5;
      const k = (0.72 + 0.28 * y) * (1 + 0.06 * Math.sin(a * 9) * (1 - y));
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    mesh(g, M(c), x, h / 2 - 1, z);
  };
  gunung(-9, -88, 34, 31, 0x6f94b4);
  gunung(17, -96, 30, 23, 0x86a8bf);
  [
    [-24, -46, 14, 0x6fa862],
    [4, -54, 17, 0x86b878],
    [25, -48, 15, 0x6a9e5e],
  ].forEach(([x, z, r, c]) =>
    mesh(new THREE.SphereGeometry(r, 28, 18), M(c), x, -r * 0.55, z),
  );
  const tanam = (g: THREE.Group, x: number, z: number) => {
    g.position.set(x, -0.1, z);
    scene.add(g);
  };
  tanam(kit.KELAPA.obj(1.15, 0), -3.7, -12.6);
  tanam(kit.KELAPA.obj(1.0, 1), 4.3, -12.4);
  tanam(kit.RINDANG.obj(1.05, 0), -6.4, -18);
  tanam(kit.MANGGA.obj(1.1, 1), 6.6, -18.4);
  const orang = new THREE.Group();
  {
    const st = M(0x7a5a34);
    const jerami = M(0xd9b86a);
    mesh(new THREE.CylinderGeometry(0.05, 0.05, 2, 6), st, 0, 1, 0, orang);
    mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 1.7, 6).rotateZ(Math.PI / 2),
      st,
      0,
      1.5,
      0,
      orang,
    );
    mesh(
      new THREE.CylinderGeometry(0.2, 0.3, 0.72, 14),
      M(0x5b4a9a),
      0,
      1.25,
      0,
      orang,
    );
    [-0.45, 0.45].forEach((x) =>
      mesh(
        new THREE.CylinderGeometry(0.1, 0.12, 0.5, 12).rotateZ(Math.PI / 2),
        M(0x6b5ab0),
        x,
        1.5,
        0,
        orang,
      ),
    );
    mesh(new THREE.SphereGeometry(0.22, 18, 14), jerami, 0, 1.86, 0, orang);
    mesh(
      new THREE.ConeGeometry(0.46, 0.26, 20),
      M(0xc99a48),
      0,
      2.08,
      0,
      orang,
    );
    [-0.08, 0.08].forEach((x) =>
      mesh(
        new THREE.SphereGeometry(0.028, 10, 8),
        M(0x1c120c),
        x,
        1.88,
        0.205,
        orang,
      ),
    );
    orang.position.set(2.5, -0.1, -6.4);
    orang.rotation.y = -0.2;
    scene.add(orang);
  }

  // ---- kerbau dan bajak ----
  const kerbau = new THREE.Group();
  const kakiKerbau: THREE.Mesh[] = [];
  {
    const kulit = M(0x5b5563);
    const gelap = M(0x3f3a47);
    const tanduk = M(0xe9dcc0);
    const badan = mesh(
      new THREE.SphereGeometry(0.5, 28, 20),
      kulit,
      0,
      0.88,
      0,
      kerbau,
    );
    badan.scale.set(1.45, 0.86, 0.82);
    const kepala = new THREE.Group();
    kepala.position.set(0.86, 1.08, 0.08);
    kepala.rotation.y = -0.75;
    kerbau.add(kepala);
    kerbau.userData.kepala = kepala;
    const k = mesh(
      new THREE.SphereGeometry(0.3, 24, 18),
      kulit,
      0,
      0,
      0,
      kepala,
    );
    k.scale.set(1.12, 0.95, 0.92);
    const moncong = mesh(
      new THREE.SphereGeometry(0.2, 20, 14),
      M(0x8d8494),
      0.25,
      -0.1,
      0,
      kepala,
    );
    moncong.scale.set(0.95, 0.75, 1.05);
    [-1, 1].forEach((s) => {
      mesh(
        new THREE.SphereGeometry(0.03, 10, 8),
        gelap,
        0.42,
        -0.06,
        s * 0.08,
        kepala,
      );
      const m = mesh(
        new THREE.SphereGeometry(0.055, 14, 10),
        putih,
        0.24,
        0.1,
        s * 0.15,
        kepala,
      );
      m.castShadow = false;
      mesh(
        new THREE.SphereGeometry(0.032, 12, 8),
        gelap,
        0.285,
        0.1,
        s * 0.155,
        kepala,
      );
      const telinga = mesh(
        new THREE.SphereGeometry(0.1, 14, 10),
        kulit,
        -0.06,
        0.1,
        s * 0.36,
        kepala,
      );
      telinga.scale.set(0.5, 0.45, 1.3);
      const kurva = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.2, s * 0.14),
        new THREE.Vector3(-0.08, 0.28, s * 0.36),
        new THREE.Vector3(-0.16, 0.42, s * 0.5),
        new THREE.Vector3(-0.2, 0.58, s * 0.46),
      ]);
      mesh(
        new THREE.TubeGeometry(kurva, 16, 0.045, 10),
        tanduk,
        0,
        0,
        0,
        kepala,
      );
    });
    [
      [-0.45, -0.22],
      [-0.45, 0.22],
      [0.42, -0.22],
      [0.42, 0.22],
    ].forEach(([x, z]) => {
      const g = new THREE.CylinderGeometry(0.1, 0.085, 0.66, 12);
      g.translate(0, -0.3, 0);
      kakiKerbau.push(mesh(g, gelap, x, 0.58, z, kerbau));
    });
    const ekor = mesh(
      new THREE.CylinderGeometry(0.02, 0.03, 0.55, 8),
      gelap,
      -0.74,
      0.78,
      0,
      kerbau,
    );
    ekor.rotation.z = -0.25;
    const kayu = M(0x8a5f30);
    // Kuk, batang tarik, dan mata bajak
    mesh(new THREE.BoxGeometry(0.1, 0.09, 0.9), kayu, 0.42, 1.36, 0, kerbau);
    const batang = mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.9, 8),
      kayu,
      -0.5,
      0.9,
      0.46,
      kerbau,
    );
    batang.rotation.z = -1.12;
    const gagang = mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.95, 8),
      kayu,
      -1.42,
      0.55,
      0.46,
      kerbau,
    );
    gagang.rotation.z = 0.3;
    const mata = mesh(
      new THREE.ConeGeometry(0.13, 0.4, 4),
      M(0x9aa0a6),
      -1.24,
      0.02,
      0.46,
      kerbau,
    );
    mata.rotation.z = -2.1;
  }
  scene.add(kerbau);

  // ---- muka kecil untuk bibit yang berebut makanan ----
  const muka = Array.from({ length: 9 }, () => {
    const g = new THREE.Group();
    const kulit = mesh(
      new THREE.SphereGeometry(0.1, 20, 14),
      M(0x8fcf52),
      0,
      0,
      0,
      g,
    );
    kulit.scale.set(1.15, 1, 0.8);
    [-1, 1].forEach((s) => {
      mesh(
        new THREE.SphereGeometry(0.033, 14, 10),
        putih,
        s * 0.045,
        0.022,
        0.07,
        g,
      );
      mesh(
        new THREE.SphereGeometry(0.018, 12, 8),
        M(0x15100c),
        s * 0.045,
        0.02,
        0.093,
        g,
      );
    });
    const mulut = mesh(
      new THREE.TorusGeometry(0.026, 0.007, 8, 16, Math.PI),
      M(0x5a1a18),
      0,
      -0.035,
      0.082,
      g,
    );
    const alis = [-1, 1].map((s) => {
      const a = mesh(
        new THREE.BoxGeometry(0.05, 0.012, 0.012),
        M(0x2f4a18),
        s * 0.045,
        0.068,
        0.085,
        g,
      );
      a.userData.s = s;
      return a;
    });
    g.userData = { mulut, alis };
    scene.add(g);
    return g;
  });

  // ---- nasi Bu Siti ----
  const nasi = new THREE.Group();
  mesh(
    new THREE.CylinderGeometry(0.27, 0.2, 0.05, 28),
    M(0x3f8fd8),
    0,
    0,
    0,
    nasi,
  );
  const gunungan = mesh(
    new THREE.SphereGeometry(0.19, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    M(0xffffff),
    0,
    0.02,
    0,
    nasi,
  );
  gunungan.scale.y = 1.05;
  mesh(
    new THREE.SphereGeometry(0.05, 12, 10),
    M(0xe5483b),
    0.2,
    0.05,
    0.08,
    nasi,
  );
  mesh(
    new THREE.SphereGeometry(0.06, 12, 10),
    M(0xf2b230),
    -0.18,
    0.05,
    0.1,
    nasi,
  ).scale.y = 0.6;
  scene.add(nasi);

  // ---- cipratan lumpur ----
  const tetesM = M(0x7a5a34);
  const tetes = Array.from({ length: 80 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.03 + ((i * 7) % 5) * 0.012, 10, 8),
      tetesM,
    );
    const a = i * 2.399;
    const r = 0.5 + ((i * 0.7548) % 1) * 1.6;
    m.userData = {
      x: Math.cos(a) * r,
      z: Math.sin(a) * r * 0.7,
      y: 1.6 + ((i * 0.5698) % 1) * 3.4,
    };
    scene.add(m);
    return m;
  });

  // ---- tokoh ----
  const asep = buatTokoh(kit, kit.CHIBI.asep, 1);
  const ujang = buatTokoh(kit, kit.CHIBI.ujang, 3.7);
  const kades = buatTokoh(kit, kit.CHIBI.kades, 5.1);
  const siti = buatTokoh(kit, kit.CHIBI.siti, 2.3);
  const semua = [asep, ujang, kades, siti];
  semua.forEach((t) => {
    t.g.scale.setScalar(1.1);
    poles(t.g);
    scene.add(t.g);
  });
  // Berlumur lumpur: semua bagian jadi cokelat kecuali mata.
  const lumpurM = M(0x7d5c36);
  const buatKotor = (t: Tokoh) => {
    const asli: [THREE.Mesh, THREE.Material | THREE.Material[]][] = [];
    t.g.traverse((o) => {
      if (
        o instanceof THREE.Mesh &&
        !o.userData.garis &&
        !t.mata.includes(o) &&
        !t.mata.includes(o.parent as THREE.Object3D)
      )
        asli.push([o, o.material]);
    });
    // Mata game berwarna gelap; saat berlumpur diberi bola putih supaya kedipnya terlihat.
    const bola = t.mata
      .filter((o) => o.position.z < 0.3)
      .map((o) => {
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(0.088, 24, 16),
          putih,
        );
        m.position.copy(o.position);
        m.position.z -= 0.03;
        m.scale.set(1, 1.15, 0.45);
        t.kepala.add(m);
        return m;
      });
    let kini: boolean | null = null;
    return (ya: boolean) => {
      if (ya === kini) return;
      kini = ya;
      asli.forEach(([o, m]) => (o.material = ya ? lumpurM : m));
      bola.forEach((b) => (b.visible = ya));
    };
  };
  const kotorAsep = buatKotor(asep);
  const kotorKades = buatKotor(kades);
  // Peci Pak Kades yang melayang di akhir
  const peciAsli = kades.kepala.children.filter(
    (o) => Math.abs(o.position.y - 0.4) < 0.005,
  );
  const peci = mesh(
    new THREE.CylinderGeometry(0.28, 0.3, 0.2, 28),
    M(0x141414),
    0,
    0,
    0,
  );

  const tataCahaya = buatCahaya(scene);
  const kabut = new THREE.Fog(0xffffff, 16, 150);
  scene.traverse((o) => {
    if (o instanceof THREE.DirectionalLight) o.shadow.radius = 5;
  });

  // ---- naskah gerak ----
  const tanamPose: Pose = {
    kiri: [0.95, 0.05],
    kanan: [0.95, 0.05],
    kepala: [-0.15, 0, 0],
  };
  const gerakAsep: [number, Pose][] = [
    [0, tanamPose],
    [
      T("t1u1") + 0.35,
      { kiri: [0.1, 1.2], kanan: [0.1, 1.2], hadap: 0.3, mata: 1.35 },
    ],
    [
      T("t1u2") - 0.25,
      {
        kiri: [0.2, 0.7],
        kanan: [0.2, 0.7],
        hadap: 1.5,
        kepala: [0.2, 0.9, 0],
      },
    ],
    [
      Frasa("t1u2", 1),
      {
        kiri: [1.9, -0.45],
        kanan: [1.9, -0.45],
        hadap: 0.35,
        kepala: [0.15, 0, 0.1],
      },
    ],
    [
      W.plok,
      { kiri: [0.4, 2.2], kanan: [0.4, 2.2], hadap: 0, kepala: [-0.2, 0, 0] },
    ],
    [
      W.plok + 0.6,
      { kiri: [0.05, 0.6], kanan: [0.05, 0.6], hadap: 0, mata: 1.25 },
    ],
    [
      W.genggam,
      {
        kiri: [2.6, 0.1],
        kanan: [2.6, 0.1],
        hadap: 0,
        kepala: [-0.1, 0, 0.05],
      },
    ],
    [
      W.tancap - 0.1,
      { kiri: [0.8, 0.1], kanan: [0.8, 0.1], hadap: 0, kepala: [0.15, 0, 0] },
    ],
    [W.mundur, tanamPose],
    [
      Frasa("t1a2", 1),
      { ...tanamPose, kiri: [1.05, 0.1], kepala: [-0.2, 0, 0.12] },
    ],
    [
      W.bruk,
      { kiri: [0.4, 2.3], kanan: [0.4, 2.3], kepala: [-0.2, 0, 0], mata: 1.4 },
    ],
    [
      W.bruk + 0.75,
      { kiri: [0.2, 0.5], kanan: [0.2, 0.5], hadap: 0.1, mata: 1.25 },
    ],
    [W.bruk + 1.25, { hadap: 0.35, kepala: [0, 0.35, 0], mata: 1.25 }],
    [W.warung, { kiri: [0.1, 0.5], kanan: [0.1, 0.5], hadap: 0 }],
    [
      T("t1a3") - 0.1,
      {
        kiri: [0.2, 0.4],
        kanan: [0.8, 0.8],
        hadap: 0.25,
        kepala: [0, 0.35, 0.1],
      },
    ],
    [
      W.tabrak,
      { kiri: [0.4, 2.3], kanan: [0.4, 2.3], kepala: [-0.15, 0, 0], mata: 1.4 },
    ],
  ];
  const gerakUjang: [number, Pose][] = [
    [0, { hadap: -0.5 }],
    [
      T("t1u1") - 0.05,
      {
        kiri: [1.5, 0.3],
        kanan: [0.3, 1.9],
        hadap: -0.45,
        kepala: [-0.05, -0.1, 0],
        mata: 1.3,
      },
    ],
    [T("t1u2"), { kiri: [1.35, 0.4], hadap: -0.5, kepala: [0.15, -0.1, 0] }],
    [
      Frasa("t1u2", 1),
      {
        kiri: [0.6, 0.8],
        kanan: [0.6, 0.8],
        hadap: -0.25,
        kepala: [0, 0, 0.1],
      },
    ],
    [W.bajak, { kiri: [1.1, 0.05], kanan: [1.1, 0.05], hadap: 0.9 }],
    [
      W.bibit,
      {
        kanan: [1.45, 0.1],
        kiri: [0.1, 0.5],
        hadap: 0.05,
        kepala: [0.05, 0.2, 0],
      },
    ],
    [
      Frasa("t1u4", 1),
      {
        kanan: [1.45, 0.1],
        kiri: [1.0, 0.8],
        hadap: 0,
        kepala: [0, 0, -0.1],
      },
    ],
    [
      W.kering,
      { kiri: [0.2, 1.2], kanan: [0.2, 1.2], hadap: 0, kepala: [-0.06, 0, 0] },
    ],
    [
      Frasa("t1u6", 1),
      { kanan: [1.3, 0.5], kiri: [0.1, 0.5], hadap: 0.15, kepala: [0, 0, 0.1] },
    ],
  ];
  const gerakKades: [number, Pose][] = [
    [0, { kiri: [0.1, 0.9], kanan: [0.1, 0.9], hadap: 0.9 }],
    [
      W.bruk,
      { kiri: [0.4, 2.3], kanan: [0.4, 2.3], kepala: [-0.2, 0, 0], mata: 1.4 },
    ],
    [
      W.bruk + 0.75,
      { kiri: [0.1, 0.9], kanan: [0.1, 0.9], hadap: -0.1, mata: 1.2 },
    ],
    [W.bruk + 1.25, { kiri: [0.1, 0.9], kanan: [0.1, 0.9], hadap: -0.4 }],
    [W.warung, { kiri: [0.1, 0.5], kanan: [0.1, 0.5], hadap: 0.7 }],
    [
      W.tabrak,
      { kiri: [0.4, 2.3], kanan: [0.4, 2.3], kepala: [-0.2, 0, 0], mata: 1.4 },
    ],
  ];
  const gerakSiti: [number, Pose][] = [
    [0, { kiri: [1.15, -0.1], kanan: [1.15, -0.1], hadap: -0.25 }],
    [
      T("t1s1"),
      {
        kiri: [1.15, -0.1],
        kanan: [1.15, -0.1],
        hadap: -0.35,
        kepala: [0, -0.2, 0.1],
      },
    ],
    [
      W.tabrak,
      {
        kiri: [1.15, -0.1],
        kanan: [1.15, -0.1],
        hadap: -0.3,
        kepala: [-0.1, -0.2, 0],
        mata: 1.35,
      },
    ],
  ];

  // ---- kamera ----
  const b = (
    x: number,
    y: number,
    jarak: number,
    z = Z,
    tinggi = 1.5,
  ): Bidik => ({ x, y, z, jarak, tinggi });
  const sudut: Sudut[] = [
    {
      mulai: 0,
      dari: b(0, 1.05, 8, 2, 3.2),
      ke: b(0, 1.15, 6.6, 2.6, 2.9),
      lama: 1.6,
    },
    {
      mulai: T("t1u2") - 0.25,
      dari: b(0, 0.85, 7.2, 2.2, 3.7),
      ke: b(0, 0.85, 6.6, 2.2, 3.7),
    },
    { mulai: W.bajak, dari: b(0, 1.25, 10.2, 2), ke: b(0, 1.25, 9.4, 2) },
    { mulai: W.plok, dari: b(0, 1.2, 5.6), ke: b(0, 1.25, 4.4), lama: 1 },
    { mulai: W.bibit, dari: b(0, 1.32, 4.4), ke: b(0.03, 1.3, 3.8) },
    { mulai: W.genggam, dari: b(0, 1.5, 6), ke: b(0, 1.45, 5.7) },
    {
      mulai: W.rebutan,
      dari: b(0, 0.12, 3, Z, 1.1),
      ke: b(0, 0.12, 2.75, Z, 1.1),
    },
    {
      mulai: W.jarak,
      dari: b(0, -0.1, 4.3, 2.6, 2.1),
      ke: b(0, -0.1, 4.0, 2.6, 2.1),
    },
    {
      mulai: W.mundur,
      dari: b(0, 0.9, 6.4, 2, 2.3),
      ke: b(0, 0.8, 6.4, 0.6, 2.4),
    },
    {
      mulai: W.bruk,
      dari: b(0, 0.95, 5.6, -0.9, 2),
      ke: b(0, 1.05, 4.7, -0.9, 1.7),
      lama: 1,
    },
    {
      mulai: W.panen,
      dari: b(0, 1.0, 8.2, 1.5, 2.6),
      ke: b(0, 1.25, 7, 1.5, 2.2),
      lama: W.kering - W.panen,
    },
    { mulai: W.kering, dari: b(0, 1.35, 5.6), ke: b(0, 1.35, 5) },
    { mulai: W.warung, dari: b(0, 1.45, 6.6), ke: b(0, 1.42, 6.1) },
    {
      mulai: W.tabrak + 0.2,
      dari: b(0, 1.42, 6.1),
      ke: b(0, 1.65, 7.2),
      lama: 0.8,
    },
  ];

  const taruh = (o: THREE.Object3D, x: number, y: number, z: number) => {
    o.visible = true;
    o.position.set(x, y, z);
  };
  const langkah = (t: Tokoh, d: number, kuat: number) =>
    t.kaki.forEach(
      (k, i) => (k.rotation.x = Math.sin(d * 11 + i * Math.PI) * 0.55 * kuat),
    );
  const tangan = new THREE.Vector3();

  /** Menata seluruh panggung untuk detik `d`. Hanya bergantung pada `d`. */
  const tata = (d: number, kamera: THREE.PerspectiveCamera) => {
    const antara = (a: number, z: number) => d >= a && d < z;
    semua.forEach((t) => {
      t.g.visible = false;
      t.g.rotation.x = 0;
      langkah(t, 0, 0);
    });
    [kerbau, nasi, peci, ...muka].forEach((o) => (o.visible = false));
    peciAsli.forEach((o) => (o.visible = true));
    const padi: Rumpun[] = [];
    let kotorA = false;
    let kotorK = false;

    if (d < W.bajak) {
      // Asep maju ke arah kamera; bibit di belakangnya terinjak.
      const henti = T("t1u1") + 0.35;
      const k = jepit(d / henti);
      const za = -0.6 + k * 3.3;
      const jalan = d < henti;
      taruh(asep.g, -0.62, LUMPUR, za);
      if (jalan) {
        asep.g.rotation.x = 0.22 + Math.sin(d * 11) * 0.08;
        langkah(asep, d, 1);
      }
      taruh(ujang.g, 0.72, LUMPUR, 2.7);
      for (let i = 0; i < 48; i++) {
        const z = 2.5 - Math.floor(i / 3) * 0.42;
        const x = -0.62 + ((i % 3) - 1) * 0.46;
        if (z > za + 0.35) continue;
        const inj = halus((za - z - 0.05) / 0.35);
        // Yang masih setengah berdiri rebah beruntun seperti domino.
        const domino = halus((d - T("t1u2") - (i / 48) * 0.9) / 0.25);
        const rebah =
          i % 2 ? inj * 1.45 : inj * 0.45 + domino * (1.45 - inj * 0.45);
        padi.push({
          x,
          z,
          skala: 0.8,
          warna: rebah > 1 ? 0xb58a34 : BIBIT,
          rebah: (i % 4 < 2 ? 1 : -1) * rebah,
          putar: i,
        });
      }
      // Barisan rapi milik Mang Ujang
      for (let i = 0; i < 48; i++)
        padi.push({
          x: 0.42 + (i % 4) * 0.42,
          z: 2.0 - Math.floor(i / 4) * 0.5,
          skala: 0.56,
          warna: BIBIT,
          putar: i * 1.3,
          miring: Math.sin(d * 2 + i) * 0.05,
        });
    } else if (d < W.plok) {
      const k = (d - W.bajak) / (W.plok - W.bajak);
      const x = -0.1 + k * 0.6;
      taruh(kerbau, x + 0.25, LUMPUR - 0.05, 2);
      kakiKerbau.forEach(
        (m, i) =>
          (m.rotation.z = Math.sin(d * 6 + (i % 3 ? Math.PI : 0)) * 0.35),
      );
      kerbau.userData.kepala.rotation.z = Math.sin(d * 3) * 0.08;
      taruh(ujang.g, x - 1.25, LUMPUR, 2.1);
      ujang.g.rotation.x = 0.05;
      langkah(ujang, d * 0.7, 0.8);
    } else if (d < W.bibit) {
      const u = d - W.plok;
      const lari = jepit(u / 0.3);
      const jatuh = halus((u - 0.22) / 0.2);
      const bangun = muncul(d, W.plok + 0.6, 0.3);
      taruh(asep.g, 0, LUMPUR, 1.8 + lari * 1.2 - bangun * 0.2);
      asep.g.rotation.x = 1.5 * jatuh * (1 - bangun);
      asep.g.position.y += Math.sin(Math.PI * jepit(u / 0.4)) * 0.25;
      langkah(asep, d, u < 0.3 ? 1 : 0);
      kotorA = u > 0.42;
      taruh(kerbau, 0.35, LUMPUR - 0.05, 0.2);
      kakiKerbau.forEach((m) => (m.rotation.z = 0));
    } else if (d < W.genggam) {
      taruh(ujang.g, 0, LUMPUR, Z);
    } else if (d < W.rebutan) {
      taruh(asep.g, 0, LUMPUR, Z);
      const k = halus((d - W.tancap + 0.12) / 0.14);
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4;
        const r = Math.sqrt(i / 26) * 0.26;
        padi.push({
          x: Math.cos(a) * r,
          y: 1.52 - k * 1.57 + Math.sin(d * 5) * 0.03 * (1 - k),
          z: Z + 0.12 + k * 0.58 + Math.sin(a) * r * 0.6,
          skala: 0.8,
          warna: BIBIT,
          miring: -Math.cos(a) * r * 1.1,
          rebah: Math.sin(a) * r,
          putar: i,
        });
      }
    } else if (d < W.mundur) {
      const rapi = d >= W.jarak;
      const k = muncul(d, W.jarak, 0.3);
      muka.forEach((m, i) => {
        const kol = (i % 3) - 1;
        const bar = Math.floor(i / 3) - 1;
        const sikut = Math.sin(d * 17 + i * 2.1) * 0.05;
        const x = rapi ? kol * 0.56 : kol * 0.24 + (bar % 2) * 0.09 + sikut;
        const z = rapi ? 2.6 + bar * 0.56 : Z + bar * 0.17;
        const miring = rapi ? Math.sin(d * 2.2 + i) * 0.06 : sikut * 4;
        const y = LUMPUR + 0.16 + (rapi ? 0 : Math.abs(sikut) * 0.8);
        padi.push({
          x,
          z: z - 0.03,
          y: y - 0.12,
          skala: rapi ? 0.85 * k : 0.72,
          warna: rapi ? 0x7fcf48 : 0xc4cf52,
          miring,
          putar: i,
        });
        taruh(m, x, y + 0.02, z + 0.06);
        m.rotation.z = miring;
        m.scale.setScalar(rapi ? 1.05 : 1.15);
        m.userData.mulut.rotation.z = rapi ? Math.PI : 0;
        m.userData.alis.forEach((a: THREE.Mesh) => {
          a.rotation.z = a.userData.s * (rapi ? -0.15 : 0.5);
        });
      });
    } else if (d < W.panen) {
      const k = jepit((d - W.mundur) / (W.bruk - W.mundur));
      const za = 2.7 - Math.pow(k, 1.35) * 3.5;
      if (d < W.bruk) {
        taruh(asep.g, 0, LUMPUR, za);
        asep.g.rotation.x = 0.25 + Math.sin(d * 16) * 0.1;
        langkah(asep, d * 1.3, 1);
        taruh(kades.g, 0.45, LUMPUR, -1.5);
      } else {
        const u = d - W.bruk;
        const jatuh = halus(u / 0.22);
        const bangun = muncul(d, W.bruk + 0.7, 0.35);
        const r = -1.45 * jatuh * (1 - bangun);
        taruh(asep.g, -0.52 * jatuh, LUMPUR, -0.9);
        taruh(kades.g, 0.45 + 0.07 * jatuh, LUMPUR, -1.3 + bangun * 0.4);
        asep.g.rotation.x = kades.g.rotation.x = r;
        kotorA = kotorK = u > 0.25;
      }
      for (let i = 0; i < 80; i++) {
        const z = 3.1 - Math.floor(i / 5) * 0.27;
        if (z < Math.max(za, -0.8) + 0.45) continue;
        padi.push({
          x: ((i % 5) - 2) * 0.42,
          z,
          skala: 0.56 * jepit((z - za - 0.4) / 0.3),
          warna: BIBIT,
          putar: i * 1.3,
          miring: Math.sin(d * 2 + i) * 0.05,
        });
      }
    } else {
      // Tiga bulan: bibit -> hijau -> bunting -> menguning
      const f = jepit((d - W.tumbuh + 0.1) / 1.75) * 3;
      const tahap = Math.min(3, Math.floor(f));
      const pop = 0.82 + 0.18 * jepit((f - tahap) * 4);
      const depan = d >= W.warung ? 1.0 : d >= W.kering ? 2.1 : 4.2;
      for (let i = 0; i < 620; i++) {
        const x = -4.2 + (i % 20) * 0.44 + ((i * 7) % 5) * 0.03;
        const z = 4 - Math.floor(i / 20) * 0.3;
        if (z > depan || z < -4.7) continue;
        padi.push({
          x,
          z,
          model: tahap === 3 ? 2 : tahap === 2 ? 1 : 0,
          skala:
            (tahap === 0 ? 0.56 + f * 0.25 : pop) * (1 + ((i * 13) % 7) * 0.03),
          warna: tahap === 0 ? BIBIT : tahap === 1 ? HIJAU : 0xffffff,
          putar: i * 1.7,
          miring: Math.sin(d * 1.8 + x * 1.3 + z) * 0.07,
        });
      }
      if (antara(W.kering, W.warung)) taruh(ujang.g, 0, LUMPUR, Z);
      if (d >= W.warung) {
        // Asep masuk sambil mundur menjauhi kamera, lalu mundur lagi menabrak Pak Kades.
        const masuk = halus((d - W.warung) / 0.8);
        const lagi = halus((d - W.tabrak + 0.35) / 0.4);
        taruh(asep.g, -0.72, LUMPUR, 5.4 - masuk * 2.3 - lagi * 0.85);
        langkah(asep, d, masuk < 1 || (lagi > 0 && lagi < 1) ? 1 : 0);
        taruh(siti.g, 0.78, LUMPUR, Z);
        taruh(nasi, 0.65, 0.78, Z + 0.52);
        const jatuh = halus((d - W.tabrak) / 0.25);
        taruh(kades.g, 0.02, LUMPUR, 1.7 - jatuh * 0.2);
        kades.g.rotation.x = -1.35 * jatuh;
        if (jatuh > 0) {
          const u = d - W.tabrak;
          peciAsli.forEach((o) => (o.visible = false));
          // Peci melayang lalu mendarat di atas nasi Bu Siti.
          const p = jepit(u / 1.05);
          taruh(
            peci,
            0.02 + p * 0.63,
            1.75 + Math.sin(Math.PI * p) * 1.3 - p * 0.8,
            1.7 + p * (Z + 0.52 - 1.7),
          );
          peci.rotation.set((1 - p) * 9, 0, (1 - p) * 5);
        }
      }
    }
    kotorAsep(kotorA);
    kotorKades(kotorK);
    asep.pose(d, gerakAsep, mulutPada("asep", d));
    ujang.pose(d, gerakUjang, mulutPada("ujang", d));
    kades.pose(d, gerakKades, d > W.tabrak && d < W.tabrak + 1 ? 0.8 : 0);
    siti.pose(d, gerakSiti, mulutPada("siti", d));

    if (antara(W.bibit, W.genggam)) {
      // Tiga batang bibit di tangan Mang Ujang
      ujang.g.updateMatrixWorld(true);
      ujang.lenganKa.localToWorld(tangan.set(0, -0.32, 0.03));
      for (let i = 0; i < 3; i++)
        padi.push({
          x: tangan.x + (i - 1) * 0.035,
          y: tangan.y - 0.06,
          z: tangan.z + 0.06,
          skala: 0.72,
          warna: BIBIT,
          miring: -(i - 1) * 0.3,
          putar: i * 2,
        });
    }
    ladang(padi);

    // ---- air dan musim ----
    const dewasa = d >= W.panen ? jepit((d - W.tumbuh) / 1.75) : 0;
    tataJauh(dewasa > 0.95 ? 2 : dewasa > 0.6 ? 1 : 0);
    const surut = d < W.panen ? 0 : halus((d - Frasa("t1u6", 0)) / 1.4);
    airM.opacity = 1 - surut;
    air.visible = surut < 1;
    pantulan.tata(d, antara(W.bajak, W.bibit) ? 0.25 : 1 - surut);
    airM.map = antara(W.bajak, W.bibit) ? lumpurTex : airTex;
    airJauh.color.setHex(dewasa > 0.95 ? 0xb08a50 : 0x86b7b0);
    airTex.offset.set(Math.sin(d * 0.3) * 0.02, d * 0.004);

    const semprot = (
      [
        [W.plok + 0.36, 0, 3.4, 1],
        [W.tancap, 0, 3.7, 0.7],
        [W.bruk + 0.18, 0, -1.4, 1.15],
      ] as const
    ).findLast(([t]) => d >= t);
    tetes.forEach((m) => {
      const [t0, x, z, kuat] = semprot ?? [0, 0, 0, 0];
      const u = semprot ? d - t0 : 9;
      const y = 0.05 + m.userData.y * kuat * u - 5.5 * u * u;
      m.visible = u < 1.5 && y > -0.05;
      if (antara(W.rebutan, W.mundur)) m.visible = false;
      m.position.set(
        x + m.userData.x * u * kuat,
        y,
        z + m.userData.z * u * kuat,
      );
    });

    const senja = halus((dewasa - 0.45) / 0.55);
    const w = campur(CAHAYA_ALAMI[0], CAHAYA_ALAMI[1], senja);
    // Selang waktu: siang-malam berkelebat cepat
    if (antara(W.tumbuh, W.kering))
      w.kuat *= 0.72 + 0.28 * Math.cos(d * 16) * (1 - senja) + 0.28 * senja;
    tataLangit(d, w, senja > 0.6);
    tataCahaya(w);
    kabut.color.setHex(w.bawah);

    // Kamera digeser supaya saung di belakang tetap di tengah layar.
    const i = sudut.findLastIndex((x) => d >= x.mulai);
    const sd = sudut[Math.max(0, i)];
    const batas = sudut[i + 1]?.mulai ?? TOTAL_DETIK;
    const k = halus((d - sd.mulai) / (sd.lama ?? batas - sd.mulai));
    const c = (n: keyof Bidik) => sd.dari[n] + (sd.ke[n] - sd.dari[n]) * k;
    const z = c("z");
    const jarak = c("jarak");
    const dalam = z - Z_SAUNG;
    const getar =
      antara(W.plok + 0.35, W.plok + 0.6) ||
      antara(W.bruk, W.bruk + 0.4) ||
      antara(W.tancap, W.tancap + 0.2) ||
      antara(W.tabrak, W.tabrak + 0.3)
        ? 0.035
        : 0;
    kamera.position.set(
      (c("x") * (jarak + dalam)) / dalam + Math.sin(d * 77) * getar,
      c("tinggi") + Math.sin(d * 91) * getar,
      z + jarak,
    );
    kamera.lookAt(c("x"), c("y"), z);
  };
  return { scene, tata, kabut };
};
