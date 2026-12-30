// Mengambil pembuat tokoh, model, dan pohon langsung dari ../index.html (game),
// supaya video selalu memakai aset yang sama. Hasil: src/desa/kit.js + src/desa/aset.json
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
const akar = path.resolve(import.meta.dirname, "..");
const L = fs.readFileSync(path.join(akar, "../index.html"), "utf8").split("\n");
const cari = (awalan, dari = 0) => {
  const i = L.findIndex((b, n) => n >= dari && b.startsWith(awalan));
  if (i < 0) throw new Error("Tidak ketemu di index.html: " + awalan);
  return i;
};
// dari baris berawalan `a` sampai baris berawalan `b` (b ikut hanya kalau `ikut`)
const potong = (a, b, ikut = false) => {
  const i = cari(a);
  return L.slice(i, cari(b, i + 1) + (ikut ? 1 : 0)).join("\n");
};
const satu = (a) => L[cari(a)];

const MODEL = [
  "rumah",
  "rumah_dinding",
  "rumah_atap",
  "pondok_warung",
  "saung_kolam",
  "lele",
  "saung",
  "padi_daun",
  "padi_bunting",
  "padi_panen",
  "pematang",
  "rumput",
];
const POHON = ["rindang", "mangga", "kelapa"];
const i0 = cari("  function blendGeo(");
const i1 = cari("    const b=x=>Uint8Array", i0);
const D = vm.runInNewContext(
  "(" +
    L.slice(i0 + 1, i1)
      .join("\n")
      .trim()
      .replace(/^const D=/, "")
      .replace(/\[n\];$/, "") +
    ")",
);
const TX = vm.runInNewContext(
  "(" +
    satu("  const TREE_TX=")
      .trim()
      .replace(/^const TREE_TX=/, "")
      .replace(/;$/, "") +
    ")",
);
const pilih = (o, k) => Object.fromEntries(k.map((n) => [n, o[n]]));
fs.writeFileSync(
  path.join(akar, "src/desa/aset.json"),
  JSON.stringify({ model: pilih(D, MODEL), pohon: pilih(TX, POHON) }),
);

const pohon = potong("  const TKS=[]", "  const RINDANG=TreeKit")
  .replace(
    "new THREE.TextureLoader().load('data:image/webp;base64,'+TREE_TX[key])",
    "TEKSTUR[key]",
  )
  .split("\n")
  .filter((b) => !b.startsWith("  const TREE_TX="))
  .join("\n");

const kit = `// DIBUAT OTOMATIS oleh skrip/ambil-aset.mjs dari ../index.html. Jangan disunting langsung.
import * as THREE from "three";
import ASET from "./aset.json";
THREE.ColorManagement.enabled = false; // game memakai three r128 tanpa manajemen warna
// Acak berbenih: tiap tab render harus membangun desa yang persis sama.
let benih = 20817;
const rnd = () => (benih = (benih * 16807) % 2147483647) / 2147483647;
const Math = Object.create(globalThis.Math, { random: { value: rnd } });
const TEKSTUR = {};
export const muatTekstur = () =>
  Promise.all(
    Object.entries(ASET.pohon).map(async ([k, v]) => {
      TEKSTUR[k] = await new THREE.TextureLoader().loadAsync("data:image/webp;base64," + v);
    }),
  );
${potong("const CHIBI={", "const AV_CHIBI")}
${potong("const CHB=(function(){", "})();", true)}
export const buatKit = () => {
  benih = 20817;
  const scene = new THREE.Group();
${satu("  const MC={};")}
${potong("  function mesh(geo,mat", "  const V3=")}
${potong("  const DTX={}", "  function coneUV(")}
${potong("  const grassTex=", "  // DIORAMA")}
${pohon}
${satu("  const RINDANG=")}
${satu("  const MANGGA=")}
  const KELAPA=TreeKit('kelapa',tkPalm);
  function blendGeo(n){const C=blendGeo.c||(blendGeo.c={});if(C[n])return C[n];const D=ASET.model[n];
${L.slice(i1, cari("  // mesh dari aset Blender", i1)).join("\n")}
${potong("  function blendMesh(", "  function tree(").split("\n").slice(0, 3).join("\n")}
${potong("  function signTex(", "  mesh(new THREE.BoxGeometry(5.0")}
${potong("  function woodSign(", "  // facilities")}
${potong("  const glassMat=", "  function makeBus(")}
  return { scene, M, MT, mesh, boxUV, grassTex, RINDANG, MANGGA, KELAPA, blendMesh, blendGeo, woodSign, signTex, signMats, signPosts, makeCar, makeMoto, CHB, CHIBI };
};
`;
fs.writeFileSync(path.join(akar, "src/desa/kit.js"), kit);
console.log(
  "kit.js",
  (kit.length / 1024).toFixed(0) + " KB, aset.json",
  (fs.statSync(path.join(akar, "src/desa/aset.json")).size / 1024).toFixed(0) +
    " KB",
);
