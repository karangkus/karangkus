import * as THREE from "three";
import type { Kit } from "./kit";

export type Pose = {
  /** lengan: [ke depan, ke samping] dalam radian; ke samping 0.22 = santai, 1.6 = mendatar */
  kiri?: [number, number];
  kanan?: [number, number];
  /** kepala: [angguk, tengok, miring] */
  kepala?: [number, number, number];
  /** arah hadap badan */
  hadap?: number;
  /** besar mata; 1 = biasa, 1.3 = melotot */
  mata?: number;
  /** tidur: kelopak menutup terus */
  pejam?: boolean;
};
/** Keadaan pose yang sudah dihitung, untuk gerak susulan (siku, lutut, kelopak). */
export type InfoPose = {
  kiri: number[];
  kanan: number[];
  mata: number;
  /** 1 = mata terbuka, 0 = menutup */
  buka: number;
  bicara: number;
};
type Kunci = [detik: number, pose: Pose];

const DIAM: Required<Pose> = {
  kiri: [0, 0.22],
  kanan: [0, 0.22],
  kepala: [0, 0, 0],
  hadap: 0,
  mata: 1,
  pejam: false,
};
const LAMA = 0.28;
const pegas = (k: number) => {
  const c = 1.5;
  return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2);
};

const garis = new THREE.MeshBasicMaterial({
  color: 0x1c120c,
  side: THREE.BackSide,
});
garis.onBeforeCompile = (s) => {
  s.vertexShader = s.vertexShader.replace(
    "#include <begin_vertex>",
    "vec3 transformed = position + normalize(normal) * 0.013;",
  );
};

