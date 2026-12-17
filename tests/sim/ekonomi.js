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
  const out={};
  for(const diff of ['santai','normal','sulit']){
  const p=await page(base({diff,hour:6,nextOffer:9999,day:30,money:20000000,rep:3.8,pond:[1,1,1,1,0,0,0,0,0,0],staff:[{id:1,role:'penjaga',name:'Mang Ujang',gaji:60000,lelah:20,morale:70,off:false,since:1,raiseAt:40,core:true,skill:2}],staffSeq:1,plv:5,sop:{pakan:30,kuras:60,restock:'mix',dolomit:true,dewasa:true}}),0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{await p.evaluate(()=>{for(let i=0;i<20;i++){const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();}});};
  await clr();
  const rows=JSON.parse(await ev(`(function(){const rows=[];let ld=S.day,err='';
    const dl=document.getElementById('dlg');
    for(let h=0;h<30*24&&rows.length<30;h++){
      for(let k=0;k<30&&!dl.hidden;k++){const c=document.querySelector('#dlgChoices:not([hidden]) button')||document.getElementById('dlgNext');if(!c)break;c.click();}
      const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;
      if(S.hour>=8&&S.hour<17&&V.length)S.stats.served=(S.stats.served||0)+1;
      (S.orders||[]).slice().forEach(o=>{if(o.st==='offer'&&S.fish[o.t]>=ordNeed(o)*1.5)ordAct('ordacc',o.id);else if(o.st==='on'&&S.fish[o.t]>=ordNeed(o))ordAct('ordsend',o.id);});
      try{__dbg.hour();}catch(e){err=e.message;}
      if(S.day!==ld){ld=S.day;rows.push({d:S.day,m:S.money,rep:+S.rep.toFixed(2),vis:S.stats.visitors,ad:adults(),w:Math.round(S.water),lost:S.lost||0,wt:(S.stats.wtOk||0)+'/'+(S.stats.wtFail||0)+(S.wt?':'+S.wt.k:''),path:S.path||'',err,h:JSON.stringify(S.wtHist||[])});if(S.lost)break;}
    }return JSON.stringify(rows);})()`));
  const m0=rows.length?rows[0].m:0;
  out[diff]={rows:rows.filter((_,i)=>i%5===4||i===rows.length-1),m0};
  const mm=rows.map(r=>r.m);out[diff].perDay=Math.round((mm[mm.length-1]-m0)/mm.length);
  await p.close();}
  console.log(JSON.stringify(out,null,0).replace(/\],/g,'],\n'));const lost=Object.entries(out).filter(([d,v])=>d!=='sulit'&&v.rows.some(r=>r.lost)).map(([d])=>d);
  const lastRep=d=>{const r=out[d].rows;return r.length?r[r.length-1].rep:0;};
  const ok=!lost.length&&Object.values(out).every(v=>v.perDay>0)&&lastRep('santai')>=1.5;
  console.log('TARGET',Object.entries(out).map(([d,v])=>d+' '+JSON.parse(v.rows[v.rows.length-1].h).map(x=>x.k+(x.ok?'✓':'✗')).join(' ')).join(' | '));console.log('BAL',ok?'OK':'FAIL','reputasi akhir santai',lastRep('santai'),'normal',lastRep('normal'),'| per hari: santai',out.santai.perDay,'normal',out.normal.perDay,'sulit',out.sulit.perDay,lost.length?'kalah:'+lost:'');
  console.log('ERRS',JSON.stringify(errs.slice(0,5)));await b.close();})();
