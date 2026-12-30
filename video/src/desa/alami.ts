import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { halus, kanvas, type Suasana } from "./alat";

/** Siang dan senja: matahari lebih dominan, bayangan kebiruan, warna lebih tenang. */
export const CAHAYA_ALAMI: Suasana[] = [
  {
    atas: 0x4a9ddd,
    bawah: 0xdcebf0,
    surya: 0xfff0d2,
    kuat: 0.94,
    langit: 0xdce9f5,
    tanah: 0x7d7a5c,
    isi: 0.7,
    lampu: 0.15,
    arah: [6, 9, 7],
  },
  {
    atas: 0x6a6596,
    bawah: 0xf5bd86,
    surya: 0xffb877,
    kuat: 0.92,
    langit: 0xd9c4d0,
    tanah: 0x7a5f58,
    isi: 0.66,
    lampu: 1,
    arah: [8, 5.5, 6],
  },
];

const garisTipis = new THREE.MeshBasicMaterial({
  color: 0x4a3022,
  side: THREE.BackSide,
});
garisTipis.onBeforeCompile = (s) => {
  s.vertexShader = s.vertexShader.replace(
    "#include <begin_vertex>",
    "vec3 transformed = position + normalize(normal) * 0.004;",
  );
};
garisTipis.customProgramCacheKey = () => "garis-tipis";

const halusCache = new Map<THREE.Material, THREE.Material>();
const haluskan = (m: THREE.Material) => {
  if (!(m instanceof THREE.MeshLambertMaterial)) return m;
  const ada = halusCache.get(m);
  if (ada) return ada;
  const b = new THREE.MeshStandardMaterial({
    color: m.color,
    map: m.map,
    side: m.side,
    vertexColors: m.vertexColors,
    transparent: m.transparent,
    opacity: m.opacity,
    roughness: 0.62,
  });
  // Tepi lembut: cahaya langit menyapu pinggir bentuk, pengganti garis hitam.
  b.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `float tepi = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 3.0);
      outgoingLight += tepi * 0.22 * (0.35 + diffuseColor.rgb);
      #include <opaque_fragment>`,
    );
  };
  b.customProgramCacheKey = () => "halus";
  halusCache.set(m, b);
  return b;
};

/** Mengganti bahan datar dan garis tebal tokoh dengan bahan yang menangkap cahaya. */
export const poles = (g: THREE.Object3D) =>
  g.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    if (o.userData.garis) o.material = garisTipis;
    else
      o.material = Array.isArray(o.material)
        ? o.material.map(haluskan)
        : haluskan(o.material);
  });

