// DIBUAT OTOMATIS oleh skrip/ambil-aset.mjs dari ../index.html. Jangan disunting langsung.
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
const CHIBI={
  kamu0:{skin:0xd9a066,hair:'short',hc:0x2a1d14,hat:'caping',shirt:0x4f8a3a,pants:0x3a3326},
  kamu1:{skin:0xe0aa74,hair:'long',hc:0x2a1d14,hat:'caping',shirt:0xc0603a,pants:0x3a3326,fem:1},
  kamu2:{skin:0xc68b59,hair:'short',hc:0x1b1410,hat:'caping',shirt:0x2b6fa8,pants:0x2d3a4a,must:0x1b1410},
  kamu3:{skin:0xe0aa74,hijab:0x2f7a6a,shirt:0x3a8f80,pants:0x2d3a4a,fem:1},
  kamu4:{skin:0xb98055,hair:'short',hc:0x1b1410,shirt:0xd94b3d,pants:0x2d3a4a,beard:0x1b1410},
  kamu5:{skin:0xe6b382,hair:'short',acak:1,hc:0x3a2416,shirt:0xf2c230,pants:0x2b5f9a,pendek:1},
  aki:{skin:0xc89464,hair:'side',hc:0xe9e6df,hat:'peci',shirt:0x6b5a44,pants:0x3a2e22,must:0xf2f0ea,old:1,glasses:0x8a6a3a},
  kades:{skin:0xc68b59,hair:'short',hc:0x3a3a3a,hat:'peci',shirt:0x8a5a2a,batik:1,pants:0x2a2a2a,must:0x222222},
  siti:{skin:0xe0aa74,hijab:0x9a2f55,shirt:0xd46a8a,pants:0x5a2a3a,fem:1},
  ujang:{skin:0xa86f45,hair:'short',hc:0x1b1410,hat:'caping',shirt:0x4f7a2a,pants:0x3b3b2b,towel:1},
  dedi:{skin:0xb98055,hair:'short',hc:0x1b1410,hat:'cap',hatc:0x2f6f8f,shirt:0x6b7a4a,vest:0x4a5530,pants:0x2d3a4a,beard:0x1b1410},
  rara:{skin:0xe6b382,hair:'long',hc:0x2a1810,shirt:0x9a4fc0,pants:0x2d3a4a,glasses:0x222222,fem:1},
  bambang:{skin:0xd9a066,hair:'slick',hc:0x111111,suit:0x2a2f3a,tie:0xb0302a,pants:0x2a2f3a,must:0x111111},
  camat:{skin:0xc68b59,hair:'short',hc:0x111111,hat:'peci',shirt:0xb8a27a,uniform:1,pants:0x6a5a3a},
  lurah:{skin:0xd09a6a,hair:'short',hc:0xb4b4b8,hat:'peci',shirt:0xe6eaf0,uniform:1,pants:0x2a2a2a},
  ahan:{skin:0xf0c896,hair:'short',hc:0x111111,shirt:0xf2f2ee,pants:0x3a3a3a,glasses:0x333333},
  ozi:{skin:0xd9a066,hair:'short',hc:0x111111,hat:'cap',hatc:0xc0392b,shirt:0xc0392b,hood:1,pants:0x222222},
  dinas:{skin:0xe0aa74,hijab:0x1f6f5f,shirt:0xe9e4d6,uniform:1,pants:0x1f4f4a,glasses:0x333333,fem:1},
  ibu:{skin:0xd9a066,hijab:0xf2efe8,shirt:0x7a3f8a,pants:0x5a2f6a,glasses:0x7a5a3a,old:1,fem:1},
  asep:{skin:0xb98055,hair:'short',hc:0x1b1410,shirt:0xe8862a,pants:0x2b4f7a},
  nining:{skin:0xe0aa74,hijab:0x2f7a8a,shirt:0xf0e2c0,pants:0x3a4a5a,fem:1},
  dimas:{skin:0xe0aa74,hair:'slick',hc:0x1b1410,shirt:0x9fb8d8,pants:0x2a3040,glasses:0x222222},
  oman:{skin:0xb98055,hair:'side',hc:0xbdb8ae,hat:'haji',shirt:0xf2f0ea,pants:0x5a6a2a,beard:0xd8d4cc,old:1},
  kolektor:{skin:0xd9a066,hair:'short',hc:0x4a3a2a,hat:'bucket',hatc:0x8a7a5a,shirt:0x6a4a8a,vest:0x4a3a5a,pants:0x3a3a3a,glasses:0x222222},
  gelap:{skin:0xa86f45,hair:'short',hc:0x111111,shirt:0x2a2a2e,hood:1,pants:0x1a1a1a,shades:1},
  preman:{skin:0x9a6440,hair:'buzz',hc:0x111111,shirt:0x1a1a1a,tank:1,pants:0x2a3a5a,shades:1,angry:1,tattoo:1},
  chef:{skin:0xd9a066,hair:'short',hc:0x2a1d14,hat:'chef',shirt:0xf6f4ee,pants:0x2a2a2a,must:0x2a1d14,scarf:0xd94b3d}
};
const CHB=(function(){
  if(typeof THREE==='undefined')return null;
  const mats={},M=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:c}));
  const G={head:new THREE.SphereGeometry(0.34,22,16),eye:new THREE.SphereGeometry(0.06,12,10),hi:new THREE.SphereGeometry(0.02,6,5),ear:new THREE.SphereGeometry(0.07,8,6),
    torso:new THREE.CylinderGeometry(0.19,0.25,0.46,14),arm:new THREE.CylinderGeometry(0.06,0.065,0.36,8),hand:new THREE.SphereGeometry(0.07,8,6),leg:new THREE.CylinderGeometry(0.075,0.08,0.34,8),
    shoe:new THREE.BoxGeometry(0.13,0.08,0.2),cap:new THREE.SphereGeometry(0.365,22,14,0,Math.PI*2,0,Math.PI*0.5),neck:new THREE.CylinderGeometry(0.08,0.09,0.08,8),
    peci:new THREE.CylinderGeometry(0.27,0.29,0.17,20),brow:new THREE.BoxGeometry(0.1,0.022,0.02),mouth:new THREE.TorusGeometry(0.045,0.012,6,14,Math.PI),
    blush:new THREE.CircleGeometry(0.045,12),ring:new THREE.TorusGeometry(0.07,0.011,6,18)};
  G.pendek=new THREE.CylinderGeometry(0.095,0.112,0.17,12);G.leg.translate(0,-0.17,0);G.arm.translate(0,-0.16,0);
  const blushM=new THREE.MeshBasicMaterial({color:0xff8a8a,transparent:true,opacity:0.45,depthWrite:false});
  function add(g,geo,mat,x,y,z,sx,sy,sz){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(sx!=null)m.scale.set(sx,sy,sz);m.castShadow=true;g.add(m);return m;}
  function batikTex(base){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#'+base.toString(16).padStart(6,'0');x.fillRect(0,0,64,64);
    x.strokeStyle='#f2d9a0';x.lineWidth=2;for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.arc(8+i*16,8+j*16,5,0,Math.PI*2);x.stroke();x.fillStyle='#3a2010';x.fillRect(7+i*16,7+j*16,2,2);}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,1);return new THREE.MeshLambertMaterial({map:t});}
  let batikM=null;
  function build(sp,lite){sp=sp||{};const g=new THREE.Group(),skin=M(sp.skin||0xd9a066),hc=M(sp.hc||0x1b1410),HY=1.2;
    // kaki & sepatu
    const pm=M(sp.pants||0x2d3a4a),legM=sp.pendek?skin:pm,legL=add(g,G.leg,legM,-0.1,0.38,0),legR=add(g,G.leg,legM,0.1,0.38,0);
    if(sp.pendek)for(const l of [legL,legR])add(l,G.pendek,pm,0,-0.075,0);
    if(!lite){add(legL,G.shoe,M(0x2a2420),0,-0.33,0.03);add(legR,G.shoe,M(0x2a2420),0,-0.33,0.03);}
    // badan
    let shirtM=M(sp.suit||sp.shirt||0x2b7fbd);if(sp.batik&&!lite){batikM=batikM||batikTex(sp.shirt);shirtM=batikM;}
    add(g,G.torso,shirtM,0,0.6,0);
    if(!lite){if(sp.suit){add(g,new THREE.BoxGeometry(0.12,0.3,0.02),M(0xf4f4f0),0,0.66,0.21);add(g,new THREE.BoxGeometry(0.045,0.24,0.02),M(sp.tie||0xb0302a),0,0.64,0.225);}
      if(sp.vest){add(g,new THREE.CylinderGeometry(0.205,0.26,0.4,14,1,true,-2.2,4.4),M(sp.vest),0,0.6,0).material.side=THREE.DoubleSide;}
      if(sp.uniform){add(g,new THREE.BoxGeometry(0.08,0.06,0.02),M(0x6a5a3a),-0.1,0.72,0.2);add(g,new THREE.BoxGeometry(0.02,0.36,0.02),M(0xd8c79a),0,0.6,0.235);}
      if(sp.towel)add(g,new THREE.TorusGeometry(0.2,0.04,6,16,Math.PI),M(0xf2efe6),0,0.82,0).rotation.x=-Math.PI/2+0.2;
      if(sp.scarf)add(g,new THREE.TorusGeometry(0.13,0.04,6,16),M(sp.scarf),0,0.84,0.02).rotation.x=Math.PI/2;
      if(sp.tattoo){add(g,new THREE.BoxGeometry(0.02,0.08,0.06),M(0x2a3a5a),0.3,0.62,0.02);}}
    const armM=sp.tank?skin:shirtM===batikM?M(sp.shirt):shirtM,aL=add(g,G.arm,armM,-0.26,0.8,0),aR=add(g,G.arm,armM,0.26,0.8,0);aL.rotation.z=-0.22;aR.rotation.z=0.22;
    if(!lite){add(aL,G.hand,skin,0,-0.36,0);add(aR,G.hand,skin,0,-0.36,0);add(g,G.neck,skin,0,0.86,0);}
    if(sp.hood&&!lite)add(g,new THREE.TorusGeometry(0.2,0.07,8,18),M(sp.shirt),0,0.88,-0.04).rotation.x=Math.PI/2;
    // kepala
    const head=new THREE.Group();head.position.set(0,HY,0);g.add(head);add(head,G.head,skin,0,0,0,1,0.94,0.96);
    if(!lite){add(head,G.ear,skin,-0.33,-0.02,0);add(head,G.ear,skin,0.33,-0.02,0);}
    const eyeM=M(0x1a1410),hiM=new THREE.MeshBasicMaterial({color:0xffffff});
    if(sp.shades){add(head,new THREE.BoxGeometry(0.42,0.1,0.04),M(0x111111),0,0.02,0.31);}
    else{for(const sx of [-1,1]){add(head,G.eye,eyeM,sx*0.12,0.0,0.285,0.85,1.15,0.5);if(!lite)add(head,G.hi,hiM,sx*0.12+0.022,0.03,0.315);}}
    if(!lite){for(const sx of [-1,1]){const b=add(head,G.brow,M(sp.hc&&!sp.old?sp.hc:0x5a4a3a),sx*0.12,0.1,0.3);b.rotation.z=sp.angry?sx*0.45:-sx*0.08;}
      const mo=add(head,G.mouth,M(0x8a3a2a),0,-0.12,0.31);mo.rotation.z=sp.angry?0:Math.PI;if(sp.angry)mo.position.y=-0.15;
      if(!sp.angry)for(const sx of [-1,1]){const bl=new THREE.Mesh(G.blush,blushM);bl.position.set(sx*0.2,-0.07,0.29);bl.rotation.y=sx*0.35;head.add(bl);}
      if(sp.glasses){const gm=M(sp.glasses);for(const sx of [-1,1])add(head,G.ring,gm,sx*0.12,0.0,0.315);add(head,new THREE.BoxGeometry(0.08,0.012,0.012),gm,0,0.01,0.32);}
      if(sp.must){for(const sx of [-1,1]){const m=add(head,new THREE.SphereGeometry(0.05,10,8),M(sp.must),sx*0.045,-0.075,0.31,1.3,0.45,0.5);m.rotation.z=sx*0.25;}}
      if(sp.beard){add(head,new THREE.SphereGeometry(0.2,14,10,0,Math.PI*2,Math.PI*0.55,Math.PI*0.45),M(sp.beard),0,-0.02,0.1,1.25,1,1.1);}}
    // rambut / kerudung
    if(sp.hijab){const hm=M(sp.hijab);add(head,new THREE.SphereGeometry(0.375,24,16,Math.PI/2+0.95,Math.PI*2-1.9,0,Math.PI*0.72),hm,0,0.0,-0.01);
      add(head,new THREE.SphereGeometry(0.372,24,10,0,Math.PI*2,0,Math.PI*0.27),hm,0,0.01,0);
      add(head,new THREE.TorusGeometry(0.29,0.045,8,28),hm,0,-0.03,0.205,1,1.08,1);
      add(g,new THREE.ConeGeometry(0.33,0.42,18,1,true),M(sp.hijab),0,0.84,0).material.side=THREE.DoubleSide;}
    else{const hs=sp.hair||'short';
      if(hs==='short'||hs==='slick'||hs==='long'||hs==='pony'||hs==='side'){const f=add(head,G.cap,hc,0,hs==='side'?0.2:0.165,0.005);f.rotation.x=hs==='slick'?0.06:0.14;f.scale.set(1.0,hs==='side'?0.6:0.85,1.0);if(hs!=='side'&&hs!=='slick'){const fr=add(head,new THREE.SphereGeometry(0.16,12,8),hc,0.06,0.2,0.24,1.3,0.45,0.6);fr.rotation.z=-0.3;}const bk=add(head,G.cap,hc,0,0.0,-0.01);bk.rotation.x=-0.75;}
      if(hs==='long'){add(head,new THREE.BoxGeometry(0.62,0.5,0.3),hc,0,-0.12,-0.16);}
      if(sp.acak)[[0.03,0.47,0.08,0.7,-0.5],[-0.15,0.44,0.06,0.5,0.8],[0.18,0.42,0.04,0.3,-1],[-0.33,0.22,0.08,0.2,1.9],[0.34,0.22,0.06,0.2,-1.9],[-0.17,0.2,0.32,2.6,0.35],[-0.03,0.21,0.35,2.6,0.1],[0.12,0.21,0.34,2.6,-0.3]].forEach(([x,y,z,rx,rz])=>{const t=add(head,new THREE.ConeGeometry(0.12,0.2,10),hc,x,y,z);t.rotation.set(rx,0,rz);});
      if(hs==='pony'){add(head,new THREE.SphereGeometry(0.12,10,8),hc,0,0.12,-0.36);add(head,new THREE.ConeGeometry(0.1,0.32,10),hc,0,-0.08,-0.42).rotation.x=Math.PI+0.3;}
      if(hs==='buzz'){const c=add(head,G.cap,hc,0,0.12,0);c.scale.set(0.96,0.7,0.96);}}
    const H=sp.hat;
    if(H==='peci'){const p=add(head,G.peci,M(0x141414),0,0.4,-0.02,1.05,1,1.05);p.rotation.x=-0.12;}
    else if(H==='haji'){add(head,G.peci,M(0xf6f4ee),0,0.4,-0.02,1.05,1.1,1.05).rotation.x=-0.12;}
    else if(H==='caping'){add(head,new THREE.ConeGeometry(0.62,0.3,22),M(0xd8b56a),0,0.36,0);add(head,new THREE.TorusGeometry(0.6,0.015,4,22),M(0xa8843a),0,0.21,0).rotation.x=Math.PI/2;}
    else if(H==='cap'){add(head,G.cap,M(sp.hatc||0x2f6f8f),0,0.05,0,1.0,0.8,1.0);add(head,new THREE.BoxGeometry(0.38,0.03,0.24),M(sp.hatc||0x2f6f8f),0,0.08,0.36);}
    else if(H==='bucket'){add(head,new THREE.CylinderGeometry(0.28,0.33,0.2,18),M(sp.hatc),0,0.3,0);add(head,new THREE.CylinderGeometry(0.46,0.46,0.02,22),M(sp.hatc),0,0.2,0);}
    else if(H==='chef'){add(head,new THREE.CylinderGeometry(0.28,0.26,0.22,18),M(0xffffff),0,0.32,0);add(head,new THREE.SphereGeometry(0.3,16,10),M(0xffffff),0,0.5,0,1,0.6,1);}
    g.userData.legs=[legL,legR];g.userData.head=head;g.userData.arms=[aL,aR];return g;}
  // potret: renderer kecil terpisah, hasilnya gambar PNG yang disimpan sementara
  let R=null,scn=null,cam=null;const cache={};
  let relT=0;
  function portrait(key){if(cache[key]!==undefined)return cache[key];const sp=CHIBI[key];if(!sp)return cache[key]=null;
    try{if(!R){R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(256,256);R.setClearColor(0x000000,0);
        scn=new THREE.Scene();scn.add(new THREE.HemisphereLight(0xfff6e6,0x6a5a48,0.75));const d=new THREE.DirectionalLight(0xffffff,0.75);d.position.set(1.5,2.5,3);scn.add(d);
        cam=new THREE.PerspectiveCamera(26,1,0.1,20);cam.position.set(0.8,1.35,3.6);cam.lookAt(0,1.02,0);}
      const g=build(sp,false);g.rotation.y=-0.18;scn.add(g);R.render(scn,cam);const url=R.domElement.toDataURL('image/png');scn.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose();});
      clearTimeout(relT);relT=setTimeout(()=>{try{R.dispose();R.forceContextLoss();}catch(e){}R=null;},2500);return cache[key]=url;}
    catch(e){return cache[key]=null;}}
  return {build,portrait};
})();
export const buatKit = () => {
  benih = 20817;
  const scene = new THREE.Group();
  const MC={};const M=c=>MC[c]||(MC[c]=new THREE.MeshLambertMaterial({color:c}));
  function mesh(geo,mat,x,y,z,parent){const m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;(parent||scene).add(m);return m;}
  const DTX={};function dtex(kind){if(DTX[kind])return DTX[kind];const c=document.createElement('canvas'),x=c.getContext('2d');
    if(kind==='plaster'){c.width=c.height=128;x.fillStyle='#fff';x.fillRect(0,0,128,128);for(let i=0;i<900;i++){const v=210+Math.floor(rnd()*45);x.fillStyle='rgba('+v+','+v+','+(v-6)+',.5)';x.fillRect(rnd()*128,rnd()*128,2,2);}
      x.fillStyle='rgba(0,0,0,.05)';x.fillRect(0,124,128,4);}
    else if(kind==='plank'){c.width=c.height=128;for(let r=0;r<8;r++){const v=225+Math.floor(rnd()*30);x.fillStyle='rgb('+v+','+v+','+v+')';x.fillRect(0,r*16,128,16);x.fillStyle='rgba(60,40,20,.12)';for(let k=0;k<6;k++)x.fillRect(rnd()*128,r*16+3+rnd()*10,20+rnd()*40,1);
      x.fillStyle='rgba(40,25,10,.5)';x.fillRect(0,r*16+15,128,1.5);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,r*16,128,1);const sx=(r*37)%128;x.fillStyle='rgba(40,25,10,.35)';x.fillRect(sx,r*16,1.5,16);}}
    else if(kind==='tile'){c.width=c.height=64;for(let r=0;r<4;r++){const off=r%2?8:0;for(let k=-1;k<5;k++){const gx=k*16+off,g=x.createLinearGradient(0,r*16,0,r*16+16);g.addColorStop(0,'#ffffff');g.addColorStop(0.75,'#d8d8d8');g.addColorStop(1,'#8a8a8a');
      x.fillStyle=g;x.beginPath();x.moveTo(gx+1,r*16);x.lineTo(gx+15,r*16);x.quadraticCurveTo(gx+16,r*16+15,gx+8,r*16+16);x.quadraticCurveTo(gx,r*16+15,gx+1,r*16);x.fill();}}}
    else if(kind==='asphalt'){c.width=c.height=128;x.fillStyle='#fff';x.fillRect(0,0,128,128);for(let i=0;i<1400;i++){const v=150+Math.floor(rnd()*105);x.fillStyle='rgba('+v+','+v+','+v+',.55)';x.fillRect(rnd()*128,rnd()*128,1.5,1.5);}}
    else if(kind==='thatch'){c.width=c.height=64;x.fillStyle='#fff';x.fillRect(0,0,64,64);for(let i=0;i<260;i++){const v=150+Math.floor(rnd()*105),px=rnd()*64,py=rnd()*64;x.strokeStyle='rgba('+v+','+(v-12)+','+(v-40)+',.8)';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px+(rnd()-0.5)*3,py+8+rnd()*8);x.stroke();}
      x.fillStyle='rgba(60,40,10,.35)';for(let r=0;r<4;r++)x.fillRect(0,r*16+14,64,2);}
    else if(kind==='solar'){c.width=64;c.height=64;x.fillStyle='#1c3f78';x.fillRect(0,0,64,64);const g=x.createLinearGradient(0,0,64,64);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(0.5,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
      x.strokeStyle='rgba(220,230,255,.75)';x.lineWidth=1;for(let i=0;i<=64;i+=8){x.beginPath();x.moveTo(i,0);x.lineTo(i,64);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(64,i);x.stroke();}}
    else if(kind==='tarp'){c.width=c.height=64;x.fillStyle='#fff';x.fillRect(0,0,64,64);x.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<64;i+=8)x.fillRect(i,0,2,64);x.fillStyle='rgba(255,255,255,.4)';x.fillRect(0,4,64,3);}
    else if(kind==='stripe'){c.width=64;c.height=8;for(let i=0;i<8;i++){x.fillStyle=i%2?'#e8483b':'#ffffff';x.fillRect(i*8,0,8,8);}}
    else if(kind==='seng'){c.width=c.height=32;for(let i=0;i<32;i++){const v=Math.round(200+55*Math.cos(i/32*Math.PI*4));x.fillStyle='rgb('+v+','+v+','+v+')';x.fillRect(i,0,1,32);}}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return DTX[kind]=t;}
  const MTC={};const MT=(col,kind)=>{const k=kind+col;return MTC[k]||(MTC[k]=new THREE.MeshLambertMaterial({color:col,map:dtex(kind)}));};
  function boxUV(geo,tu,tv){const p=geo.parameters,uv=geo.attributes.uv,F=[[p.depth,p.height],[p.depth,p.height],[p.width,p.depth],[p.width,p.depth],[p.width,p.height],[p.width,p.height]];
    for(let f=0;f<6;f++)for(let i=0;i<4;i++){const j=f*4+i;uv.setXY(j,uv.getX(j)*F[f][0]/tu,uv.getY(j)*F[f][1]/tv);}uv.needsUpdate=true;}
  const grassTex=(function(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#d0d0d0';x.fillRect(0,0,256,256);
    for(let i=0;i<70;i++){const r=10+rnd()*34,px=rnd()*256,py=rnd()*256,v=Math.round(140+rnd()*115),g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba('+v+','+v+','+(v-10)+',0.7)');g.addColorStop(1,'rgba('+v+','+v+','+v+',0)');
      for(const [ox,oy] of [[0,0],[256,0],[-256,0],[0,256],[0,-256]]){x.save();x.translate(ox,oy);x.fillStyle=g;x.fillRect(px-r,py-r,r*2,r*2);x.restore();}}
    for(let i=0;i<2600;i++){const v=Math.round(150+rnd()*105);x.fillStyle='rgba('+v+','+Math.min(255,v+12)+','+(v-30)+',0.5)';x.fillRect(rnd()*256,rnd()*256,1,2+rnd()*2);}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(36,36);t.anisotropy=4;return t;})();
  const TKS=[];
  function tkMerge(parts){const P=[],N=[],U=[],v=new THREE.Vector3();parts.forEach(([g0,m,nf])=>{const g=g0.index?g0.toNonIndexed():g0.clone();g.applyMatrix4(m);const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;
      for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));if(nf){nf(v.set(p.getX(i),p.getY(i),p.getZ(i)));N.push(v.x,v.y,v.z);}else N.push(n.getX(i),n.getY(i),n.getZ(i));U.push(u?u.getX(i):0,u?u.getY(i):0);}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.computeBoundingSphere();return g;}
  function tkCard(sz,q){const g=new THREE.PlaneGeometry(sz,sz);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(q%2)*0.5+uv.getX(i)*0.5,0.5-Math.floor(q/2)*0.5+uv.getY(i)*0.5);return g;}
  function tkRand(seed){let s=Math.floor(seed*9973+7);return()=>{s=(s*16807)%2147483647;return s/2147483647;};}
  function tkLimb(a,b,r0,r1){const d=new THREE.Vector3().subVectors(b,a),L=d.length();const g=new THREE.CylinderGeometry(r1,r0,L,6,1);const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());return [g,new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5),q,new THREE.Vector3(1,1,1))];}
  function tkOrient(pos,nrm,spin){const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),nrm);q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),spin));return new THREE.Matrix4().compose(pos,q,new THREE.Vector3(1,1,1));}
  function tkStripe(base,dark,rep,ring){const c=document.createElement('canvas');c.width=16;c.height=64;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,16,64);x.fillStyle=dark;
    if(ring){x.fillRect(0,0,16,5);x.globalAlpha=0.35;x.fillRect(0,5,16,4);}else for(let i=0;i<6;i++){x.globalAlpha=0.25+Math.random()*0.3;x.fillRect(0,i*11+Math.random()*4,16,2+Math.random()*3);}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,rep);return new THREE.MeshLambertMaterial({map:t});}
  const TKP=[]; /* posisi pohon instanced, supaya bisa disembunyikan saat menghalangi kamera */
  function TreeKit(key,buildFn){const tx=TEKSTUR[key];tx.anisotropy=4;
    const leafM=new THREE.MeshLambertMaterial({map:tx,alphaTest:0.5,side:THREE.DoubleSide});
    const depM=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tx,alphaTest:0.5});
    const V=[1,2].map(sd=>buildFn(sd)),L=[[],[]];
    const kit={add(x,z,s,ry){if(!freeAt(x,z,1.2))return;L[L[0].length>L[1].length?1:0].push([x,z,s||1,ry==null?rnd()*6.28:ry]);},
      obj(s,vi){const v=V[vi||0],g=new THREE.Group();const w=new THREE.Mesh(v.wood,v.woodM);w.castShadow=w.receiveShadow=true;g.add(w);
        const l=new THREE.Mesh(v.leaf,leafM);l.castShadow=l.receiveShadow=true;l.customDepthMaterial=depM;l.userData.noEdge=true;w.userData.noEdge=true;g.add(l);g.scale.setScalar(s||1);return g;},
      build(){const o=new THREE.Object3D(),c=new THREE.Color();V.forEach((v,vi)=>{const a=L[vi];if(!a.length)return;
        const w=new THREE.InstancedMesh(v.wood,v.woodM,a.length),l=new THREE.InstancedMesh(v.leaf,leafM,a.length);
        a.forEach(([x,z,s,ry],i)=>{o.position.set(x,0,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);o.updateMatrix();w.setMatrixAt(i,o.matrix);l.setMatrixAt(i,o.matrix);TKP.push({x,z,w,l,i,m:o.matrix.clone(),hid:0});const k=0.86+rnd()*0.22;c.setRGB(k,k*(0.96+rnd()*0.08),k*0.94);l.setColorAt(i,c);});
        w.castShadow=w.receiveShadow=true;l.castShadow=l.receiveShadow=true;l.customDepthMaterial=depM;scene.add(w);scene.add(l);});}};
    TKS.push(kit);return kit;}
  function tkBroad(o){const woodM=tkStripe(o.wc,'#3e2a18',3);return sd=>{const R=tkRand(sd*31+o.seed),V3=THREE.Vector3,wood=[],leaf=[];
    wood.push(tkLimb(new V3(0,0,0),new V3(0,o.h,0),o.r,o.r*0.72));
    for(let i=0;i<5;i++){const a=i/5*6.28+R();wood.push(tkLimb(new V3(0,0.45,0),new V3(Math.cos(a)*o.r*3.2,0.02,Math.sin(a)*o.r*3.2),o.r*0.5,0.05));}
    const nb=o.nb||4;for(let i=0;i<nb;i++){const a=i/nb*6.28+R()*0.6,mid=new V3(Math.cos(a)*o.rx*0.32,o.h+(o.cy-o.h)*0.45,Math.sin(a)*o.rz*0.32),end=new V3(Math.cos(a)*o.rx*0.62,o.cy+(R()-0.3)*o.ry*0.4,Math.sin(a)*o.rz*0.62);
      wood.push(tkLimb(new V3(0,o.h*0.85,0),mid,o.r*0.6,o.r*0.4));wood.push(tkLimb(mid,end,o.r*0.4,0.06));}
    if(o.roots){for(let i=0;i<22;i++){const a=R()*6.28,r=o.rx*(0.25+R()*0.55),x=Math.cos(a)*r,z=Math.sin(a)*r*o.rz/o.rx;wood.push(tkLimb(new V3(x,o.cy-o.ry*0.45,z),new V3(x+(R()-0.5)*0.4,0,z+(R()-0.5)*0.4),0.07,0.05+R()*0.05));}
      for(let i=0;i<3;i++){const a=i*2.1+R(),x=Math.cos(a)*o.r*1.6,z=Math.sin(a)*o.r*1.6;wood.push(tkLimb(new V3(x,0,z),new V3(x*0.5,o.h*0.9,z*0.5),o.r*0.45,o.r*0.3));}}
    const nf=v=>v.set(v.x/o.rx,(v.y-o.cy)/o.ry+0.45,v.z/o.rz).normalize();
    for(let i=0;i<o.n;i++){const th=R()*6.28,cy=Math.min(1,R()*1.7-0.65),sq=Math.sqrt(1-cy*cy),dir=new V3(sq*Math.cos(th),cy,sq*Math.sin(th)),rad=i<o.n*0.2?0.3+R()*0.3:0.62+R()*0.38;
      const pos=new V3(dir.x*o.rx*rad,o.cy+dir.y*o.ry*rad,dir.z*o.rz*rad),nrm=new V3(dir.x+(R()-0.5)*0.7,dir.y*0.6+0.3,dir.z+(R()-0.5)*0.7).normalize();
      leaf.push([tkCard(o.cs*(0.8+R()*0.45),Math.floor(R()*4)),tkOrient(pos,nrm,R()*6.28),nf]);}
    return {wood:tkMerge(wood),leaf:tkMerge(leaf),woodM};};}
  const palmWoodM=tkStripe('#8a6d4a','#5c4630',10,true),bambooWoodM=tkStripe('#a9b852','#6f7d2e',7,true);
  function tkPalm(sd){const R=tkRand(sd*17+50),V3=THREE.Vector3,wood=[],leaf=[],H=6.6+R()*0.8,n=9,bend=0.5+R()*0.5,pts=[];
    for(let i=0;i<=n;i++){const t=i/n;pts.push(new V3(bend*t*t*1.6,H*t,0));}
    for(let i=0;i<n;i++)wood.push(tkLimb(pts[i],pts[i+1],0.25-0.09*i/n,0.25-0.09*(i+1)/n));
    const top=pts[n],W=5.6,Hh=W*136/208;
    for(let k=0;k<3;k++){const g=new THREE.PlaneGeometry(W,Hh);leaf.push([g,new THREE.Matrix4().compose(new V3(top.x,top.y+Hh*(0.5-0.36),top.z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,k*Math.PI/3+0.3,0)),new V3(1,1,1)),v=>v.set(v.x-top.x,1.2,v.z-top.z).normalize()]);}
    return {wood:tkMerge(wood),leaf:tkMerge(leaf),woodM:palmWoodM};}
  function tkBamboo(sd){const R=tkRand(sd*13+80),V3=THREE.Vector3,wood=[],leaf=[];
    for(let i=0;i<12;i++){const a=R()*6.28,r=R()*0.75,bx=Math.cos(a)*r,bz=Math.sin(a)*r,h=5.6+R()*2.6,lean=0.07+R()*0.13,tx=bx+Math.cos(a)*h*lean,tz=bz+Math.sin(a)*h*lean;
      wood.push(tkLimb(new V3(bx,0,bz),new V3(tx,h,tz),0.08,0.055));
      for(let j=0;j<3;j++){const t=0.5+j*0.2+R()*0.08,nrm=new V3(Math.cos(a)+(R()-0.5),0.35,Math.sin(a)+(R()-0.5)).normalize(),pos=new V3(bx+(tx-bx)*t,h*t,bz+(tz-bz)*t).add(nrm.clone().multiplyScalar(0.45));
        leaf.push([tkCard(1.8+R()*0.9,Math.floor(R()*4)),tkOrient(pos,nrm,R()*6.28),v=>v.set(v.x,2.5,v.z).normalize()]);}}
    return {wood:tkMerge(wood),leaf:tkMerge(leaf),woodM:bambooWoodM};}
  const RINDANG=TreeKit('rindang',tkBroad({seed:1,h:2.8,r:0.32,cy:4.9,rx:3.0,ry:2.3,rz:3.0,n:34,cs:2.6,wc:'#6e4e31'}));
  const MANGGA=TreeKit('mangga',tkBroad({seed:11,h:2.2,r:0.3,cy:4.2,rx:2.7,ry:2.2,rz:2.7,n:30,cs:2.4,wc:'#5e4128'}));
  const KELAPA=TreeKit('kelapa',tkPalm);
  function blendGeo(n){const C=blendGeo.c||(blendGeo.c={});if(C[n])return C[n];const D=ASET.model[n];
    const b=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0)).buffer,p16=new Int16Array(b(D.p)),k8=new Uint8Array(b(D.k)),ix=new Uint16Array(b(D.i)),nv=p16.length/3,pos=new Float32Array(nv*3);
    for(let i=0;i<nv;i++)for(let j=0;j<3;j++)pos[i*3+j]=p16[i*3+j]/32767*D.s[j]+D.c[j];
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(k8,3,true));g.setIndex(new THREE.BufferAttribute(ix,1));
    g.computeVertexNormals();g.computeBoundingSphere();return C[n]=g;}
  function blendMesh(n,tint,obs){const C=blendMesh.c||(blendMesh.c={});if(!C[n]){const q=blendGeo(n).toNonIndexed();q.computeVertexNormals();q.userData.blend=n;C[n]=[q,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})];}
    const m=new THREE.Mesh(C[n][0],tint==null?C[n][1]:new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,color:tint}));m.castShadow=true;m.receiveShadow=true;m.userData.noEdge=true;
    if(obs)m.userData.obs=obs.map(b=>new THREE.Box3(new THREE.Vector3(b[0],b[1],b[2]),new THREE.Vector3(b[3],b[4],b[5])));return m;}
  function signTex(text,bg,fg,w,h,size){const c=document.createElement('canvas');c.width=w;c.height=h;const tex=new THREE.CanvasTexture(c);const draw=()=>{const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=8;x.strokeRect(4,4,w-8,h-8);x.fillStyle=fg;let fs=size;do{x.font='800 '+fs+'px "Baloo 2","Trebuchet MS",sans-serif';fs-=4;}while(x.measureText(text).width>w-48&&fs>12);x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,h/2+4);tex.needsUpdate=true;};draw();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);tex.setText=t=>{if(t!==text){text=t;draw();}};return tex;}
  const signMats=(c,tex)=>[M(c),M(c),M(c),M(c),new THREE.MeshLambertMaterial({map:tex}),M(c)];
  const signPosts=(g,x,y,z,w)=>{[-w/2+0.2,w/2-0.2].forEach(dx=>mesh(new THREE.CylinderGeometry(0.08,0.08,y,6),M(0x6b4423),x+dx,y/2,z,g));};
  function woodSign(par,text,x,y,z,w,hh){const g=new THREE.Group();g.position.set(x,y,z);par.add(g);mesh(new THREE.BoxGeometry(w,hh,0.08),signMats(0x7b4f27,signTex(text,'#8a5a2b','#fbecc8',512,Math.round(512*hh/w),Math.round(300*hh/w))),0,0,0,g);
    mesh(new THREE.BoxGeometry(w+0.16,0.08,0.12),M(0x5b3a1e),0,hh/2+0.04,0,g);mesh(new THREE.BoxGeometry(w+0.16,0.08,0.12),M(0x5b3a1e),0,-hh/2-0.04,0,g);return g;}
  const glassMat=(function(){const c=document.createElement('canvas');c.width=64;c.height=32;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,32);g.addColorStop(0,'#5d7f96');g.addColorStop(1,'#23323f');x.fillStyle=g;x.fillRect(0,0,64,32);
      x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(8,32);x.lineTo(22,0);x.lineTo(30,0);x.lineTo(16,32);x.fill();return new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c)});})();
  const chromeM=M(0xc9ccd1),tireM=M(0x1c1c1c),trimM=M(0x333333),headM=new THREE.MeshBasicMaterial({color:0xfff4c8}),tailLM=new THREE.MeshBasicMaterial({color:0xd8282a}),plateM=M(0xf4f4f0);
  function q(geo,mat,x,y,z,par,sh){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=!!sh;m.receiveShadow=true;m.userData.noEdge=true;par.add(m);return m;}
  function wheel(par,x,y,z,r,w,ax){const t=q(new THREE.CylinderGeometry(r,r,w,14),tireM,x,y,z,par,1),h=q(new THREE.CylinderGeometry(r*0.55,r*0.55,w+0.03,10),chromeM,x,y,z,par);
    if(ax==='x'){t.rotation.z=h.rotation.z=Math.PI/2;}else{t.rotation.x=h.rotation.x=Math.PI/2;}}
  function makeCar(col){const g=new THREE.Group(),bm=M(col);
    q(new THREE.BoxGeometry(1.6,0.5,3.2),bm,0,0.56,0,g,1);q(new THREE.BoxGeometry(1.56,0.12,0.9),bm,0,0.86,1.05,g);
    const cab=new THREE.Mesh(new THREE.BoxGeometry(1.42,0.52,1.6),[glassMat,glassMat,bm,bm,glassMat,glassMat]);cab.position.set(0,1.07,-0.2);cab.castShadow=true;cab.userData.noEdge=true;g.add(cab);
    q(new THREE.BoxGeometry(1.46,0.06,1.5),bm,0,1.35,-0.2,g);
    [[1,headM],[-1,tailLM]].forEach(([sd,m])=>{[-0.55,0.55].forEach(x=>q(new THREE.BoxGeometry(0.34,0.13,0.04),m,x,0.7,sd*1.61,g));q(new THREE.BoxGeometry(1.66,0.17,0.12),trimM,0,0.37,sd*1.62,g);q(new THREE.BoxGeometry(0.48,0.13,0.03),plateM,0,0.52,sd*1.66,g);});
    [-0.82,0.82].forEach(x=>q(new THREE.BoxGeometry(0.1,0.08,0.16),bm,x,1.0,0.55,g));
    [[-0.78,-1.05],[0.78,-1.05],[-0.78,1.05],[0.78,1.05]].forEach(([x,z])=>wheel(g,x,0.33,z,0.33,0.24,'x'));return g;}
  function makeMoto(col){const g=new THREE.Group();wheel(g,0,0.3,-0.6,0.28,0.1,'x');wheel(g,0,0.3,0.6,0.28,0.1,'x');
    q(new THREE.BoxGeometry(0.3,0.32,0.95),M(col),0,0.58,0,g,1);q(new THREE.BoxGeometry(0.28,0.1,0.55),M(0x1a1a1a),0,0.8,-0.15,g);q(new THREE.BoxGeometry(0.26,0.22,0.3),M(col),0,0.78,0.35,g);
    const hb=q(new THREE.CylinderGeometry(0.025,0.025,0.6,5),chromeM,0,1.0,0.5,g);hb.rotation.z=Math.PI/2;q(new THREE.CylinderGeometry(0.03,0.03,0.5,5),chromeM,0,0.75,0.55,g).rotation.x=0.35;
    q(new THREE.SphereGeometry(0.07,8,6),headM,0,0.92,0.6,g);q(new THREE.BoxGeometry(0.08,0.06,0.03),tailLM,0,0.72,-0.6,g);return g;}
  return { scene, M, MT, mesh, boxUV, grassTex, RINDANG, MANGGA, KELAPA, blendMesh, blendGeo, woodSign, signTex, signMats, signPosts, makeCar, makeMoto, CHB, CHIBI };
};
