// Dana Warga: bagi hasil mingguan sejak menjabat, lalu membangun/memperluas program sesudah 30 hari. MOB=1 = HP.
const {open}=require('./lib.js');const fs=require('fs');const F=n=>JSON.parse(fs.readFileSync(__dirname+'/../../contoh/'+n)).state;
(async()=>{const st=F('simpanan-setelah-menjabat.json');const {p,ev,clr,shot,done}=await open(st,0);const R={},C={};await p.waitForTimeout(900);await clr();const J=async x=>JSON.parse(await ev('JSON.stringify('+x+')'));
/* rumus: pekan sepi gratis, naik terus, dan pemilik selalu masih kebagian */
R.bagi=await J('[0,-5e6,15e6,52500000,90e6,200e6].map(dwBagi)');C.sepi=R.bagi[0]===0&&R.bagi[1]===0&&R.bagi[2]===0;C.rumus=R.bagi[3]===18750000&&R.bagi[4]===45000000;C.sisa=R.bagi.every((b,i)=>b<=[0,0,15e6,52500000,90e6,200e6][i]);
/* setoran mingguan: hadiah dan belanja bangunan tidak ikut dihitung, setoran lalu dan titipan ditambahkan kembali */
R.pekan=await J(`(function(){const J=JB(),w0=S.fin.weeks;S.fin.weeks=[{w:1,inc:{tiket:120e6,hadiah:9e6},exp:{ops:30e6,bangun:50e6,desa:7e6},i:129e6,e:87e6}];S.money=200e6;J.dwL=4e6;J.dwT=3e6;J.dw=0;dwWeek();const a=[J.dw,S.money,J.dwU,J.dwT];S.money=10e6;J.dwL=7e6;J.dw=0;dwWeek();a.push(S.money);S.fin.weeks=[{w:1,inc:{tiket:5e6},exp:{ops:30e6},i:5e6,e:30e6}];const m=S.money;J.dwL=0;dwWeek();a.push(S.money===m);S.fin.weeks=w0;return a;})()`);
C.hitung=R.pekan[2]===90e6&&R.pekan[0]===45000000&&R.pekan[1]===155e6&&R.pekan[3]===0;C.tekor=R.pekan[4]===5e6&&R.pekan[5];
/* tawaran kota tidak lagi jadi tambang uang bagi kepala desa */
R.kota=await J(`(function(){const g=()=>{S.kt={no:0,yes:g.y,next:0};QUEUE.length=0;kotaTawar();const q=QUEUE.pop();const m=S.money;q.ev.opts[1].fx();return S.money-m;};g.y=0;const a=g();g.y=1;return [a,g()];})()`);C.kota=R.kota[0]===12e6&&R.kota[1]===6e6;
/* panel */
await ev("S.money=300e6;JB().dw=90e6;JB().dwL=30e6;JB().dwU=68e6;QUEUE.length=0;CQ.length=0;cardHide();openPanel('usaha:balai')");await p.waitForTimeout(700);
R.lv=await J('Object.keys(JBP).map(id=>id+dwLv(id))');C.daftar=await p.evaluate(()=>document.querySelectorAll('[data-act=jbpilih][data-arg$=":warga"]').length)===(+await ev('dwSisa().length'));C.kunci=await ev("[...document.querySelectorAll('[data-act=jbpilih][data-arg$=\":warga\"]')].every(b=>b.disabled===(dwHarga(b.dataset.arg.split(':')[0])>JB().dw))");
C.lebar=await p.evaluate(()=>[...document.querySelectorAll('#pane .sec')].every(e=>e.scrollWidth<=e.clientWidth+1));C.teks=!/undefined|NaN|null/.test(await p.evaluate(()=>document.querySelector('#pane').textContent));
await p.evaluate(()=>document.getElementById('dwSec').scrollIntoView());await p.waitForTimeout(300);await shot('dana_warga');
await p.evaluate(()=>document.querySelector('[data-arg="x:titip"]').click());C.titip=+await ev('S.money')===285e6&&+await ev('JB().dw')===105e6;
/* bangun yang belum ada, lalu perluas yang sudah ada */
const jalan=`(function(id){dwBangun(id);const J=JB(),j=J.j,fin=j&&j.fin;S.day=fin;S.hour=9;QUEUE.length=0;jbHour();const q=QUEUE.find(q=>q.id==='jb_usai');const t=q&&q.lines.every(l=>l[0]&&l[1]&&!/undefined/.test(l[1]));QUEUE.length=0;return [!!j,!J.j,dwLv(id),J.hs.filter(x=>x.id===id).length,!!t];})`;
const baru=await ev("Object.keys(JBP).find(id=>dwLv(id)===0)"),ada=await ev("Object.keys(JBP).find(id=>dwLv(id)===1)");R.id=[baru,ada];await ev('JB().dw=300e6');const n0=+await ev('G3.jbN()');
R.baru=await J(jalan+`('${baru}')`);C.baru=R.baru.join()==='true,true,1,1,true';const u0=await J('JB().u');R.luas=await J(jalan+`('${ada}')`);C.luas=R.luas.join()==='true,true,2,1,true';C.tigaD=+await ev('G3.jbN()')===n0+1;const u1=await J('JB().u');C.naik=['s','l','e','p'].some(k=>u1[k]>u0[k])&&['s','l','e','p'].every(k=>u1[k]>=u0[k]);
C.kurang=await ev("(function(){JB().dw=1000;const n=JB().D.length;dwBangun(dwSisa()[0]);return !JB().j&&JB().D.length===n;})()");
C.simpan=await ev("merge(JSON.parse(JSON.stringify(S))).pim.jb.hs.some(q=>q.lv===2)");
/* semua selesai */
await ev("Object.keys(JBP).forEach(id=>{const q=JB().hs.find(x=>x.id===id);if(q)q.lv=2;else JB().hs.push({id,at:G3.jbTempat(id),lv:2});G3.jbSync();});JB().u={s:90,l:90,e:90,p:90};JB().nt='belajar';dwNaik();CQ.length=0;cardHide();closePanel();openPanel('usaha:balai')");await p.waitForTimeout(500);C.tamat=await ev("JB().nt==='mandiri'")&&await p.evaluate(()=>/Semua program sudah berdiri/.test(document.querySelector('#pane').textContent));await shot('dana_warga_akhir');
await ev("closePanel();const c=JB().hs[0].at;G3.focusTo(c[0],c[1]+3)");await p.waitForTimeout(1500);await shot('dana_warga_3d');
await done(R,C,'DANA OK');})().catch(e=>{console.log('GAGAL',e.message);process.exit(1);});
