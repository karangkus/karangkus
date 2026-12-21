// HUD di HP tegak & mendatar: elemen HUD utama tidak saling bertumpuk, dan semua tetap di dalam layar.
const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
const SC=['intro','dedi','warung','aerator','nila','saung','rara','rival','rivalEnd','kemarau','hujan','maling','ujang','bumdes','kota','resto','hotel','bencana1','lombaIdea','lombaWin','mujair','bawal','sop','pijah','patin','galatama','lampu','gabus','gudang','akuarium','surya','belida'];
const ALL=['nila','mujair','bawal','mas','patin','gurame','gabus','belida','saung','toko','deko','resto','parkir','petak','hotel','kolam2','promo','lomba','galatama','warung','aerator','aerator2','joran','karyawan','sop','member','hatchery','bioflok','lampu','gudang','akuarium','surya'];
function lanjut(){const seen={};SC.forEach(k=>seen[k]=1);const un={};ALL.forEach(k=>un[k]=1);
  return {v:5,diff:'normal',day:30,hour:10,money:80000000,rep:4.2,water:85,pakan:60,price:25000,ph:7.0,fish:{lele:200,nila:200,mas:200},pond:[1,1,1,0,0,0,0,0,0,0],petak:1,up:{toko:2,resto:1,parkir:1},
   built:{warung:true,aerator:true,saung:true,joran:true},unlocked:un,story:{seen,flags:{}},stats:{visitors:900,maxPonds:3},nextOffer:9999,dis:{next:999,plan:null}};}
const VPS=[['tegak411',411,746],['tegak360',360,640],['datar746',746,340],['datar844',844,390],['datar667',667,320]];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[];let bad=0;
for(const [nm,W,H] of VPS){for(const awal of [true,false]){
  const p=await b.newPage({viewport:{width:W,height:H},hasTouch:true,isMobile:true});
  await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url();const f=u.includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
  await p.route('https://fonts.**',r=>r.abort());
  p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.addInitScript(()=>{window.claude={hot:{snapshot(fn){window.__snap=fn;},ready(cb){window.__ready=cb;}}};});
  await p.goto('file://'+D+'/t22.html');await p.waitForTimeout(400);
  // awal = permainan baru hari 1 (dok hanya Kelola); lanjut = hari 30 (semua tab terbuka)
  await p.evaluate(([s,a])=>{if(a){__dbg.ng('normal');}else window.__ready({state:s,speed:0});},[lanjut(),awal]);
  for(let i=0;i<14;i++){await p.evaluate(()=>{const z=document.getElementById('zed');if(z&&!z.hidden){const o=document.querySelector('[data-z=ok]');o&&o.click();}const c=document.querySelector('#dlgChoices:not([hidden]) button')||(!document.getElementById('dlg').hidden&&document.getElementById('dlgNext'));c&&c.click();});await p.waitForTimeout(120);}
  await p.evaluate(()=>{__dbg.ev("speed=0;CQ.length=0;cardHide&&cardHide();QUEUE.length=0");document.getElementById('dlg').hidden=true;});
  await p.waitForTimeout(700);
  const r=await p.evaluate(()=>{const q=s=>{const e=document.querySelector(s);if(!e||e.closest('[hidden]'))return null;const b=e.getBoundingClientRect();return b.width&&b.height?b:null;};
    const parts={me:'#hudMe',res:'#hudRes',speed:'.hud-time .speed',clock:'#clock',note:'#hudNote',agenda:'#agendaBtn',map:'.hcard.map',side:'#hudSide',joy:'#joy',dock:'#hudDock',cta:'#hudCta'};
    const B={};for(const k in parts){const b=q(parts[k]);if(b)B[k]=b;}
    const out=[];const ks=Object.keys(B);
    for(let i=0;i<ks.length;i++){const A=B[ks[i]];if(A.left<-1||A.top<-1||A.right>innerWidth+1||A.bottom>innerHeight+1)out.push(ks[i]+' keluar layar');
      for(let j=i+1;j<ks.length;j++){const C=B[ks[j]];const ox=Math.min(A.right,C.right)-Math.max(A.left,C.left),oy=Math.min(A.bottom,C.bottom)-Math.max(A.top,C.top);if(ox>2&&oy>2)out.push(ks[i]+' x '+ks[j]+' '+Math.round(ox)+'x'+Math.round(oy));}}
    // nilai sumber daya tidak terpotong
    document.querySelectorAll('#hudRes .res b').forEach(e=>{if(e.scrollWidth>e.clientWidth+1)out.push('nilai terpotong '+e.textContent);});
    return {n:ks.length,out};});
  const tag=nm+(awal?'-awal':'-lanjut');console.log(tag,r.n,'elemen',r.out.length?'TUMPUK '+r.out.join('; '):'rapi');if(r.out.length)bad++;
  await p.screenshot({path:'hudhp_'+tag+'.png'});await p.close();}}
if(!bad)console.log('HUDHP OK');console.log('ERRS',JSON.stringify(errs));await b.close();})();
