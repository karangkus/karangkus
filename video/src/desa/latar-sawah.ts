import * as THREE from "three";
import {
  buatAngin,
  buatBukit,
  buatGunung,
  buatPantulan,
  teksturTanah,
} from "./alami";
import { kanvas } from "./alat";
import type { Kit } from "./kit";

export type Rumpun = {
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
export const Z_SAUNG_SAWAH = -8.6;
export const LUMPUR = -0.1;
export const HIJAU = 0x55a832;
const Z_SAUNG = Z_SAUNG_SAWAH;

/** Sawah bertingkat dengan saung, pematang, gunung, dan orang-orangan kecil di kejauhan. */
export const buatLatarSawah = (kit: Kit) => {
  const { scene, M, mesh, blendMesh, blendGeo } = kit;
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
  const tanahTex = teksturTanah();
  tanahTex.repeat.set(15, 6.5);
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
  // Air dan pantulannya nyaris berimpit: tanpa urutan tetap, keduanya bertukar lapis dan berkedip.
  air.renderOrder = -2;
  pantulan.mesh.renderOrder = -1;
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
  const merapi = buatGunung(38, 33, 1.4);
  merapi.position.set(-11, -2, -100);
  const adik = buatGunung(30, 22, 4.1);
  adik.position.set(20, -2, -108);
  scene.add(
    merapi,
    adik,
    buatBukit(-70, 11, 2.2, 0x7fa886, 420),
    buatBukit(-48, 6.2, 5.3, 0x6f9f5c, 460),
    buatBukit(-32, 2.7, 8.1, 0x639a48, 420),
  );
  const angin = buatAngin();
  const daunGoyang = new Set<THREE.Material>();
  const tanam = (g: THREE.Group, x: number, z: number) => {
    const daun = (g.children[1] as THREE.Mesh).material as THREE.Material;
    if (!daunGoyang.has(daun)) {
      daunGoyang.add(daun);
      angin.goyang(daun, 0.03, 2);
    }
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
      M(0x7d7263),
      0,
      1.25,
      0,
      orang,
    );
    [-0.45, 0.45].forEach((x) =>
      mesh(
        new THREE.CylinderGeometry(0.1, 0.12, 0.5, 12).rotateZ(Math.PI / 2),
        M(0x8a7e6c),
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

  return {
    air,
    airM,
    airTex,
    lumpurTex,
    airJauh,
    pantulan,
    ladang,
    tataJauh,
    orang,
    angin,
  };
};

/** Pematang lebar berjalan tanah di depan sawah, tempat tokoh berdiri. */
export const buatPematangLebar = (
  kit: Kit,
  latar: Pick<ReturnType<typeof buatLatarSawah>, "air" | "pantulan">,
) => {
  const { scene, M, mesh } = kit;
  // Air sawah membentang sampai ke bawah pematang: harus lebih rendah dari rumputnya,
  // kalau sama tinggi keduanya berebut tampil dan berkedip tiap frame.
  latar.air.position.y = -0.04;
  latar.pantulan.mesh.position.y = -0.036;
  // ---- pematang lebar di depan tempat tokoh berdiri ----
  const rumput = kit.grassTex.clone();
  rumput.needsUpdate = true;
  rumput.repeat.set(12, 4);
  mesh(
    new THREE.PlaneGeometry(44, 14).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0xa3cc62, map: rumput }),
    0,
    0,
    8.6,
  );
  const jalan = kanvas(512, 512, (c) => {
    c.fillStyle = "#c69a63";
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 700; i++) {
      c.fillStyle = i % 3 ? "rgba(140,96,52,.25)" : "rgba(238,208,160,.35)";
      c.beginPath();
      c.ellipse(
        (i * 197.3) % 512,
        (i * 89.7 + (i % 13) * 31) % 512,
        2 + (i % 5) * 1.6,
        1 + (i % 4),
        i,
        0,
        7,
      );
      c.fill();
    }
  });
  jalan.wrapS = jalan.wrapT = THREE.RepeatWrapping;
  jalan.repeat.set(12, 1);
  mesh(
    new THREE.PlaneGeometry(44, 2.6).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ map: jalan }),
    0,
    0.006,
    3.55,
  );
  mesh(new THREE.BoxGeometry(44, 0.3, 0.5), M(0x8a6238), 0, -0.155, 1.66);
  // Rumpun rumput di tepi jalan
  for (let i = 0; i < 46; i++) {
    const g = kit.blendMesh("rumput", null);
    g.position.set(
      -9 + ((i * 0.618) % 1) * 18,
      0,
      i % 3 ? 1.95 + ((i * 7) % 4) * 0.06 : 5.05 + ((i * 5) % 6) * 0.3,
    );
    g.rotation.y = i * 2.4;
    g.scale.setScalar(0.8 + (i % 4) * 0.18);
    scene.add(g);
  }
};
