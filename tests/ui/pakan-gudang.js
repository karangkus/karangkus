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
  // Gudang pakan: kapasitas ikut jumlah kolam aktif, tombol paket tidak dikunci (diisi sampai penuh)
  const R={},p=await page(base({hour:9,nextOffer:9999,money:50000000,pakan:100}),0);const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  for(let i=0;i<10;i++){await p.evaluate(()=>{const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(80);}
  await ev("CQ.length=0;cardHide();");
  R.cap4g=+await ev('pakanCap()');await ev("S.built.gudang=false");R.cap4=+await ev('pakanCap()');
  await ev("S.pond[4]=1;S.pond[5]=1");R.cap6=+await ev('pakanCap()');await ev("S.pond[4]=0;S.pond[5]=0;S.pond[3]=0;S.pond[2]=0");R.cap2=+await ev('pakanCap()');await ev("S.pond[3]=1;S.pond[2]=1;S.built.gudang=true");
  const cap=R.cap4g;await ev("S.pakan="+(cap-60)+";openPanel('kelola');ksub='air';renderPane()");await p.waitForTimeout(400);
  const lbl=()=>p.evaluate(()=>[...document.querySelectorAll('[data-act=pakan]')].map(b=>({kg:b.dataset.arg,dis:b.disabled,t:b.textContent.trim()})));
  R.btns=await lbl();
  const m0=+await ev('S.money'),c250=+await ev('pakanCost(250)');
  await p.evaluate(()=>{const b=document.querySelector('[data-act=pakan][data-arg="250"]');b.scrollIntoView();b.click();});await p.waitForTimeout(400);
  R.after=+await ev('S.pakan');R.paid=m0-(+await ev('S.money'));R.expect=Math.round(c250*60/250);
  R.btnsFull=await lbl();
  await p.screenshot({path:'pakan_'+TG+'.png'});
  console.log(JSON.stringify(R));
  const C={cap:R.cap4===600&&R.cap6===900&&R.cap2===400&&R.cap4g===960,label:R.btns.some(b=>b.kg==='250'&&!b.dis&&/Isi 60 kg/.test(b.t))&&R.btns.some(b=>b.kg==='50'&&!b.dis&&/^50 kg/.test(b.t)),
    fill:R.after===cap&&Math.abs(R.paid-R.expect)<=1000&&R.paid<c250,full:R.btnsFull.every(b=>b.dis&&/penuh/i.test(b.t))};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('PAKAN',bad.length?'FAIL':'OK');console.log('ERRS',JSON.stringify(errs));await b.close();})();
