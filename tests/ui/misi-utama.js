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
  // Tab dibuka bertahap, misi utama per arah usaha, kartu pop-up, ekonomi per tingkat
  const R={},p=await page(base({hour:9,nextOffer:9999}),0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<20;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;if(window.__dbg)__dbg.ev('if(zedOpen)closeZed()');['pro','title'].forEach(id=>{const e=document.getElementById(id);if(e)e.hidden=true;});const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(60);}};
  const dockVis=()=>p.evaluate(()=>[...document.querySelectorAll('#hudDock .dk')].filter(b=>!b.hidden&&b.offsetParent).map(b=>b.dataset.k).join(','));
  const cards=()=>ev("JSON.stringify((cardCur?[cardCur.title]:[]).concat(CQ.map(c=>c.title)))").then(JSON.parse);
  // A. save lama (tanpa S.tabs): semua tab terbuka
  await clr();R.oldDock=await dockVis();
  // B. main baru: hanya Kelola
  await ev("newGame('normal',false);inTitle=false;running=true");await clr();await p.waitForTimeout(300);
  R.newDock=await dockVis();
  await ev("openPanel('kelola');ksub='kolam';renderPane()");await p.waitForTimeout(200);
  R.sub=await p.evaluate(()=>[...document.querySelectorAll('[data-act=ksub]')].map(b=>b.dataset.arg).join(','));
  await ev("closePanel()");
  await ev("dlgLast=-1e9;S.day=4;tabSync()");/* lewati jeda antar pemberitahuan */await p.waitForTimeout(1200);R.d4Dock=await dockVis();R.d4Cards=await cards();
  R.newBadge=await p.evaluate(()=>!!document.querySelector('#hudDock .dk.nw[data-k=bangun]'));
  R.cardShown=await p.evaluate(()=>{const e=document.getElementById('mcard');return e&&!e.hidden?e.textContent:'';});
  await p.screenshot({path:'mu_card_'+TG+'.png'});
  await p.evaluate(()=>{const g=document.querySelector('#mcard .mc-go');g&&g.click();});await p.waitForTimeout(300);
  R.cardGo=await ev("pnlOpen+':'+tab");
  await ev("closePanel();CQ.length=0;cardHide();S.day=6;tabSync()");R.d6Dock=await dockVis();
  // C. misi utama (save lama hari 30)
  await ev("S=merge("+JSON.stringify(JSON.stringify(base({hour:9,nextOffer:9999,path:null})))+".length?JSON.parse("+JSON.stringify(JSON.stringify(base({hour:9,nextOffer:9999,path:null})))+"):{});CQ.length=0;cardHide();hudUpdate()");
  R.noteNoPath=await p.evaluate(()=>document.getElementById('hudNote').textContent);
  await ev("pathPick('juragan')");R.pickCards=await cards();
  const m0=+await ev('S.money');
  await ev("S.stats.orders=5;pfEnsure();S.pSp[2]=['nila'];pmCheck()");
  R.pm=+await ev('S.pm.juragan');R.gain=+await ev('S.money')-m0;R.stageCards=await cards();
  await ev("S.stats.orders=9;hudUpdate()");R.note=await p.evaluate(()=>document.getElementById('hudNote').textContent);
  await ev("CQ.length=0;cardHide();openPanel('misi')");await p.waitForTimeout(300);
  R.pmc=await p.evaluate(()=>document.querySelectorAll('.pmc').length);R.pmOn=await p.evaluate(()=>{const e=document.querySelector('.pmc.on li.cur');return e?e.textContent:'';});
  await p.screenshot({path:'mu_misi_'+TG+'.png'});
  await ev("closePanel()");
  // D. misi biasa selesai -> kartu dengan misi berikutnya
  await ev("CQ.length=0;cardHide();delete S.ach.andal;S.stats.contractsDone=5;checkAch()");R.achCards=await cards();
  // E. ekonomi: jual ikan dan pajak harian
  R.sellR=+await ev("(()=>{S.diff='sulit';const a=sellValue(100);S.diff='normal';const b=sellValue(100);return (a/b).toFixed(2);})()");
  const tax=async d=>+await ev(`(()=>{S.diff='${d}';S.today.income=2000000;S.today.gift=0;S.fin.exp.pajak=0;try{endDay();}catch(e){return -1;}const L=S.taxLast||{};return (S.fin.exp.pajak||0)===L.t&&L.t===kRound(L.b*L.r)?L.r:-2;})()`);
  R.tax={santai:await tax('santai'),normal:await tax('normal'),sulit:await tax('sulit')};
  console.log(JSON.stringify(R));
  const C={old:R.oldDock.split(',').length===7,newOnly:R.newDock==='kelola',sub:!/promo|tantang/.test(R.sub),d4:R.d4Dock==='kelola,bangun,uang,misi,cerita,catatan',d4cards:R.d4Cards.filter(t=>/Baru terbuka/.test(t)).length===1&&/Misi.*Catatan.*Cerita.*Upgrade.*Keuangan/.test(R.d4Cards.find(t=>/Baru terbuka/.test(t))||''),badge:R.newBadge,shown:/Baru terbuka/.test(R.cardShown),go:/^true:/.test(R.cardGo),d6:R.d6Dock.split(',').length===7,
    noPath:/Misi utama/.test(R.noteNoPath)&&/Pilih arah usaha/.test(R.noteNoPath),pick:R.pickCards.some(t=>/Misi utama: Pemasok Desa/.test(t)),pm:R.pm===1&&R.gain>=1e6,stage:R.stageCards.some(t=>/Tahap 1 selesai/.test(t)),note:/Langganan Pasar/.test(R.note)&&/Tahap 2\/4/.test(R.note),
    tab:R.pmc===4&&/Langganan Pasar/.test(R.pmOn),ach:R.achCards.some(t=>/Misi selesai: Bisa Diandalkan/.test(t)),sell:R.sellR===0.85,tax:R.tax.santai===0&&R.tax.normal===0.1&&R.tax.sulit===0.22};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('MISIUTAMA',!bad.length?'OK':'FAIL');
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
