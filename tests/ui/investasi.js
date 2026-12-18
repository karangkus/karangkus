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
  // Investasi besar: akuisisi pesaing, turnamen provinsi, dana desa
  const R={},p=await page(base({hour:9,nextOffer:9999,money:900000000,rep:4.2}),0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(60);}};
  const click=async(sel)=>{await p.evaluate(s=>{const b=document.querySelector(s);b.scrollIntoView();b.click();},sel);await p.waitForTimeout(300);};
  await clr();await ev("CQ.length=0;cardHide();rivInit();openPanel('usaha')");await p.waitForTimeout(400);
  R.cards=await p.evaluate(()=>document.querySelectorAll('.inv .invc').length);
  // A. akuisisi pesaing 0
  const c0=+await ev('acqCost(0)'),m0=+await ev('S.money');await click('[data-act=acq][data-arg="0"]');
  R.acq={own:await ev('rivOwn(0)'),paid:m0-(+await ev('S.money')),c0,daily:+await ev('cabangDaily()')};
  R.moves=JSON.parse(await ev("(()=>{const a=[];for(let k=0;k<40;k++){S.rivalFx=null;QUEUE.length=0;rivalMove();a.push(S.rivalFx?S.rivalFx.r:-1);}S.rivalFx=null;QUEUE.length=0;return JSON.stringify(a);})()"));
  R.rank=+await ev("(()=>{S.wk=S.wk||{v:300,sat:50,n:80};rivalWeek();QUEUE.length=0;return S.rank.list.length;})()");
  // pendapatan cabang tercatat di akhir hari
  R.cab=+await ev("(()=>{S.fin.inc.cabang=0;try{endDay();}catch(e){return -1;}return S.fin.inc.cabang||0;})()");
  await clr();await ev("CQ.length=0;cardHide();S.hour=9;openPanel('usaha')");await p.waitForTimeout(300);
  // B. turnamen provinsi
  const base0=+await ev("(()=>{S.provUntil=0;return arrivalRate();})()");
  await click('[data-act=prov]');R.prov={until:+await ev('S.provUntil-S.day'),ratio:Math.round((+await ev('arrivalRate()'))/base0*100)/100,next:+await ev('S.provNext-S.day')};
  R.provTag=await p.evaluate(()=>{const c=[...document.querySelectorAll('.inv .invc')][1];return c?c.textContent:'';});
  R.chip=await p.evaluate(()=>document.body.textContent.includes('Turnamen provinsi'));
  // C. dana desa
  const r0=+await ev('S.rep');await click('[data-act=dana]');R.dana={lv:+await ev('S.dana'),rep:Math.round((+await ev('S.rep')-r0)*100)/100,title:await ev('S.danaTitle')};
  await p.screenshot({path:'inv_'+TG+'.png'});
  // D. belum terbuka di awal
  await ev("closePanel();S.day=10;S.money=1000000;openPanel('usaha')");await p.waitForTimeout(300);R.locked=await p.evaluate(()=>{const s=document.querySelector('.inv');return s?{btn:s.querySelectorAll('[data-act=acq]').length,t:s.textContent}:null;});
  console.log(JSON.stringify(R));
  const C={cards:R.cards===3,acq:R.acq.own&&R.acq.paid===R.acq.c0&&R.acq.daily>0,moves:!R.moves.includes(0)&&R.moves.some(x=>x>0),rank:R.rank===3,cab:R.cab>0,
    prov:R.prov.until===3&&Math.abs(R.prov.ratio-1.7)<0.05&&R.prov.next===14&&/Berlangsung/.test(R.provTag)&&R.chip,dana:R.dana.lv===1&&R.dana.rep===0.1&&R.dana.title==='Donatur Desa',locked:R.locked&&R.locked.btn===0&&/hari ke-30/.test(R.locked.t)};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('INVESTASI',!bad.length?'OK':'FAIL');
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
