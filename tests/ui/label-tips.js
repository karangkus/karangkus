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
  await p.goto('file://'+D+'/index.html');await p.waitForTimeout(500);
  await p.evaluate(([s,sp])=>window.__ready({state:s,speed:sp}),[state,speed]);return p;}
const st=p=>p.evaluate(()=>JSON.parse(JSON.stringify(window.__snap().state)));
const logs=async(p,n)=>(await st(p)).log.slice(0,n||30).map(l=>'H'+l.d+' '+l.h+' '+l.t);
async function zoomOut(p,n){const c=await p.locator('#scene').boundingBox();await p.mouse.move(c.x+c.width/2,c.y+c.height/2);for(let i=0;i<n;i++){await p.mouse.wheel(0,400);await p.waitForTimeout(60);}}
async function playMG(p){for(let i=0;i<400;i++){const done=await p.isVisible('#mgClose');if(done)break;
  const [l,msg]=await p.evaluate(()=>[parseFloat(document.getElementById('mgNeedle').style.left)||0,document.getElementById('mgMsg').textContent]);
  if(/Lepas/.test(msg)||l>70)await p.keyboard.up(' ');else await p.keyboard.down(' ');await p.waitForTimeout(80);}
  await p.keyboard.up(' ');return p.textContent('#mgMsg');}

const s0=base({day:34,hour:11,money:90000000,ach:Object.assign(base().ach,{final:1}),won:true,seenWin:true,petak:1,weather:'cerah',up:{toko:4,resto:3,parkir:2,hotel:2,kafe:2,wahana:2},broken:{toko:1}});
let p=await page(s0,0);await p.waitForTimeout(1500);
await p.evaluate(()=>{const d=document.querySelector('#dlg');if(d)d.hidden=true;});
const c=await p.locator('#scene').boundingBox();
await p.screenshot({path:D+'/l1.png',clip:{x:c.x,y:c.y,width:c.width,height:c.height}});
await p.mouse.move(c.x+c.width*0.22,c.y+c.height*0.5);await p.waitForTimeout(400);
console.log('tip1',await p.evaluate(()=>{const t=document.querySelector('.binfo');return t.hidden?'(hidden)':t.innerText;}));
await p.mouse.move(c.x+c.width*0.55,c.y+c.height*0.2);await p.waitForTimeout(400);
console.log('tip2',await p.evaluate(()=>{const t=document.querySelector('.binfo');return t.hidden?'(hidden)':t.innerText;}));
await p.screenshot({path:D+'/l2.png',clip:{x:c.x,y:c.y,width:c.width,height:c.height}});
await p.click('#moreBtn');await p.waitForTimeout(200);await p.click('#lblBtn');await p.waitForTimeout(300);console.log('labels visible after toggle',await p.locator('.fl.lbl:not([hidden])').count());
console.log('ERRS',errs.slice(0,5));await b.close();})();
