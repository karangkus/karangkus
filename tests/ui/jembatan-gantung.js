// Tokoh berjalan pulang-pergi di atas jembatan gantung Kali Cikalong tanpa tercebur
const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];const MOB=process.env.MOB==='1',TG=MOB?'m':'d';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[],bad=[];
const ok=(c,m)=>{console.log(c?'✓':'✗',m);if(!c)bad.push(m);};
const p=await b.newPage({viewport:MOB?{width:390,height:844}:{width:1000,height:640},hasTouch:MOB,isMobile:MOB});
await p.route('https://cdn.jsdelivr.net/**',r=>{const f=r.request().url().includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
await p.route('https://fonts.**',r=>r.abort());p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.addInitScript(()=>{window.claude={hot:{snapshot(fn){window.__snap=fn;},ready(cb){window.__ready=cb;}}};});
await p.goto('file://'+D+'/t22.html');await p.waitForTimeout(500);
const st=JSON.parse(fs.readFileSync(__dirname+'/../../contoh/simpanan-babak-6.json','utf8'));
await p.evaluate(s=>window.__ready({state:s,speed:0}),st.state||st.S||st);await p.waitForTimeout(700);
const ev=c=>p.evaluate(c=>__dbg.ev(c),c);
await p.evaluate(()=>{__dbg.ev('speed=0;QUEUE.length=0;CQ.length=0;S.trash=[]');for(const i of ['dlg','win'])document.getElementById(i).hidden=true;__G3.setFollow(true);});
const pos=()=>p.evaluate(()=>__G3.heroXZ());const near=(x,z)=>p.evaluate(([x,z])=>__G3.rivNear(x,z).d,[x,z]);const put=(x,z)=>p.evaluate(([x,z])=>__G3.focusTo(x,z),[x,z]);
/* jembatan gantung: dibangun dulu, lalu tokoh berjalan pulang-pergi di atas gelagarnya */
await ev("S.leg={cur:null,left:0,done:{jembatan:1}};G3.syncBuilt()");
const jg=await p.evaluate(()=>{const c=__G3.seberang.find(c=>c.k==='gantung');return {a:c.a,b:c.b,on:c.on()};});ok(jg.on,'jembatan gantung aktif setelah dibangun');
for(const [n,dari,ke] of [['berangkat',jg.a,jg.b],['pulang',jg.b,jg.a]]){
  const L=Math.hypot(ke[0]-dari[0],ke[1]-dari[1]),ux=(ke[0]-dari[0])/L,uz=(ke[1]-dari[1])/L,s0=Math.sign(await near(dari[0],dari[1]));
  await put(dari[0]-ux*2,dari[1]-uz*2);await p.waitForTimeout(300);await p.evaluate(q=>__G3.walkTo(q[0],q[1]),[ke[0]+ux*2,ke[1]+uz*2]);
  let ymid=9,off=0,foto=false,air=0,diam=0,q=await pos();
  for(const T0=Date.now();Date.now()-T0<25000;){await p.waitForTimeout(60);const c=await pos(),u=((c[0]-dari[0])*ux+(c[1]-dari[1])*uz)/L,d=Math.abs((c[0]-dari[0])*uz-(c[1]-dari[1])*ux);
    if(await p.evaluate(([x,z])=>__G3.inKali(x,z),c))air++;
    if(u>0.3&&u<0.7){ymid=Math.min(ymid,c[2]);off=Math.max(off,d);if(!foto){foto=true;await p.screenshot({path:D+'/sgs_gantung_'+n+'_'+TG+'.png'});}}
    if(Math.hypot(c[0]-q[0],c[1]-q[1])<0.02){if(++diam>12)break;}else diam=0;q=c;}
  const dq=await near(q[0],q[1]);ok(Math.sign(dq)===-s0&&Math.abs(dq)>4,'jembatan gantung '+n+': sampai di seberang '+q.map(v=>v.toFixed(1)));
  ok(foto&&ymid>0.4&&ymid<1.2,'jembatan gantung '+n+': kaki di atas gelagar (tinggi '+ymid.toFixed(2)+')');
  ok(!air&&off<0.9,'jembatan gantung '+n+': tidak tercebur, menyimpang '+off.toFixed(2)+' m');}
console.log('ERRS',JSON.stringify(errs.slice(0,5)));console.log(bad.length||errs.length?'JEMBATAN GANTUNG GAGAL '+bad.join(' | '):'JEMBATAN GANTUNG OK');await b.close();process.exit(bad.length||errs.length?1:0);})();
