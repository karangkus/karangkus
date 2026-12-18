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
  // Kalender desa: 1 pekan = 1 bulan, acara tiap bulan dengan efek nyata
  const R={},p=await page(base({hour:9,nextOffer:9999,money:50000000,day:30}),0);const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(60);}};
  await clr();await ev("CQ.length=0;cardHide();");
  R.d1=await ev('fmtDate(1)');R.d12=await ev('fmtDate(12)');R.d43=await ev('fmtDate(43)');R.d85=await ev('dateOf(85).getFullYear()+"/"+dateOf(85).getMonth()');
  R.n17=+await ev('(()=>{let d=1;while(!(dateOf(d).getMonth()===7&&dateOf(d).getDate()===17))d++;return d;})()');
  // Mudik Lebaran: Maret = pekan ke-9 (hari 57-63), aktif hari 59-62
  const arr=async d=>+await ev("(()=>{S.day="+d+";S.weather='cerah';S.hour=9;S.promoDays=0;return arrivalRate();})()");
  R.mudik=Math.round((await arr(59))/(await arr(58))*100)/100;R.mudikDay=await ev("calEv(59).n+'/'+calOn(59)+'/'+calOn(58)");
  // Panen Raya (April = hari 64-70): pakan lebih murah
  R.pakan=Math.round((+await ev('(()=>{S.day=66;return pakanCost(100);})()'))/(+await ev('(()=>{S.day=75;return pakanCost(100);})()'))*100)/100;
  R.bibit=Math.round((+await ev('(()=>{S.day=72;return bibitCost("nila");})()'))/(+await ev('(()=>{S.day=80;return bibitCost("nila");})()'))*100)/100;
  // Kemarau September: chDay ke awal September (hari 22 -> hari pertama September = 22)
  await clr();await ev("S.path=S.path||'wisata';S.day=14;S.ev.kemarau=0;S.hour=22;QUEUE.length=0");R.sepFirst=await ev('fmtDate(15)');await ev('endDay()');R.kemarau=+await ev('S.ev.kemarau');R.card=await ev("(cardCur&&cardCur.title)||(CQ[0]&&CQ[0].title)||''");
  // Sedekah Bumi (Oktober, k=2): hari 29+2=31 -> permintaan sumbangan
  await ev("CQ.length=0;cardHide();S.day=23;QUEUE.length=0;S.hour=22");await ev('endDay()');R.sedekah=await ev("QUEUE.some(q=>q.ev&&q.ev.id==='cal_sedekah')");await ev("window.__sq=QUEUE.find(q=>q.ev&&q.ev.id==='cal_sedekah');QUEUE.length=0");await clr();await ev('openScene(window.__sq)');await p.waitForTimeout(300);
  R.sedText=await p.evaluate(()=>document.getElementById('dlg').textContent.slice(0,120));
  const rel0=+await ev('DS().rel');await p.evaluate(()=>{const b=[...document.querySelectorAll('#dlgChoices button')].find(x=>/Sumbang/.test(x.textContent));b&&b.click();});await p.waitForTimeout(300);await clr();R.relUp=(+await ev('DS().rel'))-rel0;
  // UI kalender + chip
  await ev("CQ.length=0;cardHide();S.day=60;S.hour=9;openPanel('usaha')");await p.waitForTimeout(400);
  await p.evaluate(()=>{const e=document.querySelector('.calnow');e&&e.scrollIntoView({block:'center'});});await p.waitForTimeout(200);
  R.cells=await p.evaluate(()=>document.querySelectorAll('.calg .calc').length);R.onCell=await p.evaluate(()=>{const c=document.querySelector('.calc.on');return c?c.textContent:'';});
  R.now=await p.evaluate(()=>{const c=document.querySelector('.calnow');return c?c.textContent:'';});
  R.chip=await p.evaluate(()=>document.body.textContent.includes('Mudik Lebaran · '));
  await p.screenshot({path:'kal_'+TG+'.png'});
  console.log(JSON.stringify(R));
  const C={tgl:R.d1==='1 Jul'&&R.d12==='17 Agu'&&R.n17===12&&R.d85==='2027/6',mudik:R.mudik>=1.75&&R.mudik<=1.85&&R.mudikDay==='Mudik Lebaran/true/false',pakan:R.pakan===0.7,bibit:R.bibit===0.8,
    kemarau:R.sepFirst==='1 Sep'&&R.kemarau>=6&&/September/.test(R.card),sedekah:R.sedekah&&/Sedekah Bumi/.test(R.sedText)&&R.relUp>=5,ui:R.cells===12&&/Mar/.test(R.onCell)&&/Berlangsung/.test(R.now)&&R.chip};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('KALENDER',bad.length?'FAIL':'OK');console.log('ERRS',JSON.stringify(errs));await b.close();})();
