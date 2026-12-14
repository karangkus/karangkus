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
  const p=await page(base({hour:10,nextOffer:9999,pond:[1,1,1,0,0,0,0,0,0,0],staff:[{id:1,role:'penjaga',name:'Mang Ujang',gaji:60000,lelah:10,morale:70,off:false,since:1,raiseAt:40,core:true}],staffSeq:1,plv:5,pakan:60}),+(process.env.SPD||0));
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  const clr=async()=>{for(let i=0;i<12;i++){await p.evaluate(()=>{const w=document.getElementById('win');if(w&&!w.hidden)w.hidden=true;const d=document.getElementById('dlg');if(d.hidden)return;const c=document.querySelector('#dlgChoices:not([hidden]) button.ghost')||document.getElementById('dlgNext');c&&c.click();});await p.waitForTimeout(150);}};
  await clr();
  await p.evaluate(()=>__G3.setFollow(true));
  const go=async(x,z,tag)=>{await p.evaluate(([x,z])=>{__G3.focusTo(x,z);__G3.resetView();},[x,z]);await p.waitForTimeout(700);const l=await p.evaluate(()=>{const b=document.getElementById('heroAct');return b.hidden?'(hidden)':b.textContent;});console.log(tag,l);if(tag)await p.screenshot({path:D+'/s2_'+tag+'.png'});return l;};
  await go(4.6,19.6,'kades');
  await p.evaluate(()=>document.getElementById('heroAct').click());await p.waitForTimeout(600);await p.screenshot({path:D+'/s2_kadesdlg.png'});
  console.log('rel',await ev('Math.round(S.desa.rel*10)/10'),'dlg',await ev('!!dlg'));await clr();
  // pond feed
  const pp=await ev('JSON.stringify((()=>{const p=PONDS[1];return [p.x,p.z+p.rz+1.6];})())');const [px,pz]=JSON.parse(pp);
  await go(px,pz,'feed');await p.evaluate(()=>document.getElementById('heroAct').click());await p.waitForTimeout(300);console.log('fed',await ev('JSON.stringify(S.today.fedP)+" pakan "+S.pakan'));
  // trash
  await ev('S.trash=[];trashDay();');const tr=JSON.parse(await ev('JSON.stringify(S.trash)'));console.log('trash',tr.length);
  await go(tr[0].x,tr[0].z+0.4,'trash');await p.evaluate(()=>document.getElementById('heroAct').click());await p.waitForTimeout(300);console.log('trash after',await ev('S.trash.length'));
  // sawah
  await ev('doSawah("on");S.sawah.c=3;doSawah("mina");G3.sawahApply()');await go(10,-24,'sawah');
  await ev('S.sawah.c=23;sawahDay();');console.log('panen',await ev('JSON.stringify(S.sawah)'),await ev('S.gudang.dedak'));
  // visitor paths vs obstacles
  console.log('vis',await ev('(()=>{let bad=0,n=0;V.forEach(v=>{if(!v.g3)return;const pa=v.g3.path;for(let d=0;d<pa.L;d+=0.25){const q=(function(){let i=1;while(i<pa.cum.length-1&&pa.cum[i]<d)i++;const a=pa.pts[i-1],b=pa.pts[i],t=(d-pa.cum[i-1])/((pa.cum[i]-pa.cum[i-1])||1);return {x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t};})();n++;if(G3.obsHit(q.x,q.z))bad++;}});return V.length+" vis, "+bad+"/"+n+" titik di dalam bangunan";})()'));
  for(let i=0;i<20;i++)await ev('hourTick()');
  console.log('vis2',await ev('(()=>{let bad=0,n=0,who=[];V.forEach(v=>{if(!v.g3)return;const pa=v.g3.path;for(let d=0;d<pa.L;d+=0.25){let i=1;while(i<pa.cum.length-1&&pa.cum[i]<d)i++;const a=pa.pts[i-1],b=pa.pts[i],t=(d-pa.cum[i-1])/((pa.cum[i]-pa.cum[i-1])||1),x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;n++;if(G3.obsHit(x,z)){bad++;if(who.length<6)who.push(x.toFixed(1)+","+z.toFixed(1));}}});return V.length+" vis, "+bad+"/"+n+" "+who.join(" ");})()'));
  await p.evaluate(()=>{__G3.setFollow(false);__G3.__cam(-30,45,60,-10,10);});await p.waitForTimeout(800);await p.screenshot({path:D+'/s2_over.png'});
  await ev('S.sawah.c=4;S.sawah.pupuk=2;S.sawah.jaga=1');await p.evaluate(()=>{__G3.setFollow(true);document.querySelector('#hudDock [data-k=usaha]').click();});await p.waitForTimeout(500);await p.evaluate(()=>{const e=[...document.querySelectorAll('h3')].find(h=>/Sawah desa/.test(h.textContent));e&&e.scrollIntoView();});await p.waitForTimeout(300);await p.screenshot({path:D+'/s2_panel.png'});
  console.log('ERRS',JSON.stringify(errs));await b.close();})();
