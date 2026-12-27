// Kerja bakti desa: pilih "ikut tenaga" di musyawarah, tokoh berjalan ke tiga titik dan mengerjakannya (BAKTI=jalan|irigasi|sampah|festival|wisata)
const {open,base}=require('./lib.js');
(async()=>{const {p,ev,shot,done}=await open(base({desa:null}),0);const R={},C={};
const bersih="QUEUE.length=0;CQ.length=0;TQ.length=0;dlg=null;$('#dlg').hidden=true;$('#win').hidden=true;cardHide();";
await ev(bersih+'speed=0');const uang=+await ev('S.money');
/* kerja bakti sungguhan: tokoh berjalan ke tiap titik lalu mengerjakannya */
await p.evaluate(()=>__G3.setFollow(true));await p.waitForTimeout(400);
{const nama=process.env.BAKTI||'jalan',i=+await ev("MD.findIndex(m=>m.id==='"+nama+"')");
  await ev(bersih+'S.desa=null;baktiMulai(MD['+i+'],MD['+i+'].b[0]);CQ.length=0');
  /* mulai belasan meter dari titik pertama supaya uji tidak habis untuk berjalan dari gerbang */
  await ev('(function(){const o=S.bakti.obj[0];G3.focusTo(o.x-12,o.z+4);})()');
  for(let j=0;j<3;j++){await ev(bersih+'baktiGo()');const n0=+await ev('S.bakti.obj.length');
    for(const T=Date.now();Date.now()-T<20000;){await p.waitForTimeout(100);if(await p.evaluate(()=>{const b=document.getElementById('heroAct');return !b.hidden&&/Kerja bakti/.test(b.textContent);}))break;}
    if(j===0){await p.waitForTimeout(300);await shot('bk_'+nama);R.pos=await p.evaluate(()=>__G3.heroXZ());}
    await p.evaluate(()=>document.getElementById('heroAct').click());
    for(const T=Date.now();Date.now()-T<9000&&+await ev('S.bakti?S.bakti.obj.length:0')===n0;)await p.waitForTimeout(100);}
  C['bakti_'+nama]=!!(await ev('!S.bakti&&!!DS().done.'+nama));}
C.tanpaUang=+await ev('S.money')===uang;
await done(R,C,'KERJA BAKTI OK');})().catch(e=>{console.log('GAGAL',e.message);process.exit(1);});
