import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import type { Suasana } from "./alat";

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
        vec3 c=texture2D(tDiffuse,vUv.xy/vUv.w+r).rgb;
        float f=pow(1.0-max(0.0,normalize(cameraPosition-vW).y),2.5);
        gl_FragColor=vec4(c,(0.22+0.6*f)*kuat);}`,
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
