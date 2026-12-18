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
  const p=await page(base({hour:9,nextOffer:9999,money:90000000,path:'juragan'}),0);const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  for(let i=0;i<10;i++){await p.evaluate(()=>{const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(80);}
  await ev("CQ.length=0;cardHide();S.dm=null;dmNew&&dmNew();");
  const R={};
  for(const cs of ['dark','light']){await p.emulateMedia({colorScheme:cs});
    await ev("openPanel('misi')");await p.waitForTimeout(400);
    await p.evaluate(()=>{const e=document.querySelector('.dmc')||document.querySelector('.pmgrid');e&&e.scrollIntoView({block:'start'});});await p.waitForTimeout(300);
    await p.screenshot({path:'kontras_'+TG+'_'+cs+'.png'});
    R[cs]=await p.evaluate(()=>{const lum=c=>{const m=c.match(/[\d.]+/g).map(Number);const f=v=>{v/=255;return v<=0.03928?v/12.92:((v+0.055)/1.055)**2.4;};return 0.2126*f(m[0])+0.7152*f(m[1])+0.0722*f(m[2]);};
      const bgOf=el=>{for(let e=el;e;e=e.parentElement){const b=getComputedStyle(e).backgroundColor;if(b&&!/rgba\(0, 0, 0, 0\)|transparent/.test(b))return b;}return 'rgb(255,255,255)';};
      const out=[];document.querySelectorAll('.pmc li, .pmc .pmh b, .pmc .pmh span, .dmc p, .dmc b, .dmc .dmm, .invc').forEach(el=>{if(!el.offsetParent)return;const a=lum(getComputedStyle(el).color),b=lum(bgOf(el)),r=(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);out.push(r);});
      return {n:out.length,min:+Math.min(...out).toFixed(2)};});
    await ev("openPanel('usaha')");await p.waitForTimeout(300);await p.evaluate(()=>{const e=document.querySelector('.inv');e&&e.scrollIntoView({block:'start'});});await p.waitForTimeout(300);
    await p.screenshot({path:'kontras_'+TG+'_'+cs+'_inv.png'});}
  console.log(JSON.stringify(R));console.log('KONTRAS',R.dark.n>=15&&R.dark.min>=4.5&&R.light.min>=4.5&&!errs.length?'OK':'FAIL');console.log('ERRS',JSON.stringify(errs));await b.close();})();
