// Ambil tangkapan layar prototipe untuk halaman mockup. Jalankan: node mockup-shots.js
const {chromium}=require('playwright');
const path=require('path'), url=require('url'), fs=require('fs');
const FILE=url.pathToFileURL(path.join(__dirname,'index.html')).href;
const OUT=path.join(__dirname,'mockup'); fs.mkdirSync(OUT,{recursive:true});
const done=n=>Array.from({length:n},(_,i)=>'L'+(i+1));

async function page(b,vp,state){
  const ctx=await b.newContext({viewport:vp,deviceScaleFactor:2});
  const p=await ctx.newPage();
  await p.addInitScript(st=>{
    const D=Date; const off=new D('2026-12-21T10:00:00').getTime()-D.now();
    window.Date=class extends D{constructor(...a){super(...(a.length?a:[D.now()+off]))} static now(){return D.now()+off}};
    localStorage.setItem('kancilPetualang.v1',JSON.stringify(Object.assign({seen:{opening:1,w1in:1,w2in:1,w3in:1,w1out:1,w2out:1},done:[]},st)));
  },state||{});
  await p.goto(FILE); await p.waitForTimeout(300);
  return p;
}
const shot=async(p,name)=>{ await p.evaluate(()=>{document.getElementById('hand').classList.remove('on');}); await p.screenshot({path:path.join(OUT,name+'.jpg'),type:'jpeg',quality:86}); console.log('ok',name); };
const K=(p,f,a)=>p.evaluate(f,a);

(async()=>{
  const b=await chromium.launch();
  const TAB={width:1180,height:820}, PHONE={width:390,height:844};

  // 01 layar judul
  let p=await page(b,TAB); await shot(p,'01-judul'); await p.close();

  // 02 adegan pembuka (Kakatua membawa kabar)
  p=await page(b,TAB); await K(p,()=>{ const l=__kancil.SCENES.opening[3]; __kancil.show('scene'); __kancil.sceneFrame(...l); }); await p.waitForTimeout(200); await shot(p,'02-adegan-pembuka'); await p.close();

  // 03 Peta Nusantara (Dunia 1 selesai, sedang di Dunia 2)
  p=await page(b,TAB,{done:done(14)}); await K(p,()=>__kancil.openMap()); await p.waitForTimeout(300); await shot(p,'03-peta-nusantara'); await p.close();

  // 04 layar dunia: rencana 3 level
  p=await page(b,TAB,{done:done(14)}); await K(p,()=>__kancil.openWorld(2)); await p.waitForTimeout(300); await shot(p,'04-pilih-3-level'); await p.close();

  // 05 Dunia 1 Tap & Go
  p=await page(b,TAB,{done:done(8)}); await K(p,()=>__kancil.openWorld(1)); await p.click('#goWorld',{force:true}); await p.waitForTimeout(600);
  await K(p,()=>__kancil.tapMove('R')); await p.waitForTimeout(700); await shot(p,'05-dunia1-tap-go'); await p.close();

  // 06 Dunia 2 pondok bernomor, kartu tersusun
  p=await page(b,TAB,{done:done(12)}); await K(p,()=>__kancil.openWorld(2)); await p.click('#goWorld',{force:true}); await p.waitForTimeout(600);
  for(const d of ['R','R','D']) await p.click(`#palette [data-d="${d}"]`,{force:true});
  await p.waitForTimeout(300); await shot(p,'06-dunia2-pondok-bernomor'); await p.close();

  // 07 Dunia 3 nampan barang (di tengah jalan)
  p=await page(b,TAB,{done:done(24)}); await K(p,()=>__kancil.openWorld(3)); await p.click('#goWorld',{force:true}); await p.waitForTimeout(600);
  for(const d of ['R','R','R','U','U','U','L']) await p.click(`#palette [data-d="${d}"]`,{force:true});
  await p.click('#goBtn',{force:true}); await p.waitForTimeout(3900); await shot(p,'07-dunia3-nampan'); await p.close();

  // 08 kartu kata TAHU
  p=await page(b,TAB,{done:done(25)}); await K(p,()=>__kancil.openWorld(3)); await p.click('#goWorld',{force:true}); await p.waitForTimeout(600);
  for(const d of ['R','R','D','D']) await p.click(`#palette [data-d="${d}"]`,{force:true});
  await p.click('#goBtn',{force:true}); await p.waitForFunction(()=>document.getElementById('word').classList.contains('on'),null,{timeout:15000}); await p.waitForTimeout(500);
  await shot(p,'08-kartu-kata'); await p.close();

  // 09 adegan kepingan peta (akhir Dunia 1)
  p=await page(b,TAB,{done:done(10)}); await K(p,()=>{ const l=__kancil.SCENES.w1out[0]; __kancil.show('scene'); __kancil.sceneFrame(...l); }); await p.waitForTimeout(200); await shot(p,'09-kepingan-peta'); await p.close();

  // 10 Buku Jelajah + kartu Kukang
  p=await page(b,TAB,{done:done(22)}); await K(p,()=>{ __kancil.renderBook(); __kancil.show('book'); }); await p.waitForTimeout(200); await shot(p,'10-buku-jelajah');
  await K(p,()=>__kancil.openFriend('kukang')); await p.waitForTimeout(200); await shot(p,'11-kartu-teman'); await p.close();

  // 12 kemah (jeda istirahat)
  p=await page(b,TAB,{done:done(22),cooldownUntil:new Date('2026-12-21T10:15:00').getTime()}); await p.waitForTimeout(400); await shot(p,'12-kemah-istirahat'); await p.close();

  // 13 lampu gelap
  p=await page(b,TAB); await K(p,()=>{ __kancil.openMap(); for(let i=0;i<5;i++) __kancil.onLux(10); }); await p.waitForTimeout(200); await shot(p,'13-ruangan-gelap'); await p.close();

  // 14 panel orang tua
  p=await page(b,{width:1180,height:1400},{done:done(22),day:{date:'2026-12-21',playedSec:22*60,sessions:2}}); await K(p,()=>__kancil.openParent()); await p.waitForTimeout(200); await shot(p,'14-panel-orang-tua'); await p.close();

  // ponsel
  p=await page(b,PHONE); await shot(p,'p1-judul'); await p.close();
  p=await page(b,PHONE,{done:done(12)}); await K(p,()=>__kancil.openWorld(2)); await p.click('#goWorld',{force:true}); await p.waitForTimeout(600);
  for(const d of ['R','R','D']) await p.click(`#palette [data-d="${d}"]`,{force:true}); await shot(p,'p2-dunia2'); await p.close();
  p=await page(b,PHONE,{done:done(26)}); await K(p,()=>__kancil.openWorld(3)); await p.waitForTimeout(300); await shot(p,'p3-pilih-level'); await p.close();

  await b.close();
})();
