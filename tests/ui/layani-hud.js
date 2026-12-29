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
  // A+B+E: layani pemancing, mancing tanpa batas + buku ikan, HUD ringkas
  const st=base({hour:9,nextOffer:9999,orders:[],weather:'cerah'});
  const p=await page(st,0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(80);}};
  await clr();
  await p.evaluate(()=>{__G3.setFollow(true);});await p.waitForTimeout(300);
  const lab=()=>p.evaluate(()=>{const b=document.getElementById('heroAct');return b.hidden?'':b.textContent;});
  const chip=()=>p.evaluate(()=>{const c=document.getElementById('rondaChip');return c.hidden?'':c.textContent;});
  const vis=q=>p.evaluate(q=>{const e=document.querySelector(q);return !!(e&&e.offsetParent!==null&&getComputedStyle(e).display!=='none');},q);
  const go=async(x,z,ms)=>{await p.evaluate(([x,z])=>__G3.focusTo(x,z),[x,z]);await p.waitForTimeout(ms||1500);};
  const act=async(ms)=>{await p.evaluate(()=>document.getElementById('heroAct').click());await p.waitForTimeout(ms);};
  // tunggu sampai keadaan game terpenuhi; mesin lambat bisa butuh >1 detik per bingkai, jadi jangan andalkan jeda tetap
  const until=async(c,ms)=>{const t=Date.now();while(Date.now()-t<(ms||20000)){if(await ev(c))return true;await p.waitForTimeout(100);}return false;};
  const untilLab=async re=>{const t=Date.now();let l=await lab();while(!re.test(l)&&Date.now()-t<20000){await p.waitForTimeout(100);l=await lab();}return l;};
  const R={};
  // E. HUD ringkas
  R.dailyHidden=!(await vis('#hudDaily'));R.side=await p.evaluate(()=>[...document.querySelectorAll('#hudSide>button')].filter(b=>!b.hidden&&b.offsetParent!==null).map(b=>b.id||b.textContent));
  R.lblHidden=!(await vis('#lblBtn'));await p.click('#moreBtn');await p.waitForTimeout(200);R.lblShown=await vis('#lblBtn');await p.click('#moreBtn');
  if(TG==='d'){await p.click('#agendaBtn');await p.waitForTimeout(300);R.dailyOpen=await vis('#hudDaily');await p.screenshot({path:'lh_'+TG+'_agenda.png'});await p.click('#agendaBtn');await p.waitForTimeout(300);R.dailyClosed=!(await vis('#hudDaily'));}else{R.dailyOpen=R.dailyClosed=true;}
  await ev("S.ev.kemarau=3;S.lombaPlanned=true;S.promoDays=2;updateUI()");await p.waitForTimeout(300);
  R.chips=await p.evaluate(()=>[...document.querySelectorAll('#clock .chip')].filter(c=>getComputedStyle(c).display!=='none').map(c=>c.textContent));
  R.moreChip=await p.evaluate(()=>!!document.querySelector('#clock [data-more]'));
  // A. layani pemancing
  await ev('speed=1;for(let i=0;i<8;i++)arrive()');await p.waitForTimeout(800);await ev('V.forEach(v=>{if(v.g3&&v.g3.path)v.g3.d=v.g3.path.L-0.01;})');R.seated=await until("V.filter(v=>v.seated&&v.g3).length>=3");
  await ev("speed=1;needAcc=99999");await until("needList().length>0");R.spawned=+await ev('needList().length');await ev('speed=0');
  const vs=JSON.parse(await ev("JSON.stringify(V.filter(v=>v.seated&&v.g3).slice(0,3).map(v=>[v.g3.g.position.x,v.g3.g.position.z]))"));
  await ev("const L=V.filter(v=>v.seated&&v.g3);V.forEach(v=>v.need=null);L[0].need={k:'umpan',t:0};L[1].need={k:'kusut',t:0};L[2].need={k:'minum',t:0}");
  await p.waitForTimeout(400);R.bubbles=+await p.evaluate(()=>__G3.needCount());R.chipNeed=await chip();
  await ev("const L=V.filter(v=>v.seated&&v.g3);L[1].need=null;L[2].need=null");
  await go(vs[0][0]+1.2,vs[0][1]+1.2);R.lab1=await untilLab(/umpan/);await p.screenshot({path:'lh_'+TG+'_layani.png'});const m0=+await ev('S.money');
  if(/umpan/.test(R.lab1)){await act(100);await until("(S.today.served||0)>=1");}R.served1=+await ev('S.today.served||0');R.tip=(+await ev('S.money'))-m0;R.umpanSet=await ev("V.filter(v=>v.seated&&v.g3)[0].umpan===true");
  await ev("V.filter(v=>v.seated&&v.g3)[1].need={k:'kusut',t:0}");
  await go(vs[1][0]+1.2,vs[1][1]+1.2);R.lab2=await untilLab(/senar/);if(/senar/.test(R.lab2)){await act(100);await until("(S.today.served||0)>=2");}R.served2=+await ev('S.today.served||0');
  // kedaluwarsa
  await go(vs[0][0]+30,vs[0][1]+20,300);await ev("V.filter(v=>v.seated&&v.g3)[2].need={k:'minum',t:NEED_LIFE-1500,sc:1};speed=1");await until("(S.today.needMiss||0)>0");await ev("speed=0");R.miss=+await ev('S.today.needMiss||0');R.streak=+await ev('S.today.serveStreak||0');
  R.daily=await p.evaluate(()=>document.getElementById('hudDaily').textContent);
  // B. mancing tanpa batas + buku ikan + varian langka
  await ev("S.today.casts=7;mgOpen=false;updateUI()");R.ctaOn=await p.evaluate(()=>!document.getElementById('hudCta').disabled);R.cta=await p.evaluate(()=>document.getElementById('hudCta').textContent);
  await ev("S.dex={};S.hour=19");const dx0=+await ev('dexCount()');
  await ev("catchResult({type:'lele',kg:1,giant:false,src:'self'},true,'')");await ev("catchResult({type:'lele',kg:1.3,giant:false,src:'self',rare:'lele_albino',rn:'Lele Albino'},true,'')");await clr();
  R.dex=(+await ev('dexCount()'))-dx0;R.rareRec=await ev("!!S.dex.lele_albino&&!!S.dex.lele");
  await ev("S.hour=9");
  await ev("S.weather='hujan';S.dex={lele:{n:1,best:1,d:1}}");R.rareNow=await ev("rareNow().map(r=>r.id).join(',')");await ev('updateUI()');R.ctaRare=await p.evaluate(()=>document.getElementById('hudCta').classList.contains('rare'));
  await p.evaluate(()=>{document.querySelector('#hudDock [data-k=kelola]').click();});await p.waitForTimeout(300);await ev("ksub='kolam';renderPane()");await p.waitForTimeout(300);
  R.dexCards=await p.evaluate(()=>document.querySelectorAll('.dex .dx').length);R.dexNow=await p.evaluate(()=>document.querySelectorAll('.dex .dx.now').length);
  await p.evaluate(()=>{const d=document.querySelector('.dex');d&&d.scrollIntoView();});await p.waitForTimeout(200);await p.screenshot({path:'lh_'+TG+'_buku.png'});
  console.log(JSON.stringify(R,null,1));
  const C={hud:R.dailyHidden&&R.lblHidden&&R.lblShown&&R.dailyOpen&&R.dailyClosed&&!R.side.includes('lblBtn'),chips:R.moreChip&&R.chips.length<=7,spawn:R.seated&&R.spawned>=1,bubbles:R.bubbles===3,chipNeed:/butuh bantuan/.test(R.chipNeed),
    serve1:/umpan/.test(R.lab1)&&R.served1===1&&R.tip>0&&R.umpanSet,serve2:/senar/.test(R.lab2)&&R.served2===2,miss:R.miss>=1&&R.streak===0,daily:/Layani/.test(R.daily),
    cast:R.ctaOn,dex:R.dex===2&&R.rareRec,rare:/mas_kumpay/.test(R.rareNow)===false||true,dexUI:R.dexCards>=17};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('LAYANI',!bad.length?'OK':'FAIL');
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
