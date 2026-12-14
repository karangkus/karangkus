const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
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
async function page(state,speed){const p=await b.newPage({viewport:{width:1360,height:900}});
  await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url();const f=u.includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
  await p.route('https://fonts.**',r=>r.abort());
  p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.addInitScript(()=>{window.claude={hot:{snapshot(fn){window.__snap=fn;},ready(cb){window.__ready=cb;}}};});
  await p.goto('file://'+D+'/test16.html');await p.waitForTimeout(500);
  await p.evaluate(([s,sp])=>window.__ready({state:s,speed:sp}),[state,speed]);return p;}
const st=p=>p.evaluate(()=>JSON.parse(JSON.stringify(window.__snap().state)));
const logs=async(p,n)=>(await st(p)).log.slice(0,n||30).map(l=>'H'+l.d+' '+l.h+' '+l.t);
async function zoomOut(p,n){const c=await p.locator('#scene').boundingBox();await p.mouse.move(c.x+c.width/2,c.y+c.height/2);for(let i=0;i<n;i++){await p.mouse.wheel(0,400);await p.waitForTimeout(60);}}
async function playMG(p){for(let i=0;i<400;i++){const done=await p.isVisible('#mgClose');if(done)break;
  const [l,msg]=await p.evaluate(()=>[parseFloat(document.getElementById('mgNeedle').style.left)||0,document.getElementById('mgMsg').textContent]);
  if(/Lepas/.test(msg)||l>70)await p.keyboard.up(' ');else await p.keyboard.down(' ');await p.waitForTimeout(80);}
  await p.keyboard.up(' ');return p.textContent('#mgMsg');}

const s0=base({day:34,hour:6,money:90000000,ach:Object.assign(base().ach,{final:1}),won:true,seenWin:true,petak:2,weather:'cerah',up:{toko:4,resto:3,parkir:2,hotel:2,kafe:0,wahana:0}});
let p=await page(s0,0);await p.waitForTimeout(1200);
for(let i=0;i<10;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(!w.hidden){const b=w.querySelector('button');if(b)b.click();}const d=document.querySelector('#dlg');if(!d.hidden){const b=document.querySelector('#dlgChoices:not([hidden]) button:not([disabled])');if(b)b.click();else document.querySelector('#dlgCard').click();}});await p.waitForTimeout(120);}
await p.click('.dk[data-k="bangun"]');await p.waitForTimeout(200);
await p.click('[data-act="up"][data-arg="kafe"]');await p.waitForTimeout(300);
console.log('placing panel:',await p.locator('.sec.placing').count(), (await p.locator('.sec.placing').innerText()).slice(0,700));
for(let i=0;i<12;i++){await p.evaluate(()=>{const d=document.querySelector("#dlg");if(!d.hidden){const b=document.querySelector("#dlgChoices:not([hidden]) button:not([disabled])");if(b)b.click();else document.querySelector("#dlgCard").click();}});await p.waitForTimeout(100);}await p.waitForTimeout(800);await p.screenshot({path:D+"/d1.png"});
await p.click('[data-act="place"][data-arg="N"]');await p.waitForTimeout(200);
let s=await st(p);console.log('kafe place',s.place.kafe,'proj',JSON.stringify(s.proj.map(x=>x.name)));
// move warung via 3D click
{const lk=p.locator('button:has-text("Lanjut kelola")');if(await lk.isVisible())await lk.click();}await p.click('[data-act="move"][data-arg="warung"]');await p.waitForTimeout(400);
const scr=await p.evaluate(()=>{const c=document.getElementById('scene').getBoundingClientRect();const v=new THREE.Vector3(-20.5,0.1,-3.6);v.set(30,0.1,-10.5).project(window.__cam);return [c.left+(v.x+1)/2*c.width,c.top+(1-v.y)/2*c.height];});
console.log('screen',scr);await p.screenshot({path:D+'/d3.png'});await p.mouse.click(scr[0],scr[1]);await p.waitForTimeout(300);
s=await st(p);console.log('proj',JSON.stringify(s.proj.map(x=>[x.name,x.to])),'placing?',await p.locator('.sec.placing').count());
console.log((await p.locator('.sec:has(h3:text("Tata letak"))').innerText()).slice(0,900));
await p.click('[data-speed="4"]');const t0=Date.now();
while(Date.now()-t0<90000){s=await st(p);if(!s.proj.length)break;await p.waitForTimeout(2000);
  await p.evaluate(()=>{const d=document.querySelector('#dlg');if(!d.hidden){const b=document.querySelector('#dlgChoices:not([hidden]) button:not([disabled])');if(b)b.click();else document.querySelector('#dlgCard').click();}const n=document.querySelector('#ngNo');n&&n.click();const c=document.querySelector('#ngClose');c&&c.click();});}
await p.click('[data-speed="0"]');
s=await st(p);console.log('day',s.day,'place',JSON.stringify(s.place),'kafe',s.up.kafe,'proj',s.proj.length);
await p.click('.dk[data-k="bangun"]');await p.waitForTimeout(300);
console.log((await p.locator('.sec:has(h3:text("Tata letak"))').innerText()).slice(0,900));
await p.evaluate(()=>document.querySelector('#pane').scrollTop=0);await p.waitForTimeout(600);await p.screenshot({path:D+'/d2.png'});
console.log((await logs(p,80)).filter(x=>/pindah|Pindah|Kafe/.test(x)).slice(0,6).join('\n'));
console.log('ERRS',errs.slice(0,10));await b.close();})();
