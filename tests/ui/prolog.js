// Prolog wasiat: dua cabang (langsung resign / pikir dulu), dampak pilihan, panggilan Jang-Neng, dan adegan lanjutannya.
const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
const MOB=process.env.MOB==='1',TG=MOB?'m':'d';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[];
async function run(o){const ctx=await b.newContext({viewport:MOB?{width:390,height:844}:{width:1360,height:860},hasTouch:MOB,isMobile:MOB});const p=await ctx.newPage();const R={},ev=c=>p.evaluate(c=>__dbg.ev(c),c);
  await p.route('https://cdn.jsdelivr.net/**',r=>{const f=r.request().url().includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
  await p.route('https://fonts.**',r=>r.abort());p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
  await p.goto('file://'+D+'/t22.html');await p.waitForSelector('#title:not([hidden])');await p.waitForTimeout(500);
  await p.fill('#tName','Sari');await p.click('.avb[data-i="'+o.av+'"]');R.def=await p.evaluate(()=>document.querySelector('[data-t=pg][aria-pressed=true]').textContent);
  if(o.pg)await p.click('[data-t=pg][data-v='+o.pg+']');if(o.tag==='A')await p.screenshot({path:'pro_'+TG+'_akun.png'});
  await p.click('[data-t=create]');await p.waitForTimeout(200);await p.click('[data-t=new]');
  const T=[],bg=new Set(),picks=[];R.fit=true;
  for(let i=0;i<200;i++){await p.waitForTimeout(25);if(await p.$('#proPond'))break;
    // klik pertama menuntaskan ketikan
    if(await ev('!!(pro&&pro.tw)'))await p.evaluate(()=>document.getElementById('proBox').click());
    const st=await p.evaluate(()=>{const r=document.getElementById('proBox').getBoundingClientRect();return {t:document.getElementById('proText').textContent,n:(document.querySelector('.pro-name')||{}).textContent,top:r.top,bot:innerHeight-r.bottom,ch:document.querySelectorAll('.pro-ch button').length};});
    const k=await ev('pro.bg');T.push(k+'|'+st.n+'|'+st.t);if(st.top<0||st.bot<0)R.fit=false;
    if(!bg.has(k)||/amplop|Rumah ini|Jadi bagaimana|Aki! Ikannya/.test(st.t)){bg.add(k);if(o.shot){await p.waitForTimeout(1250);await p.screenshot({path:'pro_'+TG+'_'+o.tag+'_'+String(T.length).padStart(2,'0')+'_'+k+'.png'});}}
    if(st.ch){const c=o.pick[picks.length]||0;picks.push(st.ch);await p.evaluate(c=>document.querySelectorAll('.pro-ch button')[c].click(),c);}
    else await p.evaluate(()=>document.getElementById('proBox').click());}
  R.picks=picks.join();R.bg=[...bg].join();const all=T.join('\n');R.T=all;R.kurung=/[{}]|undefined/.test(all);
  await p.click('#proGo');await p.waitForTimeout(800);await ev('speed=0');
  Object.assign(R,JSON.parse(await ev("JSON.stringify({sifat:S.w7.sifat,wasiat:S.w7.wasiat,rel:DS().rel,money:S.money,asep:hati('asep'),buku:bukuHas('kenangan')})")));
  R.set=await (async()=>{await ev("showSet()");const a=await p.evaluate(()=>document.querySelector('[data-sg=pg][aria-pressed=true]').textContent);await p.evaluate(()=>document.querySelector('[data-sg=pg][data-v=Jang]').click());const c=await ev('proJang()');const s=await p.evaluate(()=>JSON.parse(localStorage.kp_prof).list[0].pg);await p.evaluate(()=>document.getElementById('setX').click());return a+c+s;})();
  await ev("QUEUE.length=0;dlg=null;S.day=2;w7Morning()");R.laci=await ev("JSON.stringify([dlg&&dlg.sc,QUEUE.find(q=>q.id==='w7d2')])");
  await ev("QUEUE.length=0;dlg=null;S.day=6;S.w7.c.asep=0;w7Act('asep')");R.asepT=await ev("(dlg&&dlg.ev?dlg.ev.text:(QUEUE[0]&&QUEUE[0].ev||{}).text)||document.getElementById('dlgText').textContent");
  await ctx.close();return R;}
const [A,B,C]=await Promise.all([run({tag:'A',av:5,pg:'Neng',pick:[0,0,2,2,2,0],shot:1}),run({tag:'B',av:0,pick:[1,1,1,0,0,0,1],shot:1}),run({tag:'C',av:1,pick:[2,0,0,0,0,0]})]);
const cek={A_def:A.def==='Jang',A_neng:/mengganggu malam-malam begini, Neng/.test(A.T)&&!/Jang/.test(A.T),A_cab:/Demi kolam/.test(A.T)&&!/tiga hari/.test(A.T),A_picks:A.picks==='3,2,3,3,3,2',A_dampak:A.sifat==='rendah'&&A.wasiat==='resign'&&A.rel===58&&A.asep===0,
  B_cab:/Menginaplah tiga hari/.test(B.T)&&/warna yang lebih hidup, Pak|satu kursi kosong/.test(B.T)&&/Kali ini jarinya tidak ragu/.test(B.T)&&!/Demi kolam/.test(B.T),B_picks:B.picks==='3,2,2,3,3,3,2',B_dampak:B.sifat==='ambisius'&&B.wasiat==='pikir'&&B.rel===50&&B.asep===1&&B.money===A.money+150000,B_jang:/Jang/.test(B.T)&&!/Neng/.test(B.T),
  C:C.def==='Neng'&&C.sifat==='rindu'&&C.buku&&!A.buku,bg:['makam','teras','surat','wasiat','kenangan'].every(k=>A.bg.includes(k)),kecil:/Sari kecil/.test(A.T),surat:/Surat Aki/.test(A.T),
  kurung:!A.kurung&&!B.kurung,fit:A.fit&&B.fit,set:A.set==='NengJangJang',laci:/Di lacinya/.test(A.laci)&&/Tugas utama/.test(A.laci)&&/Sari membereskan/.test(A.laci),asep:/beneran buka lagi/.test(B.asepT)&&!/beneran/.test(A.asepT)&&/mancing/.test(A.asepT)};
const bad=Object.keys(cek).filter(k=>!cek[k]);for(const r of [A,B,C]){if(!bad.length)delete r.T;delete r.laci;}console.log(JSON.stringify([A,B,C]));if(bad.length)console.log('gagal: '+bad.join(', '));
console.log(!bad.length&&!errs.length?'PROLOG OK':'PROLOG GAGAL');console.log('ERRS',JSON.stringify(errs));await b.close();})();
