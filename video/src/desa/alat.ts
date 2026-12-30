import * as THREE from "three";

export const jepit = (v: number) => Math.min(1, Math.max(0, v));
export const halus = (v: number) => {
  const k = jepit(v);
  return k * k * (3 - 2 * k);
};
/** Muncul memantul: 0 -> 1 */
export const muncul = (d: number, t: number, lama = 0.35) => {
  const k = jepit((d - t) / lama);
  return k <= 0 ? 0 : 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);
};

/** Bingkai: titik yang dilihat (x, y pada garis tokoh) dan jaraknya dari kamera. */
export type Bingkai = { x: number; y: number; jarak: number; tinggi?: number };
export type Sudut = {
  mulai: number;
  dari: Bingkai;
  ke: Bingkai;
  lama?: number;
};

/** Suasana tiap babak: pagi, siang, senja. */
export const SUASANA = [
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

export type Suasana = (typeof SUASANA)[number];

export const kanvas = (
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

/** Kubah langit, matahari senja, dan awan yang bergerak. */
export const buatLangit = (scene: THREE.Group, lembut = false) => {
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
  matahari.children[1].position.z = -6;
  matahari.position.set(-7, 13, -60);
  scene.add(matahari);
  // Awan lembut: tumpukan gumpalan tembus pandang, sisi bawahnya lebih teduh.
  const gumpal = [0xffffff, 0xd3dfea].map(
    (color) =>
      new THREE.SpriteMaterial({
        map: cahayaTex,
        color,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
        fog: false,
      }),
  );
  const awanLembut = (a: THREE.Group, i: number) => {
    for (let n = 0; n < 34; n++) {
      const u = ((n * 0.618 + i * 0.37) % 1) * 2 - 1;
      const v = (n * 0.7548 + i * 0.21) % 1;
      const puncak = (1 - u * u) * (0.9 + 0.35 * Math.sin(u * 5 + i));
      const m = new THREE.Sprite(gumpal[v < 0.28 ? 1 : 0]);
      m.position.set(u * 2.1, v * puncak - 0.35, (v - 0.5) * 0.4);
      m.scale.setScalar(1.1 + 0.9 * (1 - Math.abs(u)));
      a.add(m);
    }
  };
  const awan = [
    [-6, 13.5, -34, 1.5],
    [6.5, 16, -36, 1.9],
    [10, 11, -32, 1.1],
    [-12, 17, -38, 1.7],
  ].map(([x, y, z, s], i) => {
    const a = new THREE.Group();
    if (lembut) awanLembut(a, i);
    else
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

  const tataLangit = (d: number, w: Suasana, senja: boolean) => {
    uLangit.atas.value.setHex(w.atas);
    uLangit.bawah.value.setHex(w.bawah);
    matahari.visible = senja;
    putih.color.setHex(senja ? 0xffd9c0 : 0xffffff);
    gumpal[0].color.setHex(senja ? 0xffd2b4 : 0xffffff);
    gumpal[1].color.setHex(senja ? 0xc58fa0 : 0xd3dfea);
    awan.forEach(
      (a, i) => (a.position.x = a.userData.x + d * (0.05 + i * 0.015)),
    );
  };
  return { putih, pendar, tataLangit };
};

/** Cahaya langit dan matahari berbayangan. */
export const buatCahaya = (scene: THREE.Group) => {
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

  return (w: Suasana) => {
    isi.color.setHex(w.langit);
    isi.groundColor.setHex(w.tanah);
    isi.intensity = w.isi * Math.PI;
    surya.color.setHex(w.surya);
    surya.intensity = w.kuat * Math.PI;
    surya.position.set(w.arah[0], w.arah[1], w.arah[2]);
  };
};
