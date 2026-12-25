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
  // C+D: target pekan (risiko kalah) + arah usaha (pilihan saling mengecualikan)
  const st=base({day:12,hour:9,nextOffer:9999,orders:[],money:30000000});
  const p=await page(st,0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(80);}};
  await clr();await ev('updateUI()');await p.waitForTimeout(400);
  const R={};
  R.note=await p.evaluate(()=>{const n=document.querySelector('#hudNote .nwk');return n?n.textContent:'';});await p.screenshot({path:'at_'+TG+'_target.png'});
  R.wt=JSON.parse(await ev('JSON.stringify({k:S.wt.k,goal:S.wt.goal,w:S.wt.w})'));
  // tawaran arah usaha
  await ev('pathOffer()');R.offer=await ev("S.pathAsk===S.day+5&&(QUEUE.some(q=>q.ev&&q.ev.id==='arah')||!document.getElementById('dlg').hidden)");await ev("QUEUE.length=0");for(let i=0;i<5;i++){await p.evaluate(()=>{const d=document.getElementById('dlg');if(d.hidden)return;const bs=document.querySelectorAll('#dlgChoices:not([hidden]) button');const c=bs.length?bs[bs.length-1]:document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(100);}await ev("S.path=null");
  await p.evaluate(()=>{document.querySelector('#hudDock [data-k=usaha]').click();});await p.waitForTimeout(400);
  R.cards=await p.evaluate(()=>document.querySelectorAll('.pathc').length);
  const a0=+await ev('arrivalRate()'),l0=+await ev('lombaCost()');
  await p.evaluate(()=>{const b=document.querySelector('[data-act=path][data-arg=wisata]');b.scrollIntoView();b.click();});await p.waitForTimeout(400);
  R.path=await ev('S.path');R.arrUp=(+await ev('arrivalRate()'))>a0*1.15;R.onCard=await p.evaluate(()=>document.querySelectorAll('.pathc.on').length);
  await p.evaluate(()=>{document.querySelector('.paths').scrollIntoView();});await p.screenshot({path:'at_'+TG+'_arah.png'});
  const m0=+await ev('S.money'),r0=+await ev('S.rep');
  await p.evaluate(()=>{const b=document.querySelector('[data-act=path][data-arg=galatama]');b.click();});await p.waitForTimeout(400);
  R.switched=await ev('S.path');R.switchCost=m0-(+await ev('S.money'));R.repDrop=r0-(+await ev('S.rep'));R.lombaCheap=(+await ev('lombaCost()'))<l0;
  await ev('closePanel()');
  // target berhasil
  await ev("S.wt={...S.wt,k:'serve',goal:3,s0:(S.stats.served||0)-3,fails:1}");const m1=+await ev('S.money');await ev('wtEval()');await clr();
  R.okPaid=(+await ev('S.money'))>m1;R.okFails=+await ev('S.wt.fails');R.newWt=await ev('!!S.wt&&!S.wt.done');
  // gagal tiga kali (normal) -> diambil alih
  // Normal: gagal 3x -> teguran keras, tidak kalah
  const rp0=+await ev('S.rep');
  for(let i=0;i<3;i++){await ev("S.wt.k='serve';S.wt.goal=999;wtEval()");await clr();}
  R.normLost=await ev('S.lost||null');R.tegur=+await ev('S.stats.wtTegur||0');R.tegurRep=Math.round((rp0-(+await ev('S.rep')))*100)/100;R.failsReset=+await ev('S.wt.fails');
  // Sulit: gagal 3x -> diambil alih
  await ev("S.diff='sulit'");
  for(let i=0;i<3;i++){await ev("S.wt.k='serve';S.wt.goal=999;wtEval()");await clr();}
  R.lost=await ev('S.lost');await p.screenshot({path:'at_'+TG+'_kalah.png'});
  console.log(JSON.stringify(R,null,1));
  const C={note:/Target pekan/.test(R.note),offer:R.offer,cards:R.cards===4,pick:R.path==='wisata'&&R.arrUp&&R.onCard===1,sw:R.switched==='galatama'&&R.switchCost>=10000000&&R.repDrop>0.25&&R.lombaCheap,ok:R.okPaid&&R.okFails===0&&R.newWt,lose:R.lost==='target',tegur:!R.normLost&&R.tegur===1&&R.tegurRep>=0.6&&R.failsReset===0};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('ARAH',!bad.length?'OK':'FAIL');
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
