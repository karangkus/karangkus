const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
const VP=process.argv[3]==="ml"?{width:844,height:390}:process.argv[3]==="mp"?{width:390,height:844}:{width:1440,height:860};const TG=process.argv[3]||"d";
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
async function page(state,speed){const p=await b.newPage({viewport:VP});
  await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url();const f=u.includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
  await p.route('https://fonts.**',r=>r.abort());
  p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n').slice(0,8).join(' | ')));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.addInitScript(()=>{window.claude={hot:{snapshot(fn){window.__snap=fn;},ready(cb){window.__ready=cb;}}};});
  await p.goto('file://'+D+'/t18.html');await p.waitForTimeout(500);
  await p.evaluate(([s,sp])=>window.__ready({state:s,speed:sp}),[state,speed]);return p;}
const st=p=>p.evaluate(()=>JSON.parse(JSON.stringify(window.__snap().state)));
const logs=async(p,n)=>(await st(p)).log.slice(0,n||30).map(l=>'H'+l.d+' '+l.h+' '+l.t);
async function zoomOut(p,n){const c=await p.locator('#scene').boundingBox();await p.mouse.move(c.x+c.width/2,c.y+c.height/2);for(let i=0;i<n;i++){await p.mouse.wheel(0,400);await p.waitForTimeout(60);}}
async function playMG(p){for(let i=0;i<400;i++){const done=await p.isVisible('#mgClose');if(done)break;
  const [l,msg]=await p.evaluate(()=>[parseFloat(document.getElementById('mgNeedle').style.left)||0,document.getElementById('mgMsg').textContent]);
  if(/Lepas/.test(msg)||l>70)await p.keyboard.up(' ');else await p.keyboard.down(' ');await p.waitForTimeout(80);}
  await p.keyboard.up(' ');return p.textContent('#mgMsg');}


  const p=await page(base({hour:9,nextOffer:9999,money:-762000,loan:0,day:12,evLast:{}}),1);
  await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;});
  for(let i=0;i<20;i++){const t=await p.evaluate(()=>!document.getElementById('dlg').hidden&&document.getElementById('dlgChap').textContent);if(t&&/koperasi/i.test(t))break;await p.evaluate(()=>{if(!document.getElementById('dlg').hidden&&!document.querySelector('#dlgChoices:not([hidden])'))document.getElementById('dlgNext').click();else{const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost');if(c&&!/koperasi/i.test(document.getElementById('dlgChap').textContent))c.click();}});await p.waitForTimeout(300);}
  await p.evaluate(()=>{const d=document.getElementById('dlg');if(!d.hidden)document.getElementById('dlgNext').click();});await p.waitForTimeout(300);
  await p.evaluate(()=>{const s=window.__dbg.S();s.money=-762000;s.loan=0;window.__dbg.ev('pinjam');});
  await p.waitForTimeout(1500);
  const info=await p.evaluate(()=>({dlg:!document.getElementById('dlg').hidden,chap:document.getElementById('dlgChap').textContent,btns:[...document.querySelectorAll('#dlgChoices button')].map(b=>b.textContent+(b.disabled?' [off]':''))}));
  console.log('DLG',JSON.stringify(info));
  await p.screenshot({path:'b18_'+TG+'_dlg.png'});
  const tb=await p.$('#dlgChoices button.ghost');if(tb){await tb.click();await p.waitForTimeout(500);}
  // lanjutkan teks hasil
  for(let i=0;i<14;i++){await p.evaluate(()=>{if(document.getElementById('dlg').hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost');if(c)c.click();else document.getElementById('dlgNext').click();});await p.waitForTimeout(250);}
  console.log('DLG closed',await p.evaluate(()=>document.getElementById('dlg').hidden));
  await p.screenshot({path:'b18_'+TG+'_1.png'});
  // ketuk tengah kolam utama
  const sc=await p.evaluate(()=>{const c=document.getElementById('scene').getBoundingClientRect();return [c.x,c.y,c.width,c.height];});
  let found=null;
  for(const fy of [0.45,0.5,0.55,0.4,0.6,0.35,0.65,0.3]){for(const fx of [0.5,0.4,0.6,0.3,0.7]){
    const x=sc[0]+sc[2]*fx,y=sc[1]+sc[3]*fy;
    if(TG==='d'){await p.mouse.click(x,y);}else{await p.mouse.move(x,y);await p.mouse.down();await p.mouse.up();}
    await p.waitForTimeout(250);
    const v=await p.evaluate(()=>{const e=document.getElementById('bpop');return e&&!e.hidden?e.querySelector('.bp-h b').textContent:null;});
    if(v){found=v;break;}}if(found)break;}
  console.log('POP',found);
  await p.waitForTimeout(300);await p.screenshot({path:'b18_'+TG+'_pop.png'});
  const acts=await p.evaluate(()=>[...document.querySelectorAll('#bpop .bp-a button')].map(b=>b.textContent+(b.disabled?' [off]':'')));
  console.log('ACTS',JSON.stringify(acts));
  await p.evaluate(()=>{document.querySelector('#bpop .bp-x').click();});
  console.log('closed',await p.evaluate(()=>document.getElementById('bpop').hidden));
  // uang cukup: coba upgrade lewat popup
  await p.evaluate(()=>{window.__dbg.S().money=90000000;});
  if(TG==='d'){await p.mouse.click(790,175);await p.waitForTimeout(300);
    console.log('BPOP',await p.evaluate(()=>{const e=document.getElementById('bpop');return e.hidden?null:e.querySelector('.bp-h b').textContent+' | '+[...e.querySelectorAll('.bp-a button')].map(b=>b.textContent+(b.disabled?'[off]':'')).join(' / ');}));
    await p.screenshot({path:'b18_d_bpop.png'});
    await p.evaluate(()=>{const b=document.querySelector('#bpop .bp-a button[data-act="up"]');if(b)b.click();});await p.waitForTimeout(300);
    console.log('PROJ',await p.evaluate(()=>JSON.stringify(window.__dbg.S().proj.map(x=>x.name))));
    await p.evaluate(()=>{const b=document.querySelector('#bpop .bp-a button[data-act="move"]');if(b)b.click();});await p.waitForTimeout(500);
    console.log('PLACING',await p.evaluate(()=>document.body.className));await p.screenshot({path:'b18_d_move.png'});}
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
