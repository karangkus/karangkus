import * as THREE from "three";
import { poles } from "./alami";
import { kanvas } from "./alat";
import type { Kit } from "./kit";
import { buatTokoh, type Pose, type Tokoh } from "./tokoh";
import { perhalus } from "./tokoh-alami";

export type Gerak = [number, Pose][];

/** Tokoh game yang sudah dihaluskan dan siap naik panggung. */
export const pemain = (kit: Kit, nama: string, benih: number, ubah = {}) => {
  const spek = { ...kit.CHIBI[nama], ...ubah };
  const t = buatTokoh(kit, spek, benih);
  t.g.scale.setScalar(1.1);
  kit.scene.add(t.g);
  perhalus(kit, t, spek, false);
  poles(t.g);
  return t;
};

/** Letak telapak tangan di panggung (tokoh sudah harus berpose). */
export const telapak = (
  t: Tokoh,
  kanan: boolean,
  hasil = new THREE.Vector3(),
) => {
  t.g.updateMatrixWorld(true);
  const lengan = kanan ? t.lenganKa : t.lenganKi;
  const hasta = lengan.children.find((o) => o instanceof THREE.Group)!;
  return hasta.children
    .find((o) => o instanceof THREE.Group)!
    .getWorldPosition(hasil);
};

/** Menekuk paha dan lutut seperti duduk. Panggil setelah `pose`. */
export const duduk = (t: Tokoh, k = 1) =>
  t.kaki.forEach((kaki) => {
    kaki.rotation.x = -1.45 * k;
    const lutut = kaki.children.find((o) => o instanceof THREE.Group);
    if (lutut) lutut.rotation.x = 1.4 * k;
  });

/** Goyang dangdut: pinggul, badan, dan tangan bergantian. Panggil setelah `pose`. */
export const joget = (t: Tokoh, d: number, geser = 0, kuat = 1) => {
  const f = d * Math.PI * 2 * 1.15 + geser;
  const s = Math.sin(f);
  t.g.position.x += s * 0.055 * kuat;
  t.g.position.y += Math.abs(Math.cos(f)) * 0.05 * kuat;
  t.g.rotation.z = -s * 0.1 * kuat;
  t.g.rotation.y += Math.sin(f / 2) * 0.28 * kuat;
  t.kepala.rotation.z += s * 0.16 * kuat;
  t.lenganKi.rotation.set(-1.25 - s * 0.55 * kuat, 0, -0.25);
  t.lenganKa.rotation.set(-1.25 + s * 0.55 * kuat, 0, 0.25);
  t.kaki.forEach((k, i) => {
    k.rotation.x = -Math.max(0, i ? s : -s) * 0.55 * kuat;
  });
};

/** Peluit merah yang digigit. */
export const buatPeluit = (kit: Kit, t: Tokoh) => {
  const g = new THREE.Group();
  const badan = kit.mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.07, 20).rotateZ(Math.PI / 2),
    kit.M(0xf2c230),
    0,
    -0.02,
    0.07,
    g,
  );
  badan.castShadow = false;
  kit.mesh(
    new THREE.BoxGeometry(0.04, 0.03, 0.09),
    kit.M(0x2b2320),
    0,
    0,
    0,
    g,
  );
  g.position.set(0, -0.135, 0.37);
  t.kepala.add(g);
  return g;
};

/** Butir yang melompat dari kepala: keringat atau tanda panik. */
export const buatKeringat = (kit: Kit, n = 6) => {
  const m = Array.from({ length: n }, (_, i) => {
    const o = kit.mesh(
      new THREE.SphereGeometry(0.03, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xbfeaff }),
      0,
      0,
      0,
    );
    o.scale.y = 1.5;
    o.castShadow = false;
    o.userData.i = i;
    return o;
  });
  return (d: number, ya: boolean, x: number, y: number, z: number) =>
    m.forEach((o) => {
      const { i } = o.userData;
      const f = (d * 1.1 + i * 0.17) % 1;
      o.visible = ya;
      o.position.set(
        x + (i % 2 ? 1 : -1) * (0.42 + f * 0.12),
        y + f * 0.25 - f * f * 0.8,
        z + 0.25,
      );
    });
};

/** Bulan dan bintang untuk latar yang aslinya siang. */
export const buatBulan = (
  kit: Kit,
  pendar: (warna: number, ukuran: number) => THREE.Sprite,
) => {
  const malam = new THREE.Group();
  const bulan = new THREE.Mesh(
    new THREE.CircleGeometry(2.6, 48),
    new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false }),
  );
  bulan.position.set(5.5, 20, -60);
  const sinar = pendar(0x9db8ff, 20);
  sinar.position.set(5.5, 20, -62);
  malam.add(bulan, sinar);
  const m = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
  for (let i = 0; i < 90; i++) {
    const b = new THREE.Mesh(
      new THREE.CircleGeometry(0.07 + ((i * 7) % 5) * 0.03, 8),
      m,
    );
    b.position.set(
      -26 + ((i * 0.618) % 1) * 52,
      13 + ((i * 0.7548) % 1) * 22,
      -64,
    );
    malam.add(b);
  }
  kit.scene.add(malam);
  return malam;
};

/** Gumpalan asap atau kabut yang melayang; atur sendiri letak dan pekatnya. */
export const buatAsap = (kit: Kit, n: number, warna = 0xffffff) => {
  const map = kanvas(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,.9)");
    g.addColorStop(0.5, "rgba(255,255,255,.4)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  return Array.from({ length: n }, () => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map,
        color: warna,
        transparent: true,
        depthWrite: false,
      }),
    );
    kit.scene.add(s);
    return s;
  });
};
