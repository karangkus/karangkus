// Prolog baru (telepon, wasiat, 3 pertanyaan di teras; cabang lengkapnya di prolog.js), Tujuh Hari Pertama, penilaian bintang, Persimpangan jalur, Buku Catatan Aki, simpanan lama.
const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
const MOB=process.env.MOB==="1";const VP=MOB?{width:390,height:844}:{width:1360,height:860};const TG=MOB?"m":"d";
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[];
async function mk(){const ctx=await b.newContext({viewport:VP,hasTouch:MOB,isMobile:MOB});const p=await ctx.newPage();
  await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url();const f=u.includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
  await p.route('https://fonts.**',r=>r.abort());p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});return p;}
const p=await mk();const ev=c=>p.evaluate(c=>__dbg.ev(c),c);const R={};
await p.goto('file://'+D+'/t22.html');await p.waitForSelector('#title:not([hidden])');await p.waitForTimeout(700);
await p.fill('#tName','Nadia');await p.click('.avb[data-i="5"]');await p.click('[data-t="pg"][data-v="Neng"]');await p.click('[data-t="create"]');await p.waitForTimeout(300);await p.click('[data-t="new"]');
const want={kantor:1,telepon:1,kamar:1,bus:1,kolam:1};const seenBg={};let picks=[],texts=[];
if(process.env.SKIPPRO==='1'){for(let i=0;i<9;i++){const ch=await p.$$('.pro-ch button');if(ch.length){await ch[2].click();}else await p.click('#proBox');await p.waitForTimeout(150);}await p.click('#proSkip');}
for(let i=0;i<260;i++){await p.waitForTimeout(40);
  const st=await p.evaluate(()=>{const f=!!document.getElementById('proPond');const bg=(typeof __dbg!=='undefined')?__dbg.ev('pro&&pro.bg'):'';const t=document.getElementById('proText');const ch=[...document.querySelectorAll('.pro-ch button')].length;return {f,bg,t:t?t.textContent:'',ch};});
  if(st.f)break;if(st.bg&&want[st.bg]&&!seenBg[st.bg]){seenBg[st.bg]=1;await p.waitForTimeout(1300);await p.screenshot({path:'th_'+TG+'_pro_'+st.bg+'.png'});}
  if(st.ch){picks.push(st.t.slice(0,30));if(picks.length===1){await p.screenshot({path:'th_'+TG+'_pro_pilihan.png'});}const k=picks.length===2||picks.length===6?0:2;await p.evaluate(k=>document.querySelectorAll('.pro-ch button')[k].click(),k);await p.waitForTimeout(60);continue;}
  texts.push(st.t);await p.evaluate(()=>document.getElementById('proBox').click());}
