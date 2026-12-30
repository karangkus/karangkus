import type * as THREE from "three";
type Pohon = { obj: (skala: number, varian: number) => THREE.Group };
export type Kit = {
  scene: THREE.Group;
  M: (c: number) => THREE.MeshLambertMaterial;
  MT: (c: number, jenis: string) => THREE.MeshLambertMaterial;
  mesh: (
    g: THREE.BufferGeometry,
    m: THREE.Material | THREE.Material[],
    x: number,
    y: number,
    z: number,
    induk?: THREE.Object3D,
  ) => THREE.Mesh;
  grassTex: THREE.Texture;
  RINDANG: Pohon;
  MANGGA: Pohon;
  KELAPA: Pohon;
  blendGeo: (nama: string) => THREE.BufferGeometry;
  blendMesh: (nama: string, warna: number | null) => THREE.Mesh;
  woodSign: (
    induk: THREE.Object3D,
    teks: string,
    x: number,
    y: number,
    z: number,
    lebar: number,
    tinggi: number,
  ) => THREE.Group;
  makeMoto: (c: number) => THREE.Group;
  makeCar: (c: number) => THREE.Group;
  CHB: { build: (spek: object) => THREE.Group };
  CHIBI: Record<string, object>;
};
export const muatTekstur: () => Promise<unknown>;
export const buatKit: () => Kit;
