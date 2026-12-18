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
  // Peran tokoh Tahap B: sepeda + bel, antar pesanan sendiri, pandu lomba
  const st=base({hour:9,nextOffer:9999,money:50000000,orders:[],ordSeq:100});
  const p=await page(st,0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.querySelector('#dlgChoices:not([hidden]) button')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(80);}};
  await clr();
  await p.evaluate(()=>{__G3.setFollow(true);});await p.waitForTimeout(300);
  const lab=()=>p.evaluate(()=>{const b=document.getElementById('heroAct');return b.hidden?'':b.textContent;});
  const chip=()=>p.evaluate(()=>{const c=document.getElementById('rondaChip');return c.hidden?'':c.textContent;});
  const go=async(x,z,ms)=>{await p.evaluate(([x,z])=>__G3.focusTo(x,z),[x,z]);await p.waitForTimeout(ms||2500);};
  const act=async(ms)=>{await p.evaluate(()=>document.getElementById('heroAct').click());await p.waitForTimeout(ms);};
  const tant=async()=>{await p.evaluate(()=>{document.querySelector('#hudDock [data-k=kelola]').click();});await p.waitForTimeout(300);await ev("ksub='tantang';renderPane()");await p.waitForTimeout(300);};
  const close=()=>ev('closePanel()');
  const R={};
  R.btnHidden0=await p.evaluate(()=>document.getElementById('bikeBtn').hidden);
  // 1. beli sepeda
  await p.evaluate(()=>{document.querySelector('#hudDock [data-k=usaha]').click();});await p.waitForTimeout(400);R.buyBtn=await p.evaluate(()=>!!document.querySelector('[data-act=bikebuy]'));const m0=+await ev('S.money');
  await p.evaluate(()=>{const b=document.querySelector('[data-act=bikebuy]');b.scrollIntoView();b.click();});await p.waitForTimeout(400);R.bike=await ev('S.bike===1');R.bikeCost=m0-(+await ev('S.money'));await close();await p.waitForTimeout(400);
  R.btnShown=await p.evaluate(()=>!document.getElementById('bikeBtn').hidden);
  // 2. kecepatan jalan vs sepeda
  const run=async()=>{await go(-30,17.8,600);await p.evaluate(()=>__G3.walkTo(40,17.8));await p.waitForTimeout(1500);return +await ev('G3.heroCtx().x');};
  // ukur jalan kaki vs sepeda berpasangan; diulang (maks 3×) karena jarak per detik ikut turun saat CPU sibuk
  for(let k=0;k<3;k++){if(await ev('S.riding===1')){await p.evaluate(()=>document.getElementById('bikeBtn').click());await p.waitForTimeout(300);}
    R.walkX=await run();await p.evaluate(()=>document.getElementById('bikeBtn').click());await p.waitForTimeout(300);if(k===0)R.riding=await ev('S.riding===1&&G3.ride()');
    R.rideX=await run();R.tries=k+1;if((R.rideX+30)>(R.walkX+30)*1.5)break;}await p.screenshot({path:'tb_'+TG+'_sepeda.png'});
  // 3. bel: datangkan pemancing lalu bunyikan bel
  await ev('speed=1;for(let i=0;i<10;i++)arrive()');await p.waitForTimeout(800);await ev('V.forEach(v=>{if(v.g3&&v.g3.path)v.g3.d=v.g3.path.L-0.01;})');await p.waitForTimeout(1500);await ev('speed=0');
  const vs=JSON.parse(await ev('JSON.stringify(V.filter(v=>v.seated&&v.g3).map(v=>[v.g3.g.position.x,v.g3.g.position.z]))'));R.seated=vs.length;
  let best=null,bn=0;vs.forEach(a=>{const n=vs.filter(b=>Math.hypot(a[0]-b[0],a[1]-b[1])<7).length;if(n>bn){bn=n;best=a;}});
  if(best){await go(best[0]+1.5,best[1]+1.5,1200);}R.bellLabel=await lab();await p.screenshot({path:'tb_'+TG+'_bel.png'});
  const hi0=+await ev('V.filter(v=>v.hi).length');if(/bel/.test(R.bellLabel))await act(500);R.greeted=(+await ev('V.filter(v=>v.hi).length'))-hi0;R.bellAgain=/bel/.test(await lab());
  // 4. antar pesanan sendiri
  await ev("S.orders.push({id:501,w:'Hotel di kota',ic:'🏨',t:'nila',kg:10,days:3,pay:2000000,st:'on',due:S.day+3});S.orders.push({id:502,w:'Pengepul ikan',ic:'🚚',t:'mas',kg:10,days:3,pay:1500000,st:'on',due:S.day+3})");
  await tant();R.selfBtn=await p.evaluate(()=>document.querySelectorAll('[data-act=ordself]').length);const f0=+await ev('S.fish.nila');
  await p.evaluate(()=>{const b=document.querySelector('[data-act=ordself][data-arg="501"]');b.scrollIntoView();b.click();});await p.waitForTimeout(500);
  R.antar=await ev("S.orders.find(o=>o.id===501).st==='antar'");R.fishTaken=f0-(+await ev('S.fish.nila'));R.panelClosed=await ev('!pnlOpen');R.chipAntar=await chip();
  await tant();R.busyDisabled=await p.evaluate(()=>{const b=document.querySelector('[data-act=ordself][data-arg="502"]');return !!(b&&b.disabled);});await close();await p.waitForTimeout(300);
  const dp=JSON.parse(await p.evaluate(()=>JSON.stringify(__G3.dropPos())));R.drop=dp;
  await go(dp[0]+(dp[0]>0?-6:6),dp[1],600);R.farLabel=await lab();
  await p.evaluate(([x,z])=>__G3.walkTo(x,z),dp);await p.waitForTimeout(2500);R.dropLabel=await lab();await p.screenshot({path:'tb_'+TG+'_antar.png'});
  const m1=+await ev('S.money');if(/Serahkan/.test(R.dropLabel))await act(500);R.paid=(+await ev('S.money'))-m1;R.done=await ev('!S.orders.some(o=>o.id===501)&&S.stats.antar===1');
  // 5. antaran yang belum sampai diserahkan ke kurir saat hari berganti
  await ev("ordSelf(502)");const m2=+await ev('S.money');await ev('S.hour=endHour();endDay()');await clr();R.courier=await ev('!S.orders.some(o=>o.id===502)');R.courierPaid=(+await ev('S.money'))-m2;
  // 6. pandu lomba
  await clr();await ev("QUEUE.length=0;S.hour=9;S.lombaToday=true;S.today.mc=0;speed=0");await p.waitForTimeout(500);for(let k=0;k<20;k++){await clr();R.chipLomba=await chip();if(/Lomba/.test(R.chipLomba))break;await p.waitForTimeout(250);}
  if(!await ev('S.riding===1'))await p.evaluate(()=>document.getElementById('bikeBtn').click());
  await go(0,12.2,1500);R.mcLabel=await lab();const r0=+await ev('S.rep');
  await act(800);R.dismount=await ev('!S.riding&&!G3.ride()');await p.screenshot({path:'tb_'+TG+'_mc.png'});for(let k=0;k<40;k++){await p.waitForTimeout(400);if(await ev('S.today.mc===1'))break;}
  R.mc=await ev('S.today.mc===1');R.repUp=(+await ev('S.rep'))>r0;
  console.log(JSON.stringify(R,null,1));
  const C={btn0:R.btnHidden0,buy:R.buyBtn&&R.bike&&R.bikeCost>0,btn:R.btnShown,ride:R.riding,fast:(R.rideX+30)>(R.walkX+30)*1.5,bell:/bel/.test(R.bellLabel)&&R.greeted>=2&&!R.bellAgain,
    self:R.selfBtn>=2&&R.antar&&R.fishTaken>0&&R.panelClosed&&/Antar/.test(R.chipAntar)&&R.busyDisabled,far:!/Serahkan/.test(R.farLabel),drop:/Serahkan/.test(R.dropLabel)&&R.paid===2300000&&R.done,
    courier:R.courier&&R.courierPaid>=1500000,mcChip:/Lomba/.test(R.chipLomba),mc:/Pandu lomba/.test(R.mcLabel)&&R.dismount&&R.mc&&R.repUp};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('TOKOHB',!bad.length?'OK':'FAIL');
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
