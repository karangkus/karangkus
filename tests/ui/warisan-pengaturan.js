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
const st=p=>p.evaluate(()=>JSON.parse(JSON.stringify(window.__snap().state)));
  const p=await page(base({hour:10,nextOffer:9999,day:40,money:400000000,pond:[1,1,1,0,0,0,0,0,0,0],staff:[{id:1,role:'penjaga',name:'Mang Ujang',gaji:60000,lelah:50,morale:70,off:false,since:1,raiseAt:40,core:true}],staffSeq:1,plv:5}),0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(120);}};
  await clr();
  console.log('open',await ev('legOpen()'));
  for(const k of ['jembatan','balai','pustu','cabang','warisan']){await ev('doLeg("'+k+'");for(let i=0;i<12;i++)legDay();');}
  console.log('leg',await ev('JSON.stringify(S.leg)'),'legend',await ev('S.legend'),'arr',await ev('legArr()'),'q',await ev('QUEUE.map(q=>q.id||q.ev&&q.ev.id).join(",")'));
  await ev('if(QUEUE.length&&!dlg)openScene(QUEUE.shift())');await p.waitForTimeout(500);await p.screenshot({path:D+'/s3_end.png'});await clr();
  await p.evaluate(()=>{__G3.setFollow(false);__G3.__cam(-14,9,32,-5,21);});await p.waitForTimeout(900);await p.screenshot({path:D+'/s3_tugu.png'});
  await p.evaluate(()=>{__G3.__cam(58,16,-30,42,-47);});await p.waitForTimeout(900);await p.screenshot({path:D+'/s3_bridge.png'});
  await p.evaluate(()=>document.querySelector('#hudDock [data-k=usaha]').click());await p.waitForTimeout(400);await p.evaluate(()=>{const e=[...document.querySelectorAll('h3')].find(h=>/Proyek warisan/.test(h.textContent));e&&e.scrollIntoView();});await p.waitForTimeout(300);await p.screenshot({path:D+'/s3_panel.png'});
  await p.evaluate(()=>document.querySelector('.pnl-x,#pnlX,[aria-label="Tutup panel"]')?.click());
  // settings
  await p.evaluate(()=>document.getElementById('setBtn').click());await p.waitForTimeout(400);await p.screenshot({path:D+'/s3_set.png'});
  await p.evaluate(()=>document.querySelector('[data-sg=gfx][data-v=lo]').click());await p.waitForTimeout(800);
  await p.evaluate(()=>document.getElementById('sgCopy').click());await p.waitForTimeout(300);
  const code=await p.evaluate(()=>document.getElementById('sgCode').value);
  console.log('code',code.slice(0,12),code.length,'roundtrip',await p.evaluate(c=>{const t=decodeURIComponent(escape(atob(c.slice(5))));const o=JSON.parse(t);return o.state.day+' '+o.state.money;},code));
  await p.evaluate(()=>document.getElementById('setX').click());await p.waitForTimeout(600);await p.screenshot({path:D+'/s3_low.png'});
  console.log('ac',await ev('(acEnsure(),musTick(),AC?AC.state:"none")'));
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
