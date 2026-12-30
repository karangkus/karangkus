import * as THREE from "three";
import { jepit } from "./alat";
import type { Kit } from "./kit";
import type { InfoPose, Tokoh } from "./tokoh";

type Spek = {
  skin: number;
  shirt: number;
  pants: number;
  hc?: number;
  hijab?: number;
};

/** Profil diputar jadi kain: `lipat` memberi gelombang yang makin besar ke arah bawah. */
const kain = (profil: [number, number][], lipat: number, gelombang: number) => {
  const kurva = new THREE.SplineCurve(
    profil.map(([r, y]) => new THREE.Vector2(r, y)),
  );
  const g = new THREE.LatheGeometry(kurva.getPoints(36), 64);
  const p = g.attributes.position;
  const ys = profil.map(([, y]) => y);
  const atas = Math.max(...ys);
  const bawah = Math.min(...ys);
  for (let i = 0; i < p.count; i++) {
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const k = Math.pow(jepit((atas - p.getY(i)) / (atas - bawah)), 1.6);
    const w =
      1 + lipat * k * (Math.sin(a * gelombang) + 0.5 * Math.sin(a * 3 + 1.3));
    p.setX(i, p.getX(i) * w);
    p.setZ(i, p.getZ(i) * w);
  }
  g.computeVertexNormals();
  return g;
};
const kapsul = (atas: number, bawah: number, panjang: number) => {
  // Tabung berujung bulat yang menggantung dari titik (0,0,0).
  const t: THREE.Vector2[] = [];
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2);
    t.push(
      new THREE.Vector2(
        Math.max(0.0005, Math.cos(a) * bawah),
        -panjang + Math.sin(a) * bawah,
      ),
    );
  }
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * (Math.PI / 2);
    t.push(
      new THREE.Vector2(
        Math.max(0.0005, Math.cos(a) * atas),
        Math.sin(a) * atas,
      ),
    );
  }
  return new THREE.LatheGeometry(t, 24);
};

const GEO = {
  badan: kain(
    [
      [0.19, -0.225],
      [0.25, -0.245],
      [0.262, -0.215],
      [0.244, -0.1],
      [0.232, 0.03],
      [0.218, 0.13],
      [0.17, 0.215],
      [0.095, 0.258],
      [0.07, 0.262],
    ],
    0.03,
    7,
  ),
  kerudung: kain(
    [
      [0.17, 0.2],
      [0.235, 0.1],
      [0.29, -0.03],
      [0.325, -0.15],
      [0.335, -0.2],
    ],
    0.055,
    9,
  ),
  lengan: kapsul(0.074, 0.07, 0.15),
  manset: new THREE.TorusGeometry(0.066, 0.012, 10, 24).rotateX(Math.PI / 2),
  hasta: kapsul(0.05, 0.041, 0.16),
  hastaKain: kapsul(0.064, 0.058, 0.13),
  telapak: new THREE.SphereGeometry(0.054, 20, 14).scale(0.62, 1, 0.95),
  jari: new THREE.CapsuleGeometry(0.0165, 0.036, 6, 10).translate(0, -0.026, 0),
  paha: kapsul(0.09, 0.088, 0.17),
  betis: kapsul(0.055, 0.045, 0.15),
  betisKain: kapsul(0.08, 0.076, 0.14),
  gulungan: new THREE.TorusGeometry(0.078, 0.018, 10, 24).rotateX(Math.PI / 2),
  telapakKaki: new THREE.SphereGeometry(0.075, 20, 14).scale(0.88, 0.62, 1.45),
  kepala: (() => {
    const g = new THREE.SphereGeometry(0.34, 48, 36);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) / 0.34;
      // Pipi sedikit penuh, dagu sedikit mengecil.
      const w =
        1 +
        0.045 * Math.exp(-Math.pow((y + 0.32) / 0.3, 2)) -
        0.07 * jepit((-y - 0.6) / 0.4);
      p.setX(i, p.getX(i) * w);
    }
    g.computeVertexNormals();
    return g;
  })(),
  rambut: (() => {
    const g = new THREE.SphereGeometry(
      0.365,
      72,
      28,
      0,
      Math.PI * 2,
      0,
      Math.PI * 0.5,
    );
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      // Alur helai rambut dari ubun-ubun ke tepi.
      const a = Math.atan2(p.getZ(i), p.getX(i));
      const y = p.getY(i) / 0.365;
      const k =
        1 +
        (1 - y) * (0.011 * Math.sin(a * 23) + 0.012 * Math.sin(a * 9 + y * 4));
      p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k);
    }
    g.computeVertexNormals();
    return g;
  })(),
  alis: new THREE.CapsuleGeometry(0.0125, 0.075, 6, 12).rotateZ(Math.PI / 2),
  putihMata: new THREE.SphereGeometry(0.084, 28, 20),
  kelopak: new THREE.SphereGeometry(
    0.09,
    28,
    14,
    0,
    Math.PI * 2,
    0,
    Math.PI / 2,
  ),
  hidung: new THREE.SphereGeometry(0.034, 20, 14).scale(1.15, 0.85, 0.8),
};

