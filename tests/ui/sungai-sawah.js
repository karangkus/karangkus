// Sawah melengkung dan Kali Cikalong: ujung sungai pas di tepi pulau, sungai menghalangi tokoh, bisa diseberangi lewat batu loncatan, saluran irigasi diarungi, ikan sungai berenang
const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];const MOB=process.env.MOB==='1',TG=MOB?'m':'d';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[],bad=[];
const ok=(c,m)=>{console.log(c?'✓':'✗',m);if(!c)bad.push(m);};
const p=await b.newPage({viewport:MOB?{width:390,height:844}:{width:1440,height:860},hasTouch:MOB,isMobile:MOB});
await p.route('https://cdn.jsdelivr.net/**',r=>{const f=r.request().url().includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
await p.route('https://fonts.**',r=>r.abort());p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.addInitScript(()=>{window.claude={hot:{snapshot(fn){window.__snap=fn;},ready(cb){window.__ready=cb;}}};});
await p.goto('file://'+D+'/t22.html');await p.waitForTimeout(500);
const st=JSON.parse(fs.readFileSync(__dirname+'/../../contoh/simpanan-babak-6.json','utf8'));
await p.evaluate(s=>window.__ready({state:s,speed:0}),st.state||st.S||st);await p.waitForTimeout(700);
const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
await p.evaluate(()=>{__dbg.ev('speed=0;QUEUE.length=0;CQ.length=0;S.trash=[]');for(const i of ['dlg','win'])document.getElementById(i).hidden=true;__G3.setFollow(true);});
const G=await p.evaluate(()=>{const g=__G3;return {n:g.sawahCells.length,w:g.sawahCells.map(c=>+(c.xr-c.xl).toFixed(1)),poly:g.sawahCells.map(c=>c.poly),seb:g.seberang.map(c=>({a:c.a,b:c.b,k:c.k,on:c.on()})),R:g.riverPts};});
ok(G.n>=45,'jumlah petak sawah '+G.n);ok(new Set(G.w).size>=3,'lebar petak bervariasi: '+[...new Set(G.w)].join(' '));
const el=q=>(q[0]/104)**2+((q[1]-10)/70)**2;ok(G.poly.every(P=>P.every(q=>el(q)<1)),'semua petak di dalam pulau');
const dR=q=>Math.min(...G.R.map(r=>Math.hypot(r[0]-q[0],r[1]-q[1])));ok(G.poly.every(P=>P.every(q=>dR(q)>4)),'tidak ada petak di sungai');
/* tokoh: dt disimulasikan lewat heroStep asli, jadi tunggu sampai berhenti */
const put=(x,z)=>p.evaluate(([x,z])=>__G3.focusTo(x,z),[x,z]);const pos=()=>p.evaluate(()=>__G3.heroXZ());const near=(x,z)=>p.evaluate(([x,z])=>__G3.rivNear(x,z).d,[x,z]);
const stop=async(ms)=>{let a=await pos(),n=0,ymax=0;for(let t=0;t<ms;t+=250){await p.waitForTimeout(250);const c=await pos();ymax=Math.max(ymax,c[2]);if(await p.evaluate(([x,z])=>__G3.inKali(x,z),c))bad.push('tokoh berada di air '+c);if(Math.hypot(c[0]-a[0],c[1]-a[1])<0.02){if(++n>9)break;}else n=0;a=c;}return a;};
await put(82,-2);const m0=await pos();ok(await p.evaluate(q=>!__G3.inKali(q[0],q[1]),m0),'tokoh tidak ditaruh di tengah sungai');
const mid=G.R[90];await put(mid[0],mid[1]);const m1=await pos();ok(Math.abs(await near(m1[0],m1[1]))>4,'ketuk tengah sungai → berdiri di tepi');
/* dorong terus ke timur dengan joystick di tempat tanpa penyeberangan */
await put(G.R[100][0]-6,G.R[100][1]);await p.evaluate(()=>{__G3.joy.x=1;});await stop(3500);await p.evaluate(()=>{__G3.joy.x=0;});const m2=await pos();ok(await near(m2[0],m2[1])<0,'sungai menahan tokoh ('+m2.map(v=>v.toFixed(1))+')');
for(const c of G.seb.filter(c=>c.k==='batu')){await put(c.a[0]-1.5,c.a[1]);await p.evaluate(q=>__G3.walkTo(q[0]+1.2,q[1]),c.b);await stop(16000);const q=await pos();ok(await near(q[0],q[1])>4,'menyeberang batu loncatan ke '+q.map(v=>v.toFixed(1)));
  const o=(c.a[0]+c.b[0])/2,w=(c.a[1]+c.b[1])/2;ok(await p.evaluate(([x,z])=>!__G3.inKali(x,z),[o,w]),'batu loncatan bisa diinjak');}
ok(G.seb.some(c=>c.k==='gantung'),'jembatan gantung terdaftar sebagai penyeberangan (aktif: '+(G.seb.find(c=>c.k==='gantung')||{}).on+')');
const irW=await p.evaluate(()=>__G3.sawahW(12,-42));await put(irW[0],irW[1]);await p.waitForTimeout(400);ok((await pos())[2]<-0.2,'terbenam sebetis di saluran irigasi');
await p.screenshot({path:D+'/sgs_irigasi_'+TG+'.png'});
const f0=await p.evaluate(()=>__G3.rivFish.map(f=>f.s));await p.waitForTimeout(1500);const f1=await p.evaluate(()=>__G3.rivFish.map(f=>f.s));ok(f0.filter((s,i)=>Math.abs(s-f1[i])>0.05).length>f0.length*0.8,'ikan sungai berenang ('+f0.length+' ekor)');
await put(G.seb[1].a[0],G.seb[1].a[1]);await p.waitForTimeout(1800);await p.screenshot({path:D+'/sgs_sungai_'+TG+'.png'});
await p.evaluate(q=>__G3.walkTo(q[0],q[1]),[G.seb[1].b[0]+1,G.seb[1].b[1]]);await p.waitForTimeout(1200);await p.screenshot({path:D+'/sgs_batu_'+TG+'.png'});
console.log('ERRS',JSON.stringify(errs.slice(0,5)));console.log(bad.length||errs.length?'SUNGAI SAWAH GAGAL '+bad.join(' | '):'SUNGAI SAWAH OK');await b.close();process.exit(bad.length||errs.length?1:0);})();
