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
  // Pagar kolam modern tidak saling tembus; target pekan pendapatan tidak melonjak
  const R={},p=await page(base({hour:9,nextOffer:9999,up:{toko:4,resto:3,parkir:2,hotel:2,beton:3},petak:2,pond:[1,1,1,1,1,1,0,0,0,0]}),0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(60);}};
  await clr();await ev("G3.syncBuilt()");await p.waitForTimeout(300);
  // cek: tiang pagar kolam i tidak ada di dalam cincin pagar kolam lain yang aktif
  const check=async()=>JSON.parse(await ev(`(()=>{const info=__G3.railInfo(),act=PONDS.map((_,i)=>i).filter(i=>info[i]);let bad=0,posts=0,cut=0,vis=0;
    act.forEach(i=>{const r=info[i];posts+=r.pts.length;cut+=r.cut;if(r.vis)vis++;r.pts.forEach(([x,z])=>{act.forEach(j=>{if(j!==i&&pondIn(PONDS[j],x,z,2.9))bad++;});});});return JSON.stringify({act:act.length,bad,posts,cut,vis});})()`));
  R.a=await check();
  // geser kolam 3 mendekat ke kolam 2 -> pagar dibangun ulang, tetap tidak tembus
  await ev("S.pondLay=S.pondLay||[];S.pondLay[3]={x:38,z:-1,sh:'bulat',sz:'M',mc:1};applyLay();G3.syncBuilt()");await p.waitForTimeout(300);R.b=await check();
  await ev("G3.focusTo(33,0)");await p.waitForTimeout(800);await p.screenshot({path:'pg_'+TG+'.png'});
  // beton belum level 3: pagar tidak tampil
  await ev("S.up.beton=2;G3.syncBuilt()");R.c=await check();await ev("S.up.beton=3;G3.syncBuilt()");
  // target pekan: median, bukan lonjakan
  R.goal=+await ev(`(()=>{S.day=64;S.wkIncH=[100e6,110e6,1500e6,105e6];for(let k=0;k<200;k++){S.wt=null;wtNew();if(S.wt.k==='inc')return S.wt.goal;}return -1;})()`);
  // hari tutup mengurangi target
  R.cl=await ev(`(()=>{S.wt={w:10,k:'inc',goal:700e6,inc:0,cl:2,fix:1,fails:0,okN:0};const g=wtGoal(S.wt),t=wtProg(S.wt).text;return JSON.stringify([g,t]);})()`).then(JSON.parse);
  // pengaman save lama
  R.fix=+await ev(`(()=>{S.stats.income=3e9;S.day=64;S.wt={w:10,k:'inc',goal:1648e6,inc:0,fails:2,okN:0};wtEnsure();return S.wt.goal;})()`);
  // jarak judul catatan
  await ev("HUD.note='';hudUpdate()");R.gap=await p.evaluate(()=>{const n=document.querySelector('#hudNote .nh');return n?getComputedStyle(n).columnGap:'';});
  console.log(JSON.stringify(R));
  R.lamp=JSON.parse(await ev('JSON.stringify(__G3.lampInfo())'));console.log('LAMP',JSON.stringify(R.lamp));
  const C={lamp:R.lamp&&R.lamp.bad===0&&R.lamp.hid>0,a:R.a.act===6&&R.a.bad===0&&R.a.cut>0&&R.a.vis===6&&R.a.posts>100,b:R.b.bad===0,hide:R.c.vis===0,goal:R.goal>0&&R.goal<200e6,cl:R.cl[0]===500e6&&/hari tutup/.test(R.cl[1]),fix:R.fix<=721875000,gap:R.gap==='10px'};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('PAGAR',!bad.length?'OK':'FAIL');
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