/** Lapisan pantulan di atas air: kuat di kejauhan, tipis di dekat kaki kamera. */
export const buatPantulan = (l: number, p: number) => {
  const mesh = new Reflector(new THREE.PlaneGeometry(l, p), {
    textureWidth: 540,
    textureHeight: 960,
    clipBias: 0.002,
    shader: {
      name: "PantulanAir",
      uniforms: {
        color: { value: null },
        tDiffuse: { value: null },
        textureMatrix: { value: null },
        waktu: { value: 0 },
        kuat: { value: 1 },
      },
      vertexShader: `uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;
        void main(){vUv=textureMatrix*vec4(position,1.0);vW=(modelMatrix*vec4(position,1.0)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
      fragmentShader: `uniform sampler2D tDiffuse;uniform float waktu;uniform float kuat;varying vec4 vUv;varying vec3 vW;
        void main(){vec2 r=vec2(sin(vW.z*9.0+vW.x*2.0+waktu*1.6)+sin(vW.z*17.0-vW.x*3.0-waktu*2.1),
        sin(vW.x*7.0+vW.z*5.0+waktu*1.3))*0.0035;
        vec2 u=vUv.xy/vUv.w+r;
        vec3 c=(texture2D(tDiffuse,u).rgb*2.0+texture2D(tDiffuse,u+vec2(0.004,0.002)).rgb+texture2D(tDiffuse,u-vec2(0.004,0.002)).rgb+texture2D(tDiffuse,u+vec2(0.0,0.005)).rgb+texture2D(tDiffuse,u-vec2(0.0,0.005)).rgb)/6.0;
        float f=pow(1.0-max(0.0,normalize(cameraPosition-vW).y),2.5);
        gl_FragColor=vec4(c,(0.13+0.62*f)*kuat);}`,
    },
  });
  mesh.rotation.x = -Math.PI / 2;
  const m = mesh.material as THREE.ShaderMaterial;
  m.transparent = true;
  m.depthWrite = false;
  const tata = (d: number, kuat: number) => {
    m.uniforms.waktu.value = d;
    m.uniforms.kuat.value = kuat;
    mesh.visible = kuat > 0.01;
  };
  return { mesh, tata };
};

const derau = (x: number, benih: number) =>
  Math.sin(x * 0.11 + benih) * 0.5 +
  Math.sin(x * 0.23 + benih * 2.7) * 0.28 +
  Math.sin(x * 0.57 + benih * 5.1) * 0.14 +
  Math.sin(x * 1.31 + benih * 1.9) * 0.08;

/** Punggung bukit berhutan: lereng bergelombang dengan tajuk pohon di atasnya. */
export const buatBukit = (
  z: number,
  tinggi: number,
  benih: number,
  warna: number,
  pohon: number,
) => {
  const g = new THREE.Group();
  const lebar = 130;
  const geo = new THREE.PlaneGeometry(lebar, 1, 150, 14);
  const p = geo.attributes.position;
  const c = new Float32Array(p.count * 3);
  const dasar = new THREE.Color(warna);
  const w = new THREE.Color();
  const puncak = (x: number) => tinggi * (0.72 + 0.42 * derau(x, benih));
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const v = p.getY(i) + 0.5;
    const lekuk = Math.sin(x * 0.9 + v * 5 + benih) * 0.5;
    p.setXYZ(i, x, v * puncak(x), (1 - v) * tinggi * 1.1 + lekuk * (1 - v));
    w.copy(dasar).multiplyScalar(0.82 + 0.26 * v + 0.05 * lekuk);
    c.set([w.r, w.g, w.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(c, 3));
  geo.computeVertexNormals();
  g.add(
    new THREE.Mesh(
      geo,
      new THREE.MeshLambertMaterial({
        vertexColors: true,
        side: THREE.DoubleSide,
      }),
    ),
  );
  const tajuk = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(1, 2),
    new THREE.MeshLambertMaterial({ color: 0xffffff }),
    pohon,
  );
  const o = new THREE.Object3D();
  for (let i = 0; i < pohon; i++) {
    const x = (((i * 0.61803) % 1) - 0.5) * lebar * 0.8;
    const v = 0.35 + 0.65 * Math.sqrt((i * 0.7548) % 1);
    const s = tinggi * (0.03 + 0.03 * ((i * 0.377) % 1));
    o.position.set(x, v * puncak(x), (1 - v) * tinggi * 1.1);
    o.scale.set(s * 1.15, s, s);
    o.updateMatrix();
    tajuk.setMatrixAt(i, o.matrix);
    tajuk.setColorAt(
      i,
      w.copy(dasar).multiplyScalar(0.72 + 0.4 * ((i * 0.571) % 1)),
    );
  }
  g.add(tajuk);
  g.position.z = z;
  return g;
};

/** Gunung berapi: lereng cekung dengan alur air dan kaki yang lebih hijau. */
export const buatGunung = (r: number, h: number, benih: number) => {
  const profil: THREE.Vector2[] = [];
  for (let i = 0; i <= 40; i++) {
    const v = i / 40;
    profil.push(new THREE.Vector2(r * Math.pow(1 - v, 1.7) + r * 0.045, v * h));
  }
  const g = new THREE.LatheGeometry(profil, 140);
  const p = g.attributes.position;
  const c = new Float32Array(p.count * 3);
  const kaki = new THREE.Color(0x6f9a78);
  const badan = new THREE.Color(0x6a88a4);
  const w = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const v = p.getY(i) / h;
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const alur =
      Math.abs(Math.sin(a * 11 + benih + v * 2)) * 0.6 +
      Math.abs(Math.sin(a * 23 + benih * 3)) * 0.4;
    const k = 1 - 0.07 * alur * Math.sin(Math.PI * Math.min(1, v * 1.1 + 0.1));
    p.setX(i, p.getX(i) * k);
    p.setZ(i, p.getZ(i) * k);
    w.copy(kaki)
      .lerp(badan, halus(v * 2.4))
      .multiplyScalar(0.98 - 0.1 * alur);
    c.set([w.r, w.g, w.b], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  g.computeVertexNormals();
  return new THREE.Mesh(
    g,
    new THREE.MeshLambertMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
    }),
  );
};

/** Tanah liat kering: retakan di batas sel acak, sambungannya tidak terlihat. */
export const teksturTanah = () => {
  const N = 512;
  const titik = Array.from({ length: 70 }, (_, i) => [
    ((i * 0.7548776 + 0.13 * Math.sin(i * 7)) % 1) * N,
    ((i * 0.5698403 + 0.11 * Math.sin(i * 5 + 1) + 1) % 1) * N,
    (i * 0.377) % 1,
  ]);
  const t = kanvas(N, N, (c) => {
    const im = c.createImageData(N, N);
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        let a = 1e9;
        let b = 1e9;
        let s = 0;
        const gx = x + 7 * Math.sin((y / N) * Math.PI * 12);
        const gy = y + 7 * Math.sin((x / N) * Math.PI * 10);
        for (const [px, py, ps] of titik) {
          let dx = Math.abs(gx - px) % N;
          let dy = Math.abs(gy - py) % N;
          if (dx > N / 2) dx = N - dx;
          if (dy > N / 2) dy = N - dy;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < a) {
            b = a;
            a = d;
            s = ps;
          } else if (d < b) b = d;
        }
        const retak = halus((b - a) / 5);
        const butir = ((x * 73 + y * 151 + ((x * y) % 97)) % 23) / 23;
        const k = (0.74 + 0.26 * retak) * (0.93 + 0.1 * s + 0.05 * butir);
        im.data.set([184 * k, 142 * k, 94 * k, 255], (y * N + x) * 4);
      }
    c.putImageData(im, 0, 0);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

/** Angin: ujung daun bergoyang, pangkal diam. Kembalikan pengatur waktunya. */
export const buatAngin = () => {
  const waktu = { value: 0 };
  const goyang = (m: THREE.Material, kuat: number, mulai: number) => {
    const lama = m.onBeforeCompile;
    const kunci = m.customProgramCacheKey();
    m.onBeforeCompile = (s, r) => {
      lama.call(m, s, r);
      s.uniforms.uAngin = waktu;
      s.vertexShader = s.vertexShader
        .replace(
          "#include <common>",
          "#include <common>\nuniform float uAngin;",
        )
        .replace(
          "#include <project_vertex>",
          `{
          vec3 q = transformed;
          #ifdef USE_INSTANCING
            q = (instanceMatrix * vec4(q, 1.0)).xyz;
          #endif
          float a = max(0.0, transformed.y - ${mulai.toFixed(2)}) * ${kuat.toFixed(3)};
          transformed.x += a * (sin(uAngin * 1.7 + q.x * 0.9 + q.z * 0.6) + 0.35 * sin(uAngin * 4.3 + q.x * 3.0 + q.y * 2.0));
          transformed.z += a * 0.5 * sin(uAngin * 2.1 + q.z * 1.1);
          }
          #include <project_vertex>`,
        );
    };
    m.customProgramCacheKey = () => `${kunci}-angin-${kuat}-${mulai}`;
  };
  return { waktu, goyang };
};
