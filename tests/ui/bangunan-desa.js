const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
const MOB=process.env.MOB==="1";const VP=MOB?{width:390,height:844}:{width:1440,height:860};const TG=MOB?"m":"d";
const SC=['intro','dedi','warung','aerator','nila','saung','rara','rival','rivalEnd','kemarau','hujan','maling','ujang','bumdes','kota','resto','hotel','bencana1','lombaIdea','lombaWin','mujair','bawal','sop','pijah','patin','galatama','lampu','gabus','gudang','akuarium','surya','belida'];
const EV=['pinjam','banjir','penyakit','protes','rombongan','tengkulak','vlogger','aerator','ngecrek','monster','kolektor','rumor','perang','gelap','katering','loyal'];
const ALL=['nila','mujair','bawal','mas','patin','gurame','gabus','belida','saung','toko','deko','resto','parkir','petak','hotel','kolam2','promo','lomba','galatama','warung','aerator','aerator2','joran','karyawan','sop','member','hatchery','bioflok','lampu','gudang','akuarium','surya'];
function base(extra){const seen={};SC.forEach(k=>seen[k]=1);const evLast={};EV.forEach(k=>evLast[k]=30);const un={};ALL.forEach(k=>un[k]=1);
  return Object.assign({v:5,diff:'normal',day:30,hour:6,money:80000000,rep:4.2,water:85,pakan:60,price:25000,ph:7.0,
  fish:{lele:200,mujair:100,bawal:60,nila:200,mas:200,patin:120,gurame:150,gabus:40,belida:10},pond:[1,1,1,1,0,0,0,0,0,0],petak:1,up:{toko:4,resto:3,parkir:2,hotel:2},
  built:{warung:true,aerator:true,aerator2:true,saung:true,joran:true,karyawan:true,lampu:true,hatchery:true,bioflok:true,gudang:true,akuarium:true,surya:true},
  unlocked:un,deco:{gapura:true,pohon:true,jembatan:true,papan:true},signName:'MANCING MANIA CIKALONG',pondMode:['h','g','h','g','h','h','h','h','h','h'],night:true,member:true,
  gudang:{dedak:20,daun:10,maggot:10,umpan:5},hof:[{t:'gurame',kg:9.1,d:20},{t:'patin',kg:11.2,d:25}],
  ach:{buka:1,rawat:1,strike:1,juragan:1,dikenal:1,ramai:1,nila:1,pengusaha:1,kembar:1,favorit:1,lima:1,sibuk:1,juara:1,andal:1,babon:1,resort:1},
  story:{seen,flags:{}},stats:{visitors:900,maxPonds:4},nextOffer:999,evLast,dis:{next:999,plan:null}},extra||{});}
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const errs=[];
async function page(state,speed){const p=await b.newPage({viewport:VP,hasTouch:TG!=='d',isMobile:TG!=='d'});
  await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url();const f=u.includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
  await p.route('https://fonts.**',r=>r.abort());
  p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.addInitScript(()=>{window.claude={hot:{snapshot(fn){window.__snap=fn;},ready(cb){window.__ready=cb;}}};});
  await p.goto('file://'+D+'/t22.html');await p.waitForTimeout(500);
  await p.evaluate(([s,sp])=>window.__ready({state:s,speed:sp}),[state,speed]);return p;}
  const DB=['mck','possiaga','lumbung','asap','lapak','terapi','homestay','panggung'];
  const R={},p=await page(base({hour:9,nextOffer:9999,money:90000000}),0);const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<16;i++){await p.evaluate(()=>{const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(60);}};
  await clr();await ev("CQ.length=0;cardHide();QUEUE.length=0;S.racunNext=999;S.dis.next=999");
  // 1. terkunci sebelum syarat, lalu buka lewat penghargaan lama (migrasi)
  await ev(JSON.stringify(DB)+".forEach(k=>delete S.unlocked[k]);openPanel('bangun')");await p.waitForTimeout(300);R.locked=await p.evaluate(()=>document.querySelectorAll('#secDesaB .item.locked').length);
  await ev("closePanel();"+JSON.stringify(DB)+".forEach(k=>S.unlocked[k]=true)");
  // 2. bangun lewat tombol: langsung proyek di kavling bawaan
  await ev("openPanel('bangun')");await p.waitForTimeout(300);R.btns=await p.evaluate(()=>[...document.querySelectorAll('#secDesaB [data-act=up]')].map(b=>b.dataset.arg).join(','));
  const m0=+await ev('S.money');await p.evaluate(()=>{const b=document.querySelector('#secDesaB [data-act=up][data-arg=mck]');b.scrollIntoView({block:'center'});b.click();});await p.waitForTimeout(300);R.placing=await ev('placing&&placing.k');await p.screenshot({path:'bd_'+TG+'_pilih.png'});await ev("placeAt('L51')");await p.waitForTimeout(300);
  R.proj=await ev("!!projOf('up','mck')");R.paid=m0-(+await ev('S.money'));R.slot=await ev("slotOf('mck')");
  // 3. semua jadi level 1 -> model 3D tampil di kavling, kavling terisi
  await ev("S.proj=[];"+JSON.stringify(DB)+".forEach(k=>S.up[k]=1);LOCC={};G3.syncBuilt()");await p.waitForTimeout(300);
  R.vis=await p.evaluate(D=>D.filter(k=>__G3.bVis(k)).length,DB);
  R.slots=await ev("new Set("+JSON.stringify(DB)+".map(slotOf)).size");R.clash=await ev("MOV.filter(k=>occupies(k)).map(slotOf).length-new Set(MOV.filter(k=>occupies(k)).map(slotOf)).size");
  await ev("closePanel();G3.focusTo(10,37)");await p.waitForTimeout(800);await p.screenshot({path:'bd_'+TG+'_kavling.png'});
  // 4. efek
  R.pakan=await ev("const a=pakanCost(50);S.up.lumbung=0;const b=pakanCost(50);S.up.lumbung=1;Math.round(a/b*100)");
  R.gr=+await ev("DS().rel=60;grN()");R.boost=+await ev("calBoost(2)");
  R.arr=await ev("const a=arrivalRate?1:0;a");
  const f0=+await ev('adults()');await ev("S.today.closed=false;S.day=34;S.log=[];desaBld()");R.fishUsed=f0-(+await ev('adults()'));
  R.log=await ev("(S.log[0]&&(S.log[0].t||S.log[0].msg||S.log[0]))||''");R.log=typeof R.log==='string'?R.log:JSON.stringify(R.log);R.earn=await ev("desaEarn()");
  // 5. panel level 2 tampil + screenshot
  await ev("S.plv=20;openPanel('bangun')");await p.waitForTimeout(300);R.lv2=await p.evaluate(()=>document.querySelectorAll('#secDesaB [data-act=up]').length);
  await p.evaluate(()=>document.getElementById('secDesaB').scrollIntoView({block:'start'}));await p.waitForTimeout(200);await p.screenshot({path:'bd_'+TG+'_panel.png'});
  console.log(JSON.stringify(R));
  const C={locked:R.locked===8,tombol:R.btns.split(',').length===8,proyek:R.placing==='mck'&&R.proj&&R.paid>0&&R.slot==='L51',model:R.vis===8&&R.slots===8&&R.clash===0,
    pakan:R.pakan===92,gotong:R.gr===9,panggung:R.boost===2.3,harian:R.fishUsed>0&&/Usaha desa/.test(R.log)&&/Pondok Ikan Asap/.test(R.earn),lv2:R.lv2===8};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('BANGUNAN',bad.length?'FAIL':'OK');console.log('ERRS',JSON.stringify(errs));await b.close();})();