/**
 * Menghaluskan tokoh game tanpa mengubah warna, topi, dan proporsinya: siku, lutut,
 * jari, bahu dan baju membulat, kelopak mata. Panggil sebelum `poles`.
 */
export const perhalus = (kit: Kit, t: Tokoh, s: object, nyeker: boolean) => {
  const spek = s as Spek;
  const kulit = kit.M(spek.skin);
  const garis = (m: THREE.Mesh) => {
    const g = new THREE.Mesh(m.geometry, m.material);
    g.userData.garis = true;
    m.add(g);
  };
  const ganti = (m: THREE.Mesh, geo: THREE.BufferGeometry) => {
    m.geometry = geo;
    m.children.forEach((o) => {
      if (o instanceof THREE.Mesh && o.userData.garis) o.geometry = geo;
    });
  };
  const buat = (
    geo: THREE.BufferGeometry,
    m: THREE.Material | THREE.Material[],
    induk: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    tepi = false,
  ) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    induk.add(o);
    if (tepi) garis(o);
    return o;
  };
  const jenis = (o: THREE.Object3D, n: string) =>
    o instanceof THREE.Mesh && !o.userData.garis && o.geometry.type === n;

  // ---- badan dan kerudung ----
  t.g.children.forEach((o) => {
    if (jenis(o, "CylinderGeometry") && Math.abs(o.position.y - 0.6) < 0.005)
      ganti(o as THREE.Mesh, GEO.badan);
    if (jenis(o, "ConeGeometry") && spek.hijab !== undefined)
      ganti(o as THREE.Mesh, GEO.kerudung);
  });

  // ---- lengan: lengan baju, siku, hasta, dan jari ----
  const panjang = spek.hijab !== undefined;
  const siku = [t.lenganKi, t.lenganKa].map((l, i) => {
    const sisi = i ? 1 : -1;
    l.children
      .filter((o) => jenis(o, "SphereGeometry"))
      .forEach((o) => l.remove(o));
    const baju = l.material;
    ganti(l, GEO.lengan);
    const g = new THREE.Group();
    g.position.y = -0.165;
    l.add(g);
    if (!panjang) buat(GEO.manset, baju, l, 0, -0.165, 0);
    buat(
      panjang ? GEO.hastaKain : GEO.hasta,
      panjang ? baju : kulit,
      g,
      0,
      0,
      0,
      true,
    );
    const tangan = new THREE.Group();
    tangan.position.y = -0.2;
    g.add(tangan);
    buat(GEO.telapak, kulit, tangan, 0, 0, 0);
    [-0.036, -0.012, 0.012, 0.036].forEach((z, n) => {
      const j = buat(
        GEO.jari,
        kulit,
        tangan,
        0,
        -0.036 + Math.abs(z) * 0.25,
        z,
      );
      j.rotation.set(-z * 5, 0, -sisi * (0.28 + n * 0.05));
    });
    const jempol = buat(GEO.jari, kulit, tangan, 0, 0.004, 0.04);
    jempol.rotation.set(-0.95, 0, -sisi * 0.35);
    jempol.scale.setScalar(1.12);
    return { g, tangan, sisi };
  });

  // ---- kaki: paha, lutut, betis, telapak ----
  const lutut = t.kaki.map((k) => {
    const celana = k.material;
    const sepatu = k.children.find((o) =>
      jenis(o, "BoxGeometry"),
    ) as THREE.Mesh;
    const bahanSepatu = sepatu.material;
    k.remove(sepatu);
    ganti(k, GEO.paha);
    const g = new THREE.Group();
    g.position.y = -0.17;
    k.add(g);
    buat(
      nyeker ? GEO.betis : GEO.betisKain,
      nyeker ? kulit : celana,
      g,
      0,
      0,
      0,
      true,
    );
    if (nyeker) buat(GEO.gulungan, celana, g, 0, -0.035, 0);
    buat(
      GEO.telapakKaki,
      nyeker ? kulit : bahanSepatu,
      g,
      0,
      -0.162,
      0.035,
      true,
    );
    return g;
  });

  // ---- kepala ----
  const kepala = t.kepala;
  kepala.children.forEach((o) => {
    if (!jenis(o, "SphereGeometry")) return;
    const m = o as THREE.Mesh<THREE.SphereGeometry>;
    const p = m.geometry.parameters;
    if (p.radius === 0.34) ganti(m, GEO.kepala);
    if (p.radius === 0.365) ganti(m, GEO.rambut);
  });
  t.alis.forEach((o) => ((o as THREE.Mesh).geometry = GEO.alis));
  t.alis.forEach((o) => (o.position.z = 0.333));
  buat(GEO.hidung, kulit, kepala, 0, -0.05, 0.325);
  const bolaMata = kit.M(0xf8f4ec);
  const mata = t.mata
    .filter((o) => o.position.z < 0.3)
    .map((o) => {
      const g = new THREE.Group();
      g.position.copy(o.position);
      g.position.z -= 0.03;
      kepala.add(g);
      const b = buat(GEO.putihMata, bolaMata, g, 0, 0, 0);
      b.castShadow = false;
      b.userData.bersih = true;
      const k = buat(GEO.kelopak, kulit, g, 0, 0, 0);
      k.castShadow = false;
      return { g, k };
    });

  t.susulan = (d: number, i: InfoPose) => {
    // Siku ikut menekuk sesuai arah lengan; saat bicara ada gerak kecil menyusul.
    siku.forEach((s, n) => {
      const [depan, samping] = n ? i.kanan : i.kiri;
      const ke = jepit(depan / 0.9) * (depan > 2.2 ? 0.45 : 1);
      const gerak = i.bicara * 0.16 * Math.sin(d * 13 - 0.9 + n);
      const buka = jepit((samping - 0.5) / 0.8);
      s.g.rotation.x = -(0.2 + 0.5 * ke) * (1 - 0.7 * buka) - gerak;
      s.g.rotation.z = s.sisi * 0.6 * buka;
      s.tangan.rotation.x = 0.12 * Math.sin(d * 2.3 + n * 2) - gerak * 0.8;
      s.tangan.rotation.z = -s.sisi * 0.12;
    });
    lutut.forEach((g, n) => {
      g.rotation.x = 0.04 + Math.max(0, t.kaki[n].rotation.x) * 1.3;
    });
    mata.forEach(({ g, k }) => {
      g.scale.set(1, 1.14, 0.45).multiplyScalar(0.6 + 0.4 * i.mata);
      // Kelopak: terbuka santai, membuka penuh saat melotot, menutup saat berkedip.
      const terbuka = -0.92 - (i.mata - 1) * 1.6;
      k.rotation.x = 1.15 + (terbuka - 1.15) * i.buka;
    });
    t.alis.forEach((o) => (o.position.y += -0.004 + (i.mata - 1) * 0.06));
  };
  return t;
};
