import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

const buat = (lebar: number, tinggi: number) => {
  const target = new THREE.WebGLRenderTarget(lebar, tinggi, { samples: 4 });
  target.depthTexture = new THREE.DepthTexture(lebar, tinggi);
  const bahan = new THREE.ShaderMaterial({
    uniforms: {
      gambar: { value: target.texture },
      dalam: { value: target.depthTexture },
      dekat: { value: 0.1 },
      jauh: { value: 200 },
      fokus: { value: 6 },
      piksel: { value: new THREE.Vector2(1 / lebar, 1 / tinggi) },
      besar: { value: tinggi / 1920 },
    },
    depthTest: false,
    depthWrite: false,
    vertexShader:
      "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}",
    fragmentShader: `
      uniform sampler2D gambar;uniform sampler2D dalam;uniform float dekat,jauh,fokus,besar;
      uniform vec2 piksel;varying vec2 vUv;
      float buram(vec2 u){
        float z=texture2D(dalam,u).x;
        float v=dekat*jauh/(jauh-z*(jauh-dekat));
        return 9.0*smoothstep(fokus+3.0,fokus+26.0,v);
      }
      void main(){
        float r=buram(vUv);
        vec3 c=texture2D(gambar,vUv).rgb;float n=1.0;
        if(r>0.4){
          for(int i=1;i<28;i++){
            float k=sqrt(float(i)/28.0),a=float(i)*2.39996;
            vec2 u=vUv+vec2(cos(a),sin(a))*k*r*besar*piksel;
            // Titik yang tajam (tokoh) tidak boleh ikut melebar ke latar.
            float w=smoothstep(0.0,1.0,buram(u)/max(k*r,0.5));
            c+=texture2D(gambar,u).rgb*w;n+=w;
          }
        }
        c/=n;
        // Latar sedikit lebih kalem supaya warna tokoh paling menonjol.
        float abu=dot(c,vec3(0.299,0.587,0.114));
        c=mix(c,vec3(abu),0.16*r/9.0);
        gl_FragColor=vec4(c,1.0);
      }`,
  });
  const layar = new THREE.Scene();
  const bidang = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bahan);
  bidang.frustumCulled = false;
  layar.add(bidang);
  return { target, bahan, layar, mata: new THREE.Camera() };
};

/** Fokus kamera: tokoh tajam, latar jauh lembut. Mengambil alih penggambaran. */
export const Lensa: React.FC<{ lensa: { jarak: number } }> = ({ lensa }) => {
  const gl = useThree((s) => s.gl);
  const { width, height } = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const alat = useMemo(
    () => buat(Math.round(width * dpr), Math.round(height * dpr)),
    [width, height, dpr],
  );
  useEffect(
    () => () => {
      alat.target.depthTexture?.dispose();
      alat.target.dispose();
      alat.bahan.dispose();
    },
    [alat],
  );
  useFrame(({ scene, camera }) => {
    const k = camera as THREE.PerspectiveCamera;
    const u = alat.bahan.uniforms;
    u.fokus.value = lensa.jarak;
    u.dekat.value = k.near;
    u.jauh.value = k.far;
    gl.setRenderTarget(alat.target);
    gl.clear();
    gl.render(scene, camera);
    gl.setRenderTarget(null);
    gl.render(alat.layar, alat.mata);
  }, 1);
  return null;
};
