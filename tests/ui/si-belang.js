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
  const R={},p=await page(base({hour:22,nextOffer:9999,money:50000000,day:29,water:90}),0);const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<16;i++){await p.evaluate(()=>{const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(60);}};
  const qhas=id=>ev("(window.__qlog||[]).includes('"+id+"')");
  const openQ=async id=>{await p.waitForTimeout(300);const open=await p.evaluate(t=>{const d=document.getElementById('dlg');return !d.hidden&&d.textContent.includes(t);},id==='belang_akhir'?'Si Belang tertangkap':'Legenda Si Belang');if(open)return;await ev("window.__q=QUEUE.find(q=>q.ev&&q.ev.id==='"+id+"');QUEUE.length=0");await clr();await ev('window.__q&&openScene(window.__q)');await p.waitForTimeout(300);};
  await clr();await ev("CQ.length=0;cardHide();QUEUE.length=0;S.racunNext=999;S.dis.next=999;window.__qlog=[];const _p=QUEUE.push.bind(QUEUE);QUEUE.push=(...a)=>{a.forEach(q=>q&&q.ev&&__qlog.push(q.ev.id));return _p(...a);}");
  // 1. mitos
  await ev('endDay()');R.mitos=await qhas('belang_mitos');R.st=await ev('S.belang.st+"/"+S.belang.clues');await openQ('belang_mitos');R.mitosText=await p.evaluate(()=>document.getElementById('dlg').textContent.includes('Si Belang'));await clr();
  // 2. petunjuk 2 & 3
  for(let i=0;i<2;i++){await ev("S.belang.nextClue=S.day;S.hour=22;QUEUE.length=0");await ev('endDay()');R['c'+(i+2)]=await qhas('belang_clue'+(i+2));await ev('QUEUE.length=0');await clr();}
  R.clues=+await ev('S.belang.clues');
  // 3. panel + racik umpan
  await ev("CQ.length=0;cardHide();openPanel('misi')");await p.waitForTimeout(400);
  R.li=await p.evaluate(()=>document.querySelectorAll('.blg .blgc li').length);
  const m0=+await ev('S.money');await p.evaluate(()=>{const b=document.querySelector('[data-act=belangbait]');b.scrollIntoView({block:'center'});b.click();});await p.waitForTimeout(300);
  R.bait=+await ev('S.belang.bait');R.baitPaid=m0-(+await ev('S.money'));
  await p.evaluate(()=>{const e=document.querySelector('.blg');e&&e.scrollIntoView({block:'start'});});await p.waitForTimeout(200);await p.screenshot({path:'blg_'+TG+'_panel.png'});
  R.okLi=await p.evaluate(()=>document.querySelectorAll('.blg .blgc li.ok').length);
  // 4. malam purnama: tidak siap (air keruh) -> tidak muncul
  const np=+await ev('belangNextP()');R.npK=+await ev('calK('+np+')');R.npDate=await ev('fmtDate('+np+')');
  await ev("closePanel();S.day="+np+";S.hour=19;S.water=60;QUEUE.length=0;belangHour()");R.noShow=!(await qhas('belang_muncul'))&&(+await ev('S.belang.bait'))===1;
  await ev("S.belang.lastP=0;S.water=90;QUEUE.length=0;belangHour()");R.show=await qhas('belang_muncul');R.baitUsed=+await ev('S.belang.bait');
  R.chip=await p.evaluate(()=>document.body.textContent.includes('Malam purnama'));
  // 5. duel lewat minigame cepat (jalur asli): menang -> lolos, tenaga 3 -> 2, tanpa tawaran jual/simpan
  await ev("QUEUE.length=0;openMinigame({type:'mas',kg:S.belang.kg,giant:true,src:'belang',rn:'Si Belang'});mgEnd(true,'menang')");await p.click('#mgClose');await p.waitForTimeout(400);
  R.hp1=+await ev('S.belang.hp');R.dlgT=await p.evaluate(()=>{const d=document.getElementById('dlg');return d.hidden?'':d.textContent.replace(/\s+/g,' ').slice(0,100);});R.noCatchEv=!/Simpan|Jual|Lepas ke kolam|tangkapan/i.test(R.dlgT);
  await ev("catchResult({type:'mas',kg:14,giant:true,src:'belang'},true,'')");R.hp2=+await ev('S.belang.hp');
  await ev("QUEUE.length=0;catchResult({type:'mas',kg:14,giant:true,src:'belang'},true,'')");R.akhir=await qhas('belang_akhir');
  const rel0=+await ev('DS().rel'),kg0=+await ev('S.belang.kg');await openQ('belang_akhir');await p.screenshot({path:'blg_'+TG+'_akhir.png'});
  await p.evaluate(()=>{const b=[...document.querySelectorAll('#dlgChoices button')].find(x=>/Lepaskan/.test(x.textContent));b.click();});await p.waitForTimeout(300);await clr();
  R.lepas={done:await ev('S.belang.done'),rel:(+await ev('DS().rel'))-rel0,back:(+await ev('S.belang.back'))-(+await ev('S.day')),kg:Math.round(((+await ev('S.belang.kg'))-kg0)*10)/10,arr:+await ev('belangArr()'),active:await ev('belangActive()')};
  // kembali setahun kemudian
  await ev("S.day=S.belang.back-1;S.hour=22;QUEUE.length=0;CQ.length=0");await ev('endDay()');R.back=await ev('belangActive()&&S.belang.hp===3');await clr();
  // 6. pajang
  await ev("S.belang.hp=1;QUEUE.length=0;catchResult({type:'mas',kg:17,giant:true,src:'belang'},true,'')");await openQ('belang_akhir');
  await p.evaluate(()=>{const b=[...document.querySelectorAll('#dlgChoices button')].find(x=>/Pajang/.test(x.textContent));b.click();});await p.waitForTimeout(300);await clr();
  R.pajang={done:await ev('S.belang.done'),arr:+await ev('(S.belang.berkah=0,belangArr())'),active:await ev('belangActive()')};
  console.log(JSON.stringify(R));
  const C={mitos:R.mitos&&R.st==='1/1'&&R.mitosText,clues:R.c2&&R.c3&&R.clues===3,panel:R.li===3&&R.bait===1&&R.baitPaid>0&&R.okLi===3,purnama:R.npK===3&&/^15 /.test(R.npDate)&&R.noShow&&R.show&&R.baitUsed===0&&R.chip,
    duel:R.hp1===2&&R.noCatchEv&&R.hp2===1&&R.akhir,lepas:R.lepas.done==='lepas'&&R.lepas.rel>=9&&R.lepas.back===84&&R.lepas.kg===3&&R.lepas.arr===1.1&&!R.lepas.active,back:R.back,pajang:R.pajang.done==='pajang'&&R.pajang.arr===1.12&&!R.pajang.active};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('BELANG',bad.length?'FAIL':'OK');console.log('ERRS',JSON.stringify(errs));await b.close();})();
