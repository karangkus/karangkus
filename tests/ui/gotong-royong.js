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
  const R={},p=await page(base({hour:6,nextOffer:9999,money:50000000,desa:{next:99,rel:60,arr:0,feed:0,air:0,latih:0,umkm:0,done:{}}}),0);const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<16;i++){await p.evaluate(()=>{const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(60);}};
  const qhas=id=>ev("(window.__qlog||[]).includes('"+id+"')");
  await clr();await ev("CQ.length=0;cardHide();QUEUE.length=0;S.racunNext=999;S.dis.next=999;window.__qlog=[];const _p=QUEUE.push.bind(QUEUE);QUEUE.push=(...a)=>{a.forEach(q=>q&&q.ev&&__qlog.push(q.ev.id));return _p(...a);}");
  // 1. panel Upgrade: info gotong royong
  await ev("openPanel('bangun')");await p.waitForTimeout(400);R.info=await p.evaluate(()=>{const e=[...document.querySelectorAll('#pane .hint')].find(x=>/Gotong royong/.test(x.textContent));if(e)e.scrollIntoView({block:'center'});return e?e.textContent:'';});
  await p.waitForTimeout(200);await p.screenshot({path:'gr_'+TG+'_panel.png'});await ev('closePanel()');
  // 2. banjir -> tawaran Pak Darsa -> terima -> besok jam 8 warga kerja bakti
  await ev("triggerDisaster('banjir')");await p.waitForTimeout(300);R.mud0=+await ev('S.pond.filter(x=>x===2).length');R.br0=+await ev('Object.keys(S.broken).length');
  R.offer=await qhas('gotong');R.n=+await ev('S.gr&&S.gr.n');
  await ev("window.__q=QUEUE.find(q=>q.ev&&q.ev.id==='gotong');QUEUE.length=0");await clr();await ev('window.__q&&openScene(window.__q)');await p.waitForTimeout(400);
  await p.screenshot({path:'gr_'+TG+'_tawar.png'});R.dlgOk=await p.evaluate(()=>document.getElementById('dlg').textContent.includes('kerja bakti'));
  const m0=+await ev('S.money');await p.evaluate(()=>{const b=[...document.querySelectorAll('#dlgChoices button')].find(x=>/Terima, siapkan/.test(x.textContent));b.click();});await p.waitForTimeout(300);await clr();
  R.paid=m0-(+await ev('S.money'));R.st=await ev('S.gr&&S.gr.st');
  const rel0=+await ev('DS().rel');
  await ev("S.day=S.gr.day;S.hour=7;grHour()");R.notYet=await ev("!!S.gr");
  await ev("S.hour=8;grHour()");R.mud1=+await ev('S.pond.filter(x=>x===2).length');R.br1=+await ev('Object.keys(S.broken).length');R.rel=(+await ev('DS().rel'))-rel0;R.gone=await ev('!S.gr');
  // 3. longsor: kolam tertimbun -> proyek gali ulang setengah jadi, bahan setengah harga
  await clr();await ev("S.pond=S.pond.map(x=>x===2?1:x);S.broken={};S.proj=[];DS().rel=80;QUEUE.length=0;__qlog.length=0;S.pond[2]=0;S.buried[2]=true;grOffer()");
  R.n2=+await ev('S.gr.n');await ev("S.gr.st='set';S.gr.day=S.day;S.hour=9;const m=S.money;grHour();window.__dm=m-S.money");
  R.proj=await ev("S.proj.length&&S.proj[0].half&&S.proj[0].k==2&&Math.abs(S.proj[0].done-S.proj[0].need/2)<1e-6");R.digPaid=+await ev('__dm');R.full=+await ev('bCost(pondBuildCost(2))');
  // 4. hubungan buruk: tak ada yang datang
  await clr();await ev("S.proj=[];S.pond[2]=1;delete S.buried[2];DS().rel=30;S.prot={};QUEUE.length=0;__qlog.length=0;S.dis.next=0;triggerDisaster('banjir')");await p.waitForTimeout(300);
  R.noOffer=!(await qhas('gotong'));R.log=await ev("S.log.slice(0,4).map(l=>l.t||l.msg||l).join('|').includes('butuh hubungan desa')");
  console.log(JSON.stringify(R));
  const C={info:/6 warga siap/.test(R.info),offer:R.offer&&R.n===6&&R.mud0===4&&R.br0>=3&&R.dlgOk,terima:R.paid>0&&R.st==='set',kerja:R.notYet&&R.gone&&R.mud1===1&&R.br1===R.br0&&R.rel===2,
    gali:R.n2===8&&R.proj&&R.digPaid===Math.round(R.full*0.5/1000)*1000,buruk:R.noOffer&&R.log};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('GOTONG',bad.length?'FAIL':'OK');console.log('ERRS',JSON.stringify(errs));await b.close();})();
