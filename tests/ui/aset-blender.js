// Aset Blender di game: data lele & saung terbaca utuh, saung sawah memakai model baru, lele tertangkap memakai model baru
// (ikan lain tetap model lama), shader goyang ekor terpasang, dan render tanpa error.
const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[];
const p=await b.newPage({viewport:{width:1000,height:640}});
await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url();const f=u.includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
await p.route('https://fonts.**',r=>r.abort());p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.addInitScript(()=>{window.claude={hot:{snapshot(fn){},ready(cb){window.__ready=cb;}}};});
await p.goto('file://'+D+'/t23.html');await p.waitForFunction(()=>window.__BLD&&window.__G3,null,{timeout:30000});await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const out=[];const L=__BLD.geo('lele'),Sg=__BLD.geo('saung');
  const chk=(n,g,nv,nt,box)=>{const pa=g.attributes.position,ca=g.attributes.color;if(pa.count!==nv)out.push(n+' verteks '+pa.count);if(g.index.count/3!==nt)out.push(n+' segitiga '+g.index.count/3);
    if(!ca||ca.count!==nv||!ca.normalized)out.push(n+' warna verteks');let mx=0;for(let i=0;i<g.index.count;i++)mx=Math.max(mx,g.index.array[i]);if(mx>=nv)out.push(n+' indeks di luar batas');
    g.computeBoundingBox();const s=g.boundingBox.getSize(new THREE.Vector3());[s.x,s.y,s.z].forEach((v,k)=>{if(Math.abs(v-box[k])>0.03)out.push(n+' ukuran '+'xyz'[k]+' '+v.toFixed(3));});
    for(let i=0;i<pa.count*3;i++)if(!isFinite(pa.array[i])){out.push(n+' posisi NaN');break;}};
  chk('lele',L,2258,4412,[0.331,0.22,0.993]);chk('saung',Sg,4273,6806,[3.5,3.4,3.08]);if(Math.abs(Sg.boundingBox.min.y)>0.05)out.push('saung tidak berdiri di tanah ('+Sg.boundingBox.min.y.toFixed(3)+')');
  if(__BLD.geo('lele')!==L)out.push('cache geometri tidak dipakai');
  const FM=__BLD.fm(),a=FM.mesh('lele',true),n=FM.mesh('nila',true),lo=FM.mesh('lele',false);
  if(a.userData.m.geometry!==L)out.push('lele tertangkap bukan model Blender');if(n.userData.m.geometry===L)out.push('nila ikut berubah');if(lo.userData.m.geometry===L)out.push('lele kolam (instanced) ikut berubah');
  const mt=a.userData.m.material;if(!mt.vertexColors||!mt.userData.u||!mt.userData.u.uT)out.push('material lele tanpa warna verteks/goyang ekor');
  // render uji: shader goyang ekor harus terkompilasi
  const cv=document.createElement('canvas');const rr=new THREE.WebGLRenderer({canvas:cv});rr.setSize(200,120);const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x444444,1));sc.add(a);
  const cam=new THREE.PerspectiveCamera(40,200/120,0.01,10);cam.position.set(0,0,2);rr.render(sc,cam);const gl=rr.getContext();if(gl.getError())out.push('galat WebGL');
  const px=new Uint8Array(4);gl.readPixels(100,60,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(px[3]===0||px[0]+px[1]+px[2]<30)out.push('lele tidak tergambar ('+px.join(',')+')');
  return {out,px:[...px]};});
const ok=!r.out.length&&!errs.length;
console.log(ok?'ASETBLENDER OK':'GAGAL '+r.out.join('; '),'piksel',r.px.join(','));console.log('ERRS',JSON.stringify(errs));await b.close();})();
