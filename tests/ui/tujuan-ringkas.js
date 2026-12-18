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
  // Catatan HUD ramping: 1 blok utama + permintaan + maks. 2 baris ringkas; tugas harian tidak dobel
  const R={},p=await page(base({hour:9,nextOffer:9999,path:'juragan'}),0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(60);}};
  await clr();
  const shape=()=>p.evaluate(()=>{const n=document.getElementById('hudNote');return {h:Math.round(n.getBoundingClientRect().height),vh:innerHeight,npm:n.querySelectorAll('.npm').length,ndm:n.querySelectorAll('.ndm').length,nr:n.querySelectorAll('.nr').length,txt:n.textContent};});
  // keadaan terpadat: arah dipilih + permintaan + target pekan + tantangan berjalan
  await ev("S.pm={juragan:1};CQ.length=0;cardHide();const p0=DM_POOL.find(x=>x.who==='kades'&&x.k==='sambut');const m=p0.mk();S.dm=Object.assign({day:S.day,who:'kades',k:'sambut',done:false},m);S.dm.b=0;wtEnsure();S.contract={title:'Pesanan katering 50 ekor',text:'x',kind:'catch',goal:50,start:0,deadline:S.day+3,reward:500000};HUD.note='';hudUpdate()");
  await p.waitForTimeout(200);R.full=await shape();await p.screenshot({path:'tr_'+TG+'_full.png'});
  // tanpa arah usaha: misi berikutnya jadi blok utama + baris arah usaha
  await ev("S.path=null;S.contract=null;HUD.note='';hudUpdate()");R.noPath=await shape();
  // tugas harian: permintaan 'sambut' menggantikan tugas 'Sambut' generik
  R.daily=await p.evaluate(()=>[...document.querySelectorAll('#hudDaily .dq span')].map(e=>e.textContent));
  await ev("const p1=DM_POOL.find(x=>x.who==='ujang'&&x.k==='layani');const m=p1.mk();S.dm=Object.assign({day:S.day,who:'ujang',k:'layani',done:false},m);S.dm.b=S.stats.served||0;HUD.daily='';hudUpdate()");
  R.daily2=await p.evaluate(()=>[...document.querySelectorAll('#hudDaily .dq span')].map(e=>e.textContent));
  console.log(JSON.stringify(R));
  const sambut=R.daily.filter(t=>/^Sambut/.test(t)).length,lay=R.daily2.filter(t=>/^Layani/.test(t)).length;
  const C={blocks:R.full.npm===1&&R.full.ndm===1&&R.full.nr===2,ctr:/Pesanan katering/.test(R.full.txt)&&/Target pekan/.test(R.full.txt),noAch:!/Misi:/.test(R.full.txt),
    tall:R.full.h<=(TG==='d'?420:360),noPath:R.noPath.npm===0&&/Misi berikutnya/.test(R.noPath.txt)&&/Pilih arah usaha/.test(R.noPath.txt)&&R.noPath.nr===2,
    dedupe:sambut===1&&lay===1&&R.daily.length===3&&R.daily2.length===3};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('RINGKAS',!bad.length?'OK':'FAIL');
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
