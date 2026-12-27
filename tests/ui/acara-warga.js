// Keramaian warga di dunia 3D: tiap adegan muncul di tempat lapang, bubar pada jamnya, dan tercatat di Papan Gotong Royong
const {open,base}=require('./lib.js');
(async()=>{const {p,ev,shot,done}=await open(base({desa:null}),0);const R={},C={};
const bersih="QUEUE.length=0;CQ.length=0;TQ.length=0;dlg=null;$('#dlg').hidden=true;$('#win').hidden=true;cardHide();";
await ev(bersih+'speed=0;S.hour=10');await p.evaluate(()=>__G3.setFollow(true));await p.waitForTimeout(300);
C.kosong=await p.evaluate(()=>__G3.acaraN())===0&&!(await p.evaluate(()=>!!__G3.jasaXZ));
const uang=+await ev('S.money');
/* musyawarah: pilihan bayar penuh dan gratis sama-sama menampilkan adegan */
await ev(bersih+"mdPakai('jalan','',1,{},1,'waktu');G3.syncBuilt()");R.rapat=await ev('JSON.stringify(acaraKini().map(a=>a.k))');C.rapat=/rapat/.test(R.rapat)&&await p.evaluate(()=>__G3.acaraN())>=6;
C.papan=await p.evaluate(()=>!!__G3.jasaXZ);C.jejak=/Jalan desa/.test(await ev("JSON.stringify(jasaList())"));
R.n={};R.air=[];
for(const k of (process.env.ADEGAN||'pesta,kelas,dapur,bakar,panggung,kuras,bangun,bendera').split(',')){
  await ev(bersih+"S.acV=[];S.hour=10;acaraVis('"+k+"',{n:10,t:'Sukamaju'})");const o=await p.evaluate(()=>({n:__G3.acaraN(),c:__G3.acaraPos()[0]}));R.n[k]=o.n;if(!o.c)R.air.push(k);
  if(process.env.FOTO){await p.evaluate(c=>__G3.focusTo(c[0],c[1]+4.5),o.c);await p.waitForTimeout(5000);await shot('ac_'+k);}
  await ev("S.hour=17;G3.acaraSync()");if(await p.evaluate(()=>__G3.acaraN())!==0)R.air.push(k+' tidak bubar');}
C.adegan=Object.values(R.n).every(n=>n>=6)&&!R.air.length;
/* selesai sore hari: acaranya pindah ke besok pagi */
await ev("S.acV=[];S.hour=17;acaraVis('pesta',{n:8})");C.besok=await ev("S.acV[0].d===S.day+1&&S.acV[0].h0===7&&!acaraKini().length");
/* tokoh warga tidak tampil dobel */
await ev("S.acV=[];S.hour=10;acaraVis('pesta',{n:10})");C.dobel=await p.evaluate(()=>__G3.npcXZ('ujang')===null);
/* tombol "Datangi" */
await ev(bersih+"speed=0;G3.focusTo(GATE.x-14,GATE.z+12)");const a=await p.evaluate(()=>__G3.heroXZ());await ev(bersih+'acaraGo()');const c0=await p.evaluate(()=>__G3.acaraPos()[0]),jauh0=await p.evaluate(()=>__G3.kamJarak());let b=a;
for(const T=Date.now();Date.now()-T<30000;){await p.waitForTimeout(300);b=await p.evaluate(()=>__G3.heroXZ());if(Math.hypot(c0[0]-b[0],c0[1]-b[1])<6&&await p.evaluate(()=>!document.getElementById('heroAct').hidden))break;}
R.jarak=+Math.hypot(c0[0]-b[0],c0[1]-b[1]).toFixed(1);C.datangi=R.jarak<6;
/* kamera mendekat, lalu ikut makan bersama dengan tombol aksi */
for(const T=Date.now();Date.now()-T<9000&&await p.evaluate(()=>__G3.kamJarak())>22;)await p.waitForTimeout(300);R.kam=[jauh0,await p.evaluate(()=>__G3.kamJarak())].map(v=>+v.toFixed(1));C.kamera=R.kam[1]<R.kam[0]-5;
await ev(bersih);R.tombol=await p.evaluate(()=>document.getElementById('heroAct').textContent);await p.evaluate(()=>document.getElementById('heroAct').click());
for(const T=Date.now();Date.now()-T<12000&&!+await ev('S.stats.ikut||0');)await p.waitForTimeout(200);C.ikut=+await ev('S.stats.ikut||0')===1;await shot('ac_ikut');
await ev('S.acV=[];G3.acaraSync()');for(const T=Date.now();Date.now()-T<9000&&await p.evaluate(()=>__G3.kamJarak())<R.kam[0]-2;)await p.waitForTimeout(300);R.kam.push(+(await p.evaluate(()=>__G3.kamJarak())).toFixed(1));C.kameraBalik=R.kam[2]>R.kam[0]-3;
C.uang=+await ev('S.money')===uang;
if(process.env.FOTO){await ev(bersih+"['irigasi','sampah','pemuda','umkm','festival'].forEach(k=>jasa(MD_JASA[k],''));S.acV=[];G3.acaraSync()");await p.evaluate(()=>{const q=__G3.jasaXZ;__G3.focusTo(q[0],q[1]+3);});await p.waitForTimeout(5000);await shot('ac_papan');}
await done(R,C,'ACARA WARGA OK');})().catch(e=>{console.log('GAGAL',e.message);process.exit(1);});
