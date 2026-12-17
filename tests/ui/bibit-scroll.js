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
  // Beli bibit berulang kali di tab Ikan: posisi scroll dan tinggi panel tidak boleh melompat.
  const p=await page(base({hour:10,nextOffer:9999,money:900000000,fish:{lele:20,mujair:10,bawal:0,nila:40,mas:20,patin:10,gurame:10,gabus:0,belida:0},batches:[]}),0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(100);}
  await p.evaluate(()=>document.querySelector('#hudDock [data-k=kelola]').click());await p.waitForTimeout(300);
  await ev("ksub='ikan';renderPane()");await p.waitForTimeout(300);
  // gulir sampai tombol bibit Nila terlihat di tengah
  await p.evaluate(()=>{const b=document.querySelector('#pane [data-act=bibit][data-arg=nila]');b.scrollIntoView({block:'center'});});await p.waitForTimeout(300);
  const m=async()=>JSON.parse(await p.evaluate(()=>{const pn=document.getElementById('pane'),b=document.querySelector('#pane [data-act=bibit][data-arg=nila]');return JSON.stringify({st:Math.round(pn.scrollTop),sh:pn.scrollHeight,by:Math.round(b.getBoundingClientRect().top),g:(document.getElementById('fg-nila')||{}).textContent});}));
  const m0=await m();const rows=[m0];
  for(let i=0;i<5;i++){await p.evaluate(()=>document.querySelector('#pane [data-act=bibit][data-arg=nila]').click());await p.waitForTimeout(350);rows.push(await m());}
  rows.forEach(r=>console.log(JSON.stringify(r)));
  const maxDy=Math.max(...rows.map(r=>Math.abs(r.by-m0.by))),maxDh=Math.max(...rows.map(r=>Math.abs(r.sh-m0.sh)));
  const batches=+(await ev('S.batches.filter(b=>b.type==="nila").length'));
  await p.screenshot({path:'bs_'+TG+'.png'});
  console.log('SCROLL',maxDy<=4&&maxDh<=40&&batches>=2&&/250 bibit/.test(rows[rows.length-1].g)&&/siap/.test(rows[rows.length-1].g)?'OK':'FAIL','geser tombol',maxDy,'px, ubah tinggi',maxDh,'px, gelombang',batches);
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
