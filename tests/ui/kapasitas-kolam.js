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
  // Kapasitas per kolam: ikut upgrade, tidak melebihi bila masih ada ruang, ikut aturan jenis per kolam
  const st=base({hour:9,nextOffer:9999,up:{toko:4,resto:3,parkir:2,hotel:2,beton:2},fish:{lele:179,mujair:62,bawal:591,nila:0,mas:0,patin:0,gurame:8,gabus:0,belida:0},
    pf:[{lele:179,mujair:62,bawal:591,nila:0,mas:0,patin:0,gurame:8,gabus:0,belida:0},{},{},{}],pSp:[[],['bawal'],['lele','mujair'],['gurame']]});
  const p=await page(st,0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(80);}};
  await clr();
  const snap=()=>ev("pfEnsure();JSON.stringify(PONDS.map((_,i)=>[pTot(i),pCap(i),S.pond[i]]).slice(0,4))").then(JSON.parse);
  const R={};
  R.capSum=await ev("activePonds().reduce((a,i)=>a+pCap(i),0)===capacity()");R.capMul=+await ev('capMul()');
  R.a=await snap();R.total=+await ev('adults()');
  R.overA=R.a.filter(x=>x[2]===1&&x[0]>x[1]).length;
  // atur kolam 2 khusus nila -> lele/mujair harus pindah ke kolam lain yg mengizinkan & masih muat
  await ev("pspSet(2,['nila'])");R.b=await snap();R.overB=R.b.filter(x=>x[2]===1&&x[0]>x[1]).length;
  R.sumOK=await ev("FK.every(k=>S.pf.reduce((a,p)=>a+p[k],0)===S.fish[k])");
  // kolam 1 berlumpur -> ikannya dipindah
  await ev("S.pond[1]=2;pfEnsure()");R.c=await snap();R.mudEmpty=R.c[1][0]===0;
  // tambah bibit dewasa besar -> diisi ke ruang kosong dulu
  await ev("S.pond[1]=1;S.pSp=[[],[],[],[]];S.fish.nila+=300;pfEnsure()");R.d=await snap();R.overD=R.d.filter(x=>x[2]===1&&x[0]>x[1]).length;
  // prioritas beli: galatama -> kolam khusus jenis -> semua kolam yang memuat
  const setup=`S.unlocked.galatama=1;S.pond=S.pond.map((v,i)=>i<4?1:v);S.pondMode=S.pondMode.map((v,i)=>i===1?'g':'h');S.pSp=[[],[],['nila'],[]];FK.forEach(k=>{S.fish[k]=0;S.pf.forEach(p=>p[k]=0);});`;
  const buy=n=>ev(`S.fish.nila+=${n};pfEnsure();JSON.stringify([0,1,2,3].map(i=>S.pf[i].nila))`).then(JSON.parse);
  await ev(setup);R.cap1=+await ev('pCap(1)');R.cap2=+await ev('pCap(2)');
  R.p1=await buy(100);                       // semua ke galatama
  R.p2=await buy(R.cap1-100+50);             // galatama penuh, 50 ke kolam khusus nila
  R.p3=await buy(R.cap2-50+60);              // khusus penuh, 60 ke kolam campur
  await ev(setup+"S.pSp[1]=['lele'];");R.p4=await buy(40); // galatama khusus lele -> nila ke kolam khusus nila
  await ev(setup);await buy(R.cap1+R.cap2+60);R.d=await snap();
  await p.evaluate(()=>{document.querySelector('#hudDock [data-k=kelola]').click();});await p.waitForTimeout(300);await ev("ksub='kolam';renderPane()");await p.waitForTimeout(300);
  R.chip=await p.evaluate(()=>{const c=[...document.querySelectorAll('.pc-m .chip')].find(e=>/ekor/.test(e.textContent));return c?c.textContent:'';});
  await p.screenshot({path:'kk_'+TG+'.png'});
  console.log(JSON.stringify(R));
  const C={cap:R.capSum&&R.capMul>1,a:R.overA===0,b:R.overB===0,sum:R.sumOK,mud:R.mudEmpty,d:R.overD===0,pr1:R.p1[1]===100&&R.p1[0]+R.p1[2]+R.p1[3]===0,pr2:R.p2[1]===R.cap1&&R.p2[2]===50&&R.p2[0]+R.p2[3]===0,pr3:R.p3[2]===R.cap2&&R.p3[0]+R.p3[3]===60&&R.p3[1]===R.cap1,pr4:R.p4[2]===40&&R.p4[1]===0,chip:new RegExp('/ '+R.d[0][1].toLocaleString('id-ID')).test(R.chip)};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('KAPASITAS',!bad.length?'OK':'FAIL');
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
