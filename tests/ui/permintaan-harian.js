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
  // Permintaan harian dari tokoh desa
  const R={},p=await page(base({hour:6,nextOffer:9999}),0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(60);}};
  const cards=()=>ev("JSON.stringify((cardCur?[cardCur.title+'|'+cardCur.body]:[]).concat(CQ.map(c=>c.title+'|'+c.body)))").then(JSON.parse);
  const set=(who,k)=>ev(`(()=>{CQ.length=0;cardHide();const p=DM_POOL.find(x=>x.who==='${who}'&&x.k==='${k}');const m=p.mk();S.dm=Object.assign({day:S.day,who:'${who}',k:'${k}',done:false},m);S.dm.b=dmBase('${k}',m.t);hudUpdate();return JSON.stringify(S.dm);})()`).then(JSON.parse);
  await clr();
  // A. pagi jam 7: permintaan baru + kartu
  await ev("S.dm=null;S.hour=7;CQ.length=0;cardHide();dmTick();hudUpdate()");R.dm=await ev("S.dm?S.dm.who+':'+S.dm.k:''");R.newCard=(await cards()).some(t=>/^Permintaan /.test(t));
  R.noteHas=await p.evaluate(()=>!!document.querySelector('#hudNote .ndm'));
  // tidak dobel di hari yang sama
  await ev("dmTick()");R.same=await ev("S.dm.day===S.day");
  // B. kirim ikan lewat tombol di catatan
  const k1=await set('siti','kirim');await ev("S.fish['"+k1.t+"']=Math.max(S.fish['"+k1.t+"'],"+(k1.n+5)+");pfEnsure();HUD.note='';hudUpdate()");
  const f0=+await ev("S.fish['"+k1.t+"']"),m0=+await ev('S.money');
  await p.evaluate(()=>document.querySelector('#hudNote .dmgive').click());await p.waitForTimeout(200);
  R.kirim={done:await ev('S.dm.done'),fish:f0-(+await ev("S.fish['"+k1.t+"']")),n:k1.n,gain:(+await ev('S.money'))-m0,rw:k1.rw,panel:await ev('pnlOpen')};
  R.thanks=(await cards()).some(t=>/terima kasih/.test(t));
  // C. layani: progres otomatis
  await ev("S.dmStreak=0");const k2=await set('ujang','layani');await ev("S.stats.served=(S.stats.served||0)+"+k2.n+";dmCheck()");R.layani=await ev('S.dm.done');
  // D. streak 5 -> bonus
  await ev("S.dmStreak=4");await set('dedi','pancing');await ev("S.stats.selfCatch+=5;dmCheck()");R.streak=(await cards()).some(t=>/berturut-turut/.test(t));
  // E. air: gagal saat tutup
  await set('dinas','air');await ev("S.water=55;dmEnd()");R.fail={fail:await ev('S.dm.fail'),streak:+await ev('S.dmStreak'),n:+await ev('S.stats.dmFail')};
  await set('dinas','air');await ev("S.water=85;dmEnd()");R.airOk=await ev('S.dm.done');
  // F. tab Misi
  const k3=await set('siti','kirim');await ev("openPanel('misi')");await p.waitForTimeout(300);
  R.tab=await p.evaluate(()=>{const c=document.querySelector('.dmc');return c?c.textContent:'';});R.tabBtn=await p.evaluate(()=>!!document.querySelector('.dmc [data-act=dmgive]'));
  await p.screenshot({path:'dm_misi_'+TG+'.png'});await ev("closePanel()");
  await ev("CQ.length=0;cardHide();S.dm=null;S.hour=7;dmTick()");await p.waitForTimeout(900);await p.screenshot({path:'dm_card_'+TG+'.png'});
  // G. semua jenis bisa dibuat tanpa error
  R.all=await ev("JSON.stringify(DM_POOL.map(x=>{try{const m=x.mk();return m?(m.title?1:0):1;}catch(e){return 'E:'+e.message;}}))");
  // H. permainan baru: hari 1 tidak ada, hari 2 ada
  await ev("newGame('normal',false);inTitle=false;running=true;S.hour=7;dmTick()");R.d1=await ev("!!S.dm");await ev("S.day=2;dmTick()");R.d2=await ev("!!(S.dm&&S.dm.day===2)");
  console.log(JSON.stringify(R));
  const C={a:!!R.dm&&R.newCard&&R.noteHas&&R.same,kirim:R.kirim.done&&R.kirim.fish===R.kirim.n&&R.kirim.gain>=R.kirim.rw&&!R.kirim.panel,thanks:R.thanks,layani:R.layani,streak:R.streak,fail:R.fail.fail&&R.fail.streak===0&&R.fail.n>=1,air:R.airOk,
    tab:/Serahkan|Hadiah/.test(R.tab)&&R.tabBtn,all:!/E:|0/.test(R.all),d1:!R.d1,d2:R.d2};
  const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));
  console.log('PERMINTAAN',!bad.length?'OK':'FAIL');
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
