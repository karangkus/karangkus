// Aset Blender di game: data lele, saung, padi, pematang, rumput, dan latar gunung terbaca utuh, saung sawah memakai model baru, lele tertangkap memakai model baru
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
  // sawah: rumpun padi 3 fase, pematang, rumput tepi
  [['padi_daun',35,21],['padi_bunting',62,42],['padi_panen',75,53],['pematang',16,14],['rumput',15,5]].forEach(([n,nv,nt])=>{const g=__BLD.geo(n);if(g.attributes.position.count!==nv||g.index.count/3!==nt)out.push(n+' '+g.attributes.position.count+'/'+g.index.count/3);
    g.computeBoundingBox();if(g.boundingBox.min.y<-0.03)out.push(n+' tenggelam di bawah tanah');});
  {const b=__BLD.geo('padi_panen').boundingBox,d=__BLD.geo('padi_daun').boundingBox;if(b.max.y<0.6||b.max.y>0.95)out.push('tinggi padi panen '+b.max.y.toFixed(2));if(d.max.y<0.5||d.max.y>0.8)out.push('tinggi padi daun '+d.max.y.toFixed(2));}
  // bangunan Blender (saung kolam, pondok, rumah, masjid, gapura, 8 bangunan desa, gudang, bak pemijahan, mushola):
  // jumlah titik/segitiga cocok, berdiri di tanah, tinggi wajar (bagian _l2/_dinding/_atap boleh lebih pendek)
  [['saung_kolam',3288,4974],['pondok_warung',5304,7626],['pondok_toko',4662,6820],['rumah',3526,4154],['rumah_dinding',72,120],['rumah_atap',879,1280],['masjid',3161,4322],['gerbang',4814,3492],['mck_l1',1287,1144],['mck_l2',1256,1162],['possiaga_l1',491,700],['possiaga_l2',744,1400],['lumbung_l1',2544,4076],['lumbung_l2',2854,4636],['asap_l1',1278,1104],['asap_l2',932,1670],['lapak_l1',1872,3396],['lapak_l2',3372,4516],['terapi_l1',970,868],['terapi_l2',1570,2172],['homestay_l1',1232,1840],['panggung_l1',862,1256],['panggung_l2',474,760],['gudang_l1',985,1728],['hatchery_l1',2071,2408],['mushola_l1',672,894],['mushola_l2',569,592]].forEach(([n,nv,nt])=>{const g=__BLD.geo(n);if(g.attributes.position.count!==nv||g.index.count/3!==nt)out.push(n+' '+g.attributes.position.count+'/'+g.index.count/3);
    g.computeBoundingBox();const bb=g.boundingBox,part=/_l2|_dinding|_atap|hatchery|gudang/.test(n);
    if(!/_dinding|_atap|panggung_l2/.test(n)&&Math.abs(bb.min.y)>0.08)out.push(n+' tidak di tanah '+bb.min.y.toFixed(2));
    if(bb.max.y<(part?1.5:2.5)||bb.max.y>9)out.push(n+' tinggi '+bb.max.y.toFixed(2));});
  // bangunan desa level 2 & fasilitas benar-benar memakai mesh Blender di scene
  {const hit={};__BLD.scene().traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.userData&&o.geometry.userData.blend)hit[o.geometry.userData.blend]=1;});
    ['saung_kolam','pondok_warung','rumah','rumah_atap','masjid','gerbang','lumbung_l1','homestay_l1','mushola_l2','gudang_l1'].forEach(n=>{if(!hit[n])out.push('tak dipakai di scene: '+n);});}
  // gunung: grid polar 8.800 titik, gunung api tertinggi di utara (z negatif, di belakang sawah), kaki tenggelam di bawah tanah pulau
  {const gm=__BLD.gunung(),pa=gm.geometry.attributes.position;if(!gm.parent)out.push('gunung tidak ada di scene');if(pa.count!==8800)out.push('gunung titik '+pa.count);
   let top=-1e9,tz=0,lo=1e9;for(let i=0;i<pa.count;i++){const y=pa.getY(i);if(y>top){top=y;tz=pa.getZ(i);}lo=Math.min(lo,y);}
   if(top<140||top>170)out.push('puncak '+top.toFixed(1));if(tz>-250)out.push('puncak tidak di utara (z '+tz.toFixed(0)+')');if(lo>-15)out.push('kaki gunung tidak masuk kabut ('+lo.toFixed(1)+')');
   if(gm.material.fog!==false||!gm.material.vertexColors)out.push('bahan gunung');}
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
