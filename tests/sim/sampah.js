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
  const res={};
  for(const cfg of [{n:'penjaga'},{n:'tanpa-penjaga',ns:1}]){
  const p=await page(base({diff:'santai',hour:6,nextOffer:9999,day:30,money:20000000,rep:3.8,price:25000,pond:[1,1,1,1,0,0,0,0,0,0],...(cfg.ns?{built:{warung:true,aerator:true,aerator2:true,saung:true,joran:true,lampu:true,hatchery:true,bioflok:true,gudang:true,akuarium:true,surya:true}}:{}),staff:cfg.ns?[]:[{id:1,role:'penjaga',name:'Mang Ujang',gaji:60000,lelah:20,morale:70,off:false,since:1,raiseAt:40,core:true,skill:2}],staffSeq:1,plv:5,sop:{pakan:30,kuras:60,restock:'mix',dolomit:true,dewasa:true}}),0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  for(let i=0;i<14;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(80);}
  const r=JSON.parse(await ev(`(function(){const dl=document.getElementById('dlg');let ld=S.day,days=0,hrs=0,sum=0,mx=0,night=0,repLoss=0;
    for(let h=0;h<14*24;h++){
      for(let k=0;k<30&&!dl.hidden;k++){const c=document.querySelector('#dlgChoices:not([hidden]) button')||document.getElementById('dlgNext');if(!c)break;c.click();}
      if(S.hour>=7&&S.hour<=17){const n=(S.trash||[]).length;hrs++;sum+=n;mx=Math.max(mx,n);}
      const r0=S.rep,d0=S.day;__dbg.hour();
      if(S.day!==d0){days++;}
    }
    return JSON.stringify({days,avg:+(sum/Math.max(1,hrs)).toFixed(2),max:mx,cap:TRASH_CAP});})()`));
  // reputasi yang hilang karena sampah: penalti semalam (0,004/tumpukan, maks 0,03) + kepuasan (0,001/tumpukan/jam)
  r.satPenalty=+(r.avg*0.001*4).toFixed(4);res[cfg.n]=r;
  console.log(cfg.n,JSON.stringify(r));await p.close();}
  const P=res['penjaga'],N=res['tanpa-penjaga'];
  const ok=P.avg<=1.5&&P.max<=P.cap&&N.max<=N.cap&&P.avg<N.avg;
  console.log('SAMPAH',ok?'OK':'FAIL','rata-rata tumpukan di jam buka: dengan penjaga',P.avg,'tanpa penjaga',N.avg,'(batas',P.cap+')');
  console.log('ERRS',JSON.stringify(errs.slice(0,3)));await b.close();})();
