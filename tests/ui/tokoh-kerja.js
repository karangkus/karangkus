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
  // Peran tokoh Tahap A: perbaiki sendiri, bantu tukang, keruk lumpur, aerator, ronda + maling
  const st=base({hour:9,nextOffer:9999,money:50000000,pond:[1,2,0,0,0,0,0,0,0,0],built:Object.assign({},base().built,{karyawan:false}),staff:[],ev:{aeratorRusak:3},broken:{warung:1}});
  const p=await page(st,0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(80);}};
  await clr();
  await p.evaluate(()=>{__G3.setFollow(true);});await p.waitForTimeout(300);
  const lab=()=>p.evaluate(()=>{const b=document.getElementById('heroAct');return b.hidden?'':b.textContent;});
  const go=async(x,z,ms)=>{await p.evaluate(([x,z])=>__G3.focusTo(x,z),[x,z]);await p.waitForTimeout(ms||3500);await p.waitForTimeout(300);};
  const act=async(ms)=>{await p.evaluate(()=>document.getElementById('heroAct').click());await p.waitForTimeout(ms);};
  const R={};
  // 1. perbaiki warung
  {const w=JSON.parse(await ev("JSON.stringify(posOf('warung'))"));await go(w[0],w[1],5500);}R.fixLabel=await lab();const m0=+await ev('S.money');
  await act(1500);R.fixMid=await lab();await p.screenshot({path:'tk_'+TG+'_fix.png'});await p.waitForTimeout(2600);
  R.fixDone=await ev('!S.broken.warung');R.fixCost=m0-(+await ev('S.money'));R.fixFull=+await ev('bFixCost("warung")||0');
  // 2. keruk lumpur kolam 2
  const p1=JSON.parse(await ev('JSON.stringify([PONDS[1].x,PONDS[1].z,PONDS[1].rx])'));
  await go(p1[0]+p1[2]+1.2,p1[1],5500);R.mudLabel=await lab();await act(6600);R.mudDone=await ev('S.pond[1]===1');
  // 3. aerator di kolam utama
  const p0=JSON.parse(await ev('JSON.stringify([PONDS[0].x,PONDS[0].z,PONDS[0].rx])'));
  await go(p0[0]+p0[2]+1.0,p0[1],5500);R.aerLabel=await lab();await act(4500);R.aerDone=await ev('S.ev.aeratorRusak===0');
  // 4. bantu tukang di proyek kafe
  await ev("S.proj.push({id:777,kind:'build',k:'kafe',need:4,done:0,cost:6000000,name:'Kafe'});G3.syncBuilt()");
  const ps=JSON.parse(await p.evaluate(()=>JSON.stringify(__G3.projSite(777))));await go(ps[0]-ps[2]*0.6,ps[1],1500);R.projCtx=await p.evaluate(()=>{const c=__G3.heroCtx();return c&&JSON.stringify({x:c.x,z:c.z,proj:c.proj});});R.projLabel=await lab();await act(4300);R.proj1=+await ev('S.proj.find(q=>q.id===777).done');
  R.projLabel2=await lab();await act(4300);R.proj2=+await ev('(S.proj.find(q=>q.id===777)||{done:-1}).done');R.projLabel3=await lab();
  // 5. batal saat menjauh
  await ev("S.broken.saung=1");await go(-4,-8,6000);R.saungLabel=await lab();await act(800);await go(10,12,1200);R.cancel=await ev('!!S.broken.saung');
  // 6. ronda + maling
  await ev("S.hour=endHour()-3;S.today.rondaRoll=1;S.today.thief={pi:0};speed=1");await p.waitForTimeout(600);
  R.chip=await p.evaluate(()=>{const c=document.getElementById('rondaChip');return c.hidden?'':c.textContent;});
  const tp=JSON.parse(await p.evaluate(()=>JSON.stringify(__G3.thiefPos())));R.thiefVis=!!tp;
  if(tp){await go(tp[0],tp[1],4000);const tp2=JSON.parse(await p.evaluate(()=>JSON.stringify(__G3.thiefPos())));if(tp2)await go(tp2[0],tp2[1],1200);}
  R.thiefLabel=await lab();await p.screenshot({path:'tk_'+TG+'_thief.png'});
  const r0=+await ev('S.rep');if(/Tegur/.test(R.thiefLabel))await act(500);R.caught=await ev('S.today.thiefDone===1&&!S.today.thief');await ev("S.today.rondaOK=0;S.today.ronda=0");R.repUp=(+await ev('S.rep'))>r0;
  // keliling kolam untuk ronda
  await ev('S.hour=endHour()-3;speed=1');
  /* keliling sampai ronda tuntas: di mesin sibuk langkahnya lebih lambat, jadi paling banyak 2 putaran */
  for(let i=0;i<28;i++){if(i>=14&&await ev('!!S.today.rondaOK'))break;const a=i*0.7;await p.evaluate(([x,z])=>__G3.walkTo(x,z),[p0[0]+Math.cos(a)*(p0[2]+2.5),p0[1]+Math.sin(a)*(p0[2]+2.5)]);await p.waitForTimeout(1300);}
  R.ronda=+await ev('S.today.ronda||0');R.rondaOK=await ev('!!S.today.rondaOK');R.chip2=await p.evaluate(()=>document.getElementById('rondaChip').textContent);
  await p.screenshot({path:'tk_'+TG+'_ronda.png'});
  // 7. maling lolos di akhir hari
  await ev("speed=0;S.today.thief={pi:0};S.today.thiefDone=0;G3.thiefSpawn(0)");const f0=+await ev('adults()');await ev('endDay()');R.escape=(+await ev('adults()'))<f0;
  console.log(JSON.stringify(R,null,1));
  const C={fixL:/Perbaiki/.test(R.fixLabel),mid:/%/.test(R.fixMid),fix:R.fixDone,cost:R.fixCost>0&&R.fixCost<R.fixFull*0.6,mud:/Keruk/.test(R.mudLabel)&&R.mudDone,aer:/aerator/.test(R.aerLabel)&&R.aerDone,proj:/Bantu tukang/.test(R.projLabel)&&R.proj1>0&&R.proj2>R.proj1,proj3:!/Bantu tukang · Kafe/.test(R.projLabel3),cancel:R.cancel,chip:/ronda|mencurigakan/i.test(R.chip),thief:R.thiefVis&&R.caught&&R.repUp,ronda:R.rondaOK,esc:R.escape};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('TOKOH',!bad.length?'OK':'FAIL');
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
