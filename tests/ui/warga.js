// Kehidupan desa: hati, sapaan, hadiah, peristiwa hati, pesanan antar ke rumah, manfaat sahabat, simpanan lama.
const {open,base}=require('./lib.js');
(async()=>{const {p,ev,clr,shot,done}=await open(base({hour:9,day:29}),0);const R={};await clr();
  R.lama=await ev("!!S.wg||(WG(),!!S.wg)");
  await p.evaluate(()=>__G3.setFollow(true));await p.waitForTimeout(300);
  await ev('G3.wgSync()');R.di=JSON.parse(await ev("JSON.stringify(WGK.map(k=>[k,!!G3.npcXZ(k)]))"));
  // mengobrol dengan Mang Ujang lewat tombol E
  await ev("{const q=G3.npcXZ('ujang');G3.focusTo(q[0]+1.2,q[1]+0.6);}");await p.waitForTimeout(1500);
  R.lab=await p.evaluate(()=>{const b=document.getElementById('heroAct');return b.hidden?'':b.textContent;});
  await ev("wgTalk('ujang')");R.hi=+await ev("hati('ujang')");R.menu=await p.evaluate(()=>document.querySelectorAll('#dlgChoices button').length);await shot('warga_obrol');await clr();
  await ev("wgTalk('ujang')");R.hi2=+await ev("hati('ujang')");await clr();
  // hadiah: langsung vs titip, batas 1/hari dan 2/minggu
  await ev("wgGive('ujang','kopi')");R.g1=+await ev("hati('ujang')");await ev("wgGive('ujang','kopi')");R.g1b=+await ev("hati('ujang')");
  await ev("wgGive('ibu','nila')");R.ibu=+await ev("hati('ibu')");
  await ev("S.day++;wgGive('ujang','kopi');S.day++;wgGive('ujang','kopi')");R.minggu=await ev("wgGiftN('ujang')");
  // peristiwa hati 2 dan 6 (dengan pilihan)
  await ev("S.wg.h.ujang=6;S.wg.ev={}");R.evs=0;for(let i=0;i<3;i++){await ev("wgTalk('ujang')");await clr();}R.evs=await ev("Object.keys(S.wg.ev).join()");
  R.semua=await ev("WGK.every(k=>WGE[k].every(e=>e.l.every(l=>CAST[l[0]]&&!/\\{(?!nama|Jang|kolam)/.test(l[1]))))");
  // manfaat
  R.kuras=await ev("{const a=(S.wg.h.ujang=0,cleanCost()),b=(S.wg.h.ujang=5,cleanCost());[a,b].join()}");R.petak=await ev("(S.wg.h.oman=5,ptCost({cost:1000000}))");
  // pesanan antar
  await ev("S.hour=9;S.day=36;S.orders=[];S.wg.ord=null;wgOrdNew()");await ev("openPanel('cerita:warga')");await p.waitForTimeout(400);
  R.panel=await p.evaluate(()=>[document.querySelectorAll('.wgi').length,!!document.querySelector('[data-act=wgord]'),document.querySelectorAll('.subtabs button').length].join());await ev("wgSel='siti';renderPane()");await shot('warga_panel');
  R.lebar=await p.evaluate(()=>{const e=document.querySelector('#pane');return e.scrollWidth-e.clientWidth;});
  const w=await ev("S.wg.ord.who"),h0=+await ev("hati('"+w+"')"),m0=+await ev('S.money');await p.evaluate(()=>document.querySelector('[data-act=wgord]').click());await p.waitForTimeout(300);
  R.jalan=await ev("S.orders.filter(o=>o.st==='antar'&&o.wg).length");await ev("{const o=S.orders.find(o=>o.wg);G3.goRoad(o.dx,o.dz)}");
  await ev("{const o=S.orders.find(o=>o.wg);G3.focusTo(o.dx,o.dz)}");await p.waitForTimeout(1200);await shot('warga_antar');
  R.dropLab=await p.evaluate(()=>document.getElementById('heroAct').textContent);await ev("ordFinish(S.orders.find(o=>o.wg),true)");R.antar=[+await ev("hati('"+w+"')")-h0,+await ev('S.money')-m0,await ev('S.wg.ok')];
  // terlambat
  await ev("wgOrdNew();wgOrdGo();S.hour=18;wgHour()");R.telat=await ev("S.wg.miss+','+S.orders.filter(o=>o.wg).length");
  // simulasi 10 hari tanpa galat
  await clr();await ev("S.hour=9;for(let i=0;i<180;i++)hourTick()");await clr(60);R.day=await ev('S.day');
  await done(R,{ada:R.di.filter(x=>x[1]).length>=8,lab:/Mang Ujang/.test(R.lab),hi:R.hi>0&&R.hi2===R.hi,menu:R.menu===2,g:R.g1>=R.hi+0.4&&R.g1b===R.g1,ibu:R.ibu===0.42||R.ibu>0.4,minggu:+R.minggu<=2,evs:R.evs==='ujang2,ujang4,ujang6',semua:R.semua,
    kuras:+R.kuras.split(',')[0]>+R.kuras.split(',')[1],petak:+R.petak===850000,panel:R.panel==='12,true,3',lebar:R.lebar<=0,jalan:+R.jalan===1,drop:/Serahkan pesanan/.test(R.dropLab),antar:R.antar[0]>=0.55&&R.antar[1]>0&&R.antar[2]===1,telat:R.telat==='1,0',day:R.day>=45},'WARGA OK');})();
