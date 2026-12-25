// Alat bersama untuk uji fitur desa (warga, alam, budidaya, manajemen).
const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
const MOB=process.env.MOB==='1',VP=MOB?{width:390,height:844}:{width:1360,height:860},TG=MOB?'m':'d';
const SC=['intro','dedi','warung','aerator','nila','saung','rara','rival','rivalEnd','kemarau','hujan','maling','ujang','bumdes','kota','resto','hotel','bencana1','lombaIdea','lombaWin','mujair','bawal','sop','pijah','patin','galatama','lampu','gabus','gudang','akuarium','surya','belida'];
const EV=['pinjam','banjir','penyakit','protes','rombongan','tengkulak','vlogger','aerator','ngecrek','monster','kolektor','rumor','perang','gelap','katering','loyal'];
const ALL=['nila','mujair','bawal','mas','patin','gurame','gabus','belida','saung','toko','deko','resto','parkir','petak','hotel','kolam2','promo','lomba','galatama','warung','aerator','aerator2','joran','karyawan','sop','member','hatchery','bioflok','lampu','gudang','akuarium','surya'];
function base(extra){const seen={},evLast={},un={};SC.forEach(k=>seen[k]=1);EV.forEach(k=>evLast[k]=30);ALL.forEach(k=>un[k]=1);
  return Object.assign({v:5,diff:'normal',day:30,hour:9,money:80000000,rep:4.2,water:85,pakan:60,price:25000,ph:7.0,
  fish:{lele:200,mujair:100,bawal:60,nila:200,mas:200,patin:120,gurame:150,gabus:40,belida:10},pond:[1,1,1,1,0,0,0,0,0,0],petak:1,up:{toko:4,resto:3,parkir:2,hotel:2},
  built:{warung:true,aerator:true,aerator2:true,saung:true,joran:true,karyawan:true,lampu:true,hatchery:true,bioflok:true,gudang:true,akuarium:true,surya:true},
  unlocked:un,deco:{gapura:true,pohon:true,jembatan:true,papan:true},signName:'KOLAM PANCING SUKAMAJU',pondMode:['h','g','h','g','h','h','h','h','h','h'],night:true,member:true,path:'wisata',zoneDone:true,
  gudang:{dedak:20,daun:10,maggot:10,umpan:5},hof:[],
  ach:{buka:1,rawat:1,strike:1,juragan:1,dikenal:1,ramai:1,nila:1,pengusaha:1,kembar:1,favorit:1,lima:1,sibuk:1,juara:1,andal:1,babon:1,resort:1},
  story:{seen,flags:{}},stats:{visitors:900,maxPonds:4},nextOffer:999,evLast,dis:{next:999,plan:null}},extra||{});}
async function open(state,speed,file){const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[];
  const p=await b.newPage({viewport:VP,hasTouch:MOB,isMobile:MOB});
  await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url();const f=u.includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
  await p.route('https://fonts.**',r=>r.abort());
  p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED/.test(m.text()))errs.push(m.text());});
  await p.addInitScript(()=>{window.claude={hot:{snapshot(fn){window.__snap=fn;},ready(cb){window.__ready=cb;}}};});
  await p.goto('file://'+D+'/'+(file||'t22.html'));await p.waitForTimeout(500);
  await p.evaluate(([s,sp])=>window.__ready({state:s,speed:sp}),[state,speed||0]);await p.waitForTimeout(700);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  // tutup semua dialog (pilih opsi terakhir) dan kosongkan kartu
  const clr=async n=>{for(let i=0;i<(n||24);i++){const more=await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return false;const c=[...document.querySelectorAll('#dlgChoices:not([hidden]) button:not([disabled])')].pop()||document.getElementById('dlgNext');c&&c.click();return true;});
    if(!more&&!(+await ev('QUEUE.length')))break;await ev('qPump(true)');await p.waitForTimeout(40);}await ev('CQ.length=0;cardHide()');};
  const shot=n=>p.screenshot({path:n+'_'+TG+'.png'});
  const done=async(R,C,mark)=>{console.log(JSON.stringify(R));const bad=Object.keys(C).filter(k=>!C[k]);if(bad.length)console.log('gagal:',bad.join(','));console.log(bad.length?'':mark);console.log('ERRS',JSON.stringify(errs));await b.close();};
  return {p,ev,clr,shot,done,errs,b};}
module.exports={open,base,MOB,TG,D};
