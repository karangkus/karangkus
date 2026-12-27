// Pemberitahuan satu per satu (dialog, kartu, toast tidak bertumpuk, ada jeda), biaya pekan pertama ringan, dan acara desa bisa diikuti tanpa uang (tenaga, waktu, ikan, tempat)
const {open,TG}=require('./lib.js');
(async()=>{const {p,ev,shot,done}=await open(null,0);const R={},C={};
const vis=()=>p.evaluate(()=>({d:!document.getElementById('dlg').hidden,k:!document.getElementById('mcard').hidden,t:document.querySelectorAll('#toasts .toast').length+(document.getElementById('lvpop').hidden?0:1)}));
const adaDlg=()=>p.waitForFunction(()=>!document.getElementById('dlg').hidden,null,{timeout:9000});
const klik=()=>p.evaluate(()=>document.getElementById('dlgNext').click());
const bersih="QUEUE.length=0;CQ.length=0;TQ.length=0;dlg=null;$('#dlg').hidden=true;cardHide();";
await ev("proDone('normal','KOLAM UJI');speed=0;S.zoneDone=true");await p.evaluate(()=>{document.getElementById('title').hidden=true;});await adaDlg();
for(let i=0;i<12&&(await vis()).d;i++)await klik();
/* ketukan yang tak sengaja: dialog yang baru muncul tidak langsung maju */
await ev("QUEUE.length=0;CQ.length=0;TQ.length=0;dlgLast=-1e9;nightT=0;QUEUE.push({id:'x',chat:1,title:'Uji',lines:[['kades','satu'],['kades','dua']]})");
await adaDlg();await ev('dlgT0=performance.now()+9e4');await p.click('#dlgNext');C.klikDini=(await p.textContent('#dlgStep')).startsWith('1 /');
await ev('dlgT0=performance.now()-700');await p.click('#dlgNext');C.klikNormal=(await p.textContent('#dlgStep')).startsWith('2 /');
/* dialog kedua tidak menimpa dialog yang sedang terbuka */
await ev("openScene({id:'y',chat:1,title:'Kedua',lines:[['siti','halo']]})");
C.tidakMenimpa=/dua/.test(await p.textContent('#dlgText'))&&(await ev('QUEUE[0]&&QUEUE[0].id'))==='y';
/* serbuan pemberitahuan: tak pernah dua sekaligus, dan ada jeda setelah dialog ditutup */
await ev("card('📋','Kartu A','isi',null,'new');card('📋','Kartu B','isi',null,'new');inputT=-1e9;toast('Toast A','isi');toast('Toast B','isi');lvPop(2,1000,[])");
await klik();await ev('inputT=-1e9');
const t0=Date.now(),urut=[];let maks=0,prev='',jeda=null;
while(Date.now()-t0<26000){const v=await vis(),n=(v.d?1:0)+(v.k?1:0)+v.t;maks=Math.max(maks,n);
  const s=v.d?'dialog':v.k?'kartu':v.t?'toast':'';
  if(s&&s!==prev){urut.push(s+'@'+((Date.now()-t0)/1000).toFixed(1));if(jeda==null&&s!=='toast')jeda=Date.now()-t0;}
  prev=s;await p.waitForTimeout(100);}
R.urut=urut.join(' ');C.satuPerSatu=maks===1;C.adaJeda=jeda==null||jeda>=8000;C.antreJalan=urut.length>=2;
/* biaya: hari kolam tutup gratis, sewa minggu pertama bebas, tiket pertama masuk akal */
await ev(bersih);const m0=+await ev('S.money');
await ev('{const d=S.day;for(let i=0;i<40&&S.day===d;i++)hourTick();nightT=0}');C.hariTutupGratis=+await ev('S.money')===m0;
await ev("S.day=7;w7Act('harga')");R.tiket=+await ev('S.price');C.tiket=R.tiket>=10000&&R.tiket<=20000;
C.sewa1=+await ev('S.day=8,sewaMinggu()')===0;C.sewa2=+await ev('S.day=15,sewaMinggu()')>0;
await ev(bersih+"w7Act('kuras')");const m1=+await ev('S.money');
await p.evaluate(()=>[...document.querySelectorAll('#dlgChoices button')].find(b=>b.textContent.includes('memasak')).click());
C.konsumsiGratis=+await ev('S.w7.c.konsumsi')===1&&+await ev('S.money')===m1;
/* tiap musyawarah punya dua pilihan gratis yang benar-benar ikut serta */
await p.waitForTimeout(400);await ev(bersih+'S.w7.fin=1;S.w7.open=1;S.day=23;S.hour=9;S.fish.lele=300;S.money=0;G3.syncBuilt()');
const N=+await ev('MD.length'),macet=[];
for(let i=0;i<N;i++)for(let k=0;k<2;k++){const r=JSON.parse(await ev('(function(){S.desa=null;S.bakti=null;const t=MD['+i+'],o=mdEvent(t).opts['+k+'],m=S.money,r0=DS().rel;o.fx(S);const n=S.bakti?S.bakti.obj.length:0,kering=S.bakti?S.bakti.obj.every(o=>!G3.inKali(o.x,o.z)):true;while(S.bakti)baktiObj(0);return JSON.stringify({id:t.id,biaya:o.cost?o.cost():0,done:!!DS().done[t.id],rel:DS().rel-r0,m:S.money-m,n,kering});})()'));
  if(r.biaya||!r.done||r.rel<=0||r.m<0||!r.kering||(r.n&&r.n!==3))macet.push(JSON.stringify(r));}
R.macet=macet;C.semuaGratisBisa=N>=7&&!macet.length;
await ev(bersih+'S.desa=null;openScene({ev:mdEvent(MD[0])})');await p.waitForTimeout(900);await shot('na_musyawarah');R.tag=TG;
await done(R,C,'NOTIF ACARA OK');})().catch(e=>{console.log('GAGAL',e.message);process.exit(1);});