R.picks=picks.length;R.bgs=Object.keys(seenBg).join(',');R.jang=texts.some(t=>/Neng/.test(t))&&!texts.some(t=>/\{Jang\}|\{nama\}/.test(t));
await p.fill('#proPond','KOLAM NADIA');await p.click('[data-d="normal"]');await p.click('#proGo');await p.waitForTimeout(1200);
const W=async()=>JSON.parse(await ev('JSON.stringify({sifat:S.w7&&S.w7.sifat,q:S.w7&&S.w7.q,day:S.day,hour:S.hour,c:S.w7&&S.w7.c,obj:S.w7&&S.w7.obj.length,st:S.w7&&S.w7.st,open:S.w7&&S.w7.open,fin:S.w7&&S.w7.fin,path:S.path,money:S.money,water:Math.round(S.water)})'));
await ev('speed=0');let w=await W();R.start=w;R.heart=await ev('pathHeart()');R.bukuKenangan=await ev('bukuHas("kenangan")');
const clr=async(n,pick)=>{for(let i=0;i<(n||25);i++){await ev('qPump(true)');const st=await p.evaluate(pick=>{const z=document.getElementById('zed');if(z&&!z.hidden){const k=document.querySelector('[data-z=ok]');k&&k.click();return 1;}const d=document.getElementById('dlg');if(d.hidden)return 0;const c=document.querySelectorAll('#dlgChoices:not([hidden]) button:not([disabled])');if(c.length){(c[pick||0]||c[0]).click();return 2;}document.getElementById('dlgNext').click();return 1;},pick);if(!st&&i>2)break;await p.waitForTimeout(70);}};
const day=async()=>{await ev('{const d=S.day;for(let i=0;i<40&&S.day===d;i++)hourTick();}');await clr(30);};
R.introLama=await p.evaluate(()=>{const d=document.getElementById('dlg');return !d.hidden&&/seharian kemarin/.test(document.getElementById('dlgText').textContent);});
await clr(20);
// panel Kelola hari ke-1
await ev('openPanel("kelola")');await p.waitForTimeout(500);await p.screenshot({path:'th_'+TG+'_kelola_h1.png'});R.box=await p.evaluate(()=>{const b=document.querySelector('.w7box');return b?b.innerText.slice(0,200):'';});await ev('closePanel()');
// interaksi 3D: dekati satu eceng gondok lalu tekan E
await p.evaluate(()=>__G3.setFollow(true));await p.waitForTimeout(300);
const o=JSON.parse(await ev('JSON.stringify(S.w7.obj.find(o=>o.k==="eceng"))'));const pp=JSON.parse(await ev('JSON.stringify([PONDS[0].x,PONDS[0].z])'));
const dx=o.x-pp[0],dz=o.z-pp[1],L=Math.hypot(dx,dz);await p.evaluate(([x,z])=>__G3.focusTo(x,z),[o.x+dx/L*2.4,o.z+dz/L*2.4]);await p.waitForTimeout(900);
R.heroLab=await p.evaluate(()=>{const b=document.getElementById('heroAct');return b.hidden?'':b.textContent;});await p.screenshot({path:'th_'+TG+'_3d_eceng.png'});
await p.evaluate(()=>document.getElementById('heroAct').click());await p.waitForTimeout(2300);R.eceng3d=+await ev('w7V("eceng")');
// sisanya lewat fungsi yang sama dengan tombol E
await ev('for(let k=0;k<20;k++){const i=S.w7.obj.findIndex(o=>o.k==="eceng");if(i<0)break;w7Obj(i);}');
await ev('S.stats.trash=(S.stats.trash||0)+6;talkKades();w7Check()');await clr(20);
w=await W();R.d1={c:w.c,water:w.water,st:w.st,vis:+await ev('S.stats.visitors||0')};
await day();await clr(30);R.malam1=await ev('bukuHas("dewa")');w=await W();R.d2start={day:w.day,st:w.st,obj:w.obj};
await ev('for(let k=0;k<5;k++){const i=S.w7.obj.findIndex(o=>o.k==="jebol"||o.k==="pintu");if(i<0)break;w7Obj(i);}');await ev('w7Act("oman")');await clr(10,0);
await day();await ev('w7Act("kuras")');await clr(15,0);R.d3={water:Math.round(+await ev('S.water')),konsumsi:await ev('S.w7.c.konsumsi'),joran:await ev('S.w7.c.joran')};
await day();await ev('w7Act("pasar")');await clr(15,0);await ev('w7Spawn();const i=S.w7.obj.findIndex(o=>o.k==="tebar");if(i>=0)w7Obj(i)');R.d4={bibit:+await ev('bibit()'),pakan:+await ev('S.pakan')};
await day();await ev('w7Act("saung");w7Act("warung")');await clr(10);await ev('const i=S.w7.obj.findIndex(o=>o.k==="papan");if(i>=0)w7Obj(i)');R.d5={saung:await ev('!!S.built.saung'),warung:await ev('!!S.built.warung')};
await day();await ev('S.stats.selfCatch=(S.stats.selfCatch||0)+3;w7Spawn()');R.antarN=+await ev('S.w7.obj.filter(o=>o.k==="antar").length');
await ev('for(let k=0;k<4;k++){const i=S.w7.obj.findIndex(o=>o.k==="antar");if(i<0)break;w7Obj(i);}');await ev('w7Act("asep")');await clr(15,0);
R.visBefore7=+await ev('S.stats.visitors||0');
await day();await ev('w7Act("harga")');for(let i=0;i<3&&+await ev('S.hour')<8;i++){await ev('hourTick()');}await clr(20);R.open=await ev('!!S.w7.open');R.rate7=+await ev('arrivalRate()');
await ev('S.stats.served=(S.stats.served||0)+10;w7Check()');
await ev('openPanel("kelola")');await p.waitForTimeout(400);await p.screenshot({path:'th_'+TG+'_kelola_h7.png'});await ev('closePanel()');
await ev('for(let i=0;i<14&&!S.w7.finQ;i++)hourTick();');
// penilaian + persimpangan: buka dialog satu per satu, screenshot pilihan jalur
let shot=0;for(let i=0;i<40;i++){await ev('qPump(true)');const s=await p.evaluate(()=>{const d=document.getElementById('dlg');if(d.hidden)return '';return document.getElementById('dlgChap').textContent+'|'+[...document.querySelectorAll('#dlgChoices:not([hidden]) button')].map(b=>b.textContent).join(';');});
  if(!s){await p.waitForTimeout(80);continue;}if(s.includes('ke mana')){R.pathOpts=s.split('|')[1];if(!shot){shot=1;await p.screenshot({path:'th_'+TG+'_jalur.png'});}const bs=await p.$$('#dlgChoices button');await bs[2].click();await p.waitForTimeout(200);continue;}
  await p.evaluate(()=>document.getElementById('dlgNext').click());await p.waitForTimeout(70);if(+await ev('S.w7.fin?1:0')&&i>5&&await p.evaluate(()=>document.getElementById('dlg').hidden))break;}