export const buatTokoh = (kit: Kit, spek: object, benih: number) => {
  const g = kit.CHB.build(spek);
  const kepala = g.userData.head as THREE.Group;
  const [lenganKi, lenganKa] = g.userData.arms as THREE.Mesh[];
  const kaki = g.userData.legs as THREE.Mesh[];

  // Bagian muka dikenali dari letaknya di pembuat tokoh game.
  const dekat = (o: THREE.Object3D, y: number, z: number) =>
    Math.abs(o.position.y - y) < 0.005 && Math.abs(o.position.z - z) < 0.005;
  const mata = kepala.children.filter(
    (o) => dekat(o, 0, 0.285) || dekat(o, 0.03, 0.315),
  );
  const skalaMata = mata.map((o) => o.scale.clone());
  const alis = kepala.children.filter((o) => dekat(o, 0.1, 0.3));
  const senyum = kepala.children.find((o) => dekat(o, -0.12, 0.31))!;

  const mulut = new THREE.Group();
  mulut.position.set(0, -0.135, 0.3);
  const dalam = new THREE.Mesh(
    new THREE.SphereGeometry(0.062, 18, 12),
    kit.M(0x5a1a18),
  );
  dalam.scale.set(1.15, 1, 0.45);
  const lidah = new THREE.Mesh(
    new THREE.SphereGeometry(0.036, 14, 10),
    kit.M(0xe8736a),
  );
  lidah.position.set(0, -0.026, 0.014);
  lidah.scale.set(1.1, 0.65, 0.5);
  mulut.add(dalam, lidah);
  kepala.add(mulut);

  // Kerudung: telinga disembunyikan dan kepala sedikit dikecilkan agar tidak menembus kain.
  if ("hijab" in spek) {
    kepala.children.forEach((o) => {
      if (Math.abs(Math.abs(o.position.x) - 0.33) < 0.005) o.visible = false;
    });
    kepala.children[0].scale.multiply(new THREE.Vector3(0.95, 0.95, 1));
    // Lapisan dalam kerudung: menutup semua kulit di luar lingkar muka.
    const dalaman = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 32, 20, 0, Math.PI * 2, Math.PI * 0.3),
      kit.M((spek as { hijab: number }).hijab),
    );
    dalaman.rotation.x = Math.PI / 2;
    kepala.add(dalaman);
  }

  // Garis tepi kartun (kulit terbalik) untuk bagian yang besar saja.
  const besar: THREE.Mesh[] = [];
  g.traverse((o) => {
    if (!(o instanceof THREE.Mesh) || o.parent === mulut) return;
    const kecil =
      mata.includes(o) ||
      alis.includes(o) ||
      o === senyum ||
      o.geometry.type === "CircleGeometry" ||
      o.geometry.type === "TorusGeometry";
    if (!kecil) besar.push(o);
  });
  besar.forEach((o) => {
    const t = new THREE.Mesh(o.geometry, garis);
    t.userData.garis = true;
    o.add(t);
  });

  const nyeker = (ya: boolean) =>
    kaki.forEach((k) => {
      const sepatu = k.children.find(
        (o) => o instanceof THREE.Mesh && o.geometry.type === "BoxGeometry",
      ) as THREE.Mesh | undefined;
      if (sepatu)
        sepatu.material = kit.M(
          ya ? (spek as { skin: number }).skin : 0x3f7fc4,
        );
    });
  nyeker(false);

  const pose = (
    d: number,
    kunci: Kunci[],
    bicara: number,
    cemberut = false,
  ) => {
    const isi = { ...DIAM };
    const hasil = {
      kiri: [...DIAM.kiri],
      kanan: [...DIAM.kanan],
      kepala: [...DIAM.kepala],
      hadap: DIAM.hadap,
    };
    for (const [t, p] of kunci) {
      if (d < t) break;
      Object.assign(isi, DIAM, p);
      const k = pegas(Math.min(1, (d - t) / LAMA));
      const c = (a: number, b: number) => a + (b - a) * k;
      hasil.kiri = hasil.kiri.map((v, i) => c(v, isi.kiri[i]));
      hasil.kanan = hasil.kanan.map((v, i) => c(v, isi.kanan[i]));
      hasil.kepala = hasil.kepala.map((v, i) => c(v, isi.kepala[i]));
      hasil.hadap = c(hasil.hadap, isi.hadap);
    }
    const napas = Math.sin(d * 3.1 + benih);
    const goyang = bicara * Math.sin(d * 13 + benih);
    lenganKi.rotation.set(-hasil.kiri[0], 0, -hasil.kiri[1] - goyang * 0.09);
    lenganKa.rotation.set(-hasil.kanan[0], 0, hasil.kanan[1] + goyang * 0.09);
    kepala.rotation.set(
      hasil.kepala[0] + bicara * 0.07 + napas * 0.012,
      hasil.kepala[1],
      hasil.kepala[2] + goyang * 0.05,
    );
    kepala.position.y = 1.2 + napas * 0.006 + bicara * 0.018;
    g.rotation.y = hasil.hadap;
    g.scale.y = 1 + napas * 0.006;

    // Kedip tiap ±2,7 detik; mulut mengikuti kerasnya suara.
    const kd = (d + benih * 0.83) % 2.7;
    const buka = isi.pejam
      ? 0.02
      : kd < 0.14
        ? Math.max(0.1, Math.abs(kd - 0.07) / 0.07)
        : 1;
    mata.forEach((o, i) => {
      o.scale.copy(skalaMata[i]).multiplyScalar(isi.mata);
      o.scale.y *= buka;
    });
    alis.forEach((o) => (o.position.y = 0.1 + bicara * 0.02));
    const ngomong = bicara > 0.12;
    mulut.visible = ngomong;
    senyum.visible = !ngomong;
    // Cemberut: lengkung mulut dibalik dan alis turun ke tengah.
    senyum.rotation.z = cemberut ? 0 : Math.PI;
    senyum.position.y = cemberut ? -0.15 : -0.12;
    alis.forEach(
      (o) =>
        (o.rotation.z = Math.sign(o.position.x) * (cemberut ? 0.35 : -0.08)),
    );
    mulut.scale.set(1.05 - bicara * 0.2, 0.3 + bicara * 0.95, 1);
    t.susulan?.(d, {
      kiri: hasil.kiri,
      kanan: hasil.kanan,
      mata: isi.mata,
      buka,
      bicara,
    });
  };

  const t = {
    g,
    kepala,
    lenganKi,
    lenganKa,
    kaki,
    mata,
    alis,
    pose,
    nyeker,
    susulan: undefined as ((d: number, i: InfoPose) => void) | undefined,
  };
  return t;
};
export type Tokoh = ReturnType<typeof buatTokoh>;