await clr(10);w=await W();R.end={path:w.path,fin:w.fin,stars:await ev('S.w7.stars'),hari7:await ev('bukuHas("hari7")'),pm:await ev('JSON.stringify(PM.sungai[pmStage("sungai")].t)')};
await day();R.d8={day:+await ev('S.day'),wt:await ev('!!S.wt'),rate:+await ev('arrivalRate()').then(x=>Math.round(x*100)/100)};
await ev('tab="cerita";openPanel("cerita")');await p.waitForTimeout(500);R.buku=await p.evaluate(()=>{const b=document.querySelector('.buku');return b?b.querySelectorAll('details').length+':'+b.querySelectorAll('summary.lock').length:'';});
await p.evaluate(()=>{const d=document.querySelector('.buku details');if(d)d.open=true;const s=document.querySelector('.buku');if(s)s.scrollIntoView();});await p.waitForTimeout(300);await p.screenshot({path:'th_'+TG+'_buku.png'});
// simpanan lama: hari ke-20 tanpa w7 → Buku Aki terisi, jalur sungai tampil di Usaha
await ev('S.w7=null;S.buku=null;S.day=20;hourTick()');await clr(10);R.old={buku:+await ev('Object.keys(S.buku.p).length'),sungaiCard:await ev('pathHTML().includes("Penjaga Sungai")')};
console.log(JSON.stringify(R));
const ok=!R.introLama&&R.picks===6&&R.jang&&R.start.sifat==='rindu'&&R.start.q.sungai===3&&R.heart==='sungai'&&R.bukuKenangan&&R.box.includes('Hari ke-1')&&/eceng/i.test(R.heroLab)&&R.eceng3d>=1&&R.d1.c.eceng===12&&R.d1.vis===0&&R.malam1&&R.d2start.day===2&&R.d3.water>=90&&R.d3.konsumsi&&R.d4.bibit>=50&&R.d5.saung&&R.d5.warung&&R.antarN===3&&R.visBefore7===0&&R.open&&R.rate7>0&&/💛/.test(R.pathOpts.split(';')[2]||'')&&R.end.path==='sungai'&&R.end.fin&&R.end.stars===3&&R.end.hari7&&R.d8.day===8&&R.d8.wt&&R.old.buku>=6&&R.old.sungaiCard&&!errs.length;
console.log(ok?'TUJUH HARI OK':'TUJUH HARI GAGAL');console.log('ERRS',JSON.stringify(errs));await b.close();})();
