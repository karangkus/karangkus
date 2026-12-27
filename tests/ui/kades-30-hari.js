// Memimpin desa 30 hari: serah terima kolam, program pekanan, kas desa, swadaya, persoalan, dan tiga penutup.
// GAYA=rajin|malas|dana|abai memilih cara memimpin; CEK=ui memeriksa tampilan dan adegan 3D.
const {open}=require('./lib.js');const fs=require('fs');const F=__dirname+'/../../contoh/simpanan-kepala-desa.json';const G=process.env.GAYA||'rajin',UI=!!process.env.CEK;
(async()=>{const st=JSON.parse(fs.readFileSync(F)).state;
const {p,ev,shot,done}=await open(st,0);const R={gaya:G},C={};await p.waitForTimeout(900);const J=async x=>JSON.parse(await ev('JSON.stringify('+x+')'));
/* jawab semua dialog; soal desa dijawab sesuai gaya */
await ev(`window.__urus=function(){for(let k=0;k<60&&(dlg||QUEUE.length||!$('#win').hidden);k++){dlgT0=-1e9;if(!$('#win').hidden){const b=document.querySelector('#win button');window.__win=$('#win').textContent;b.click();continue;}if(!dlg){qPump(true);if(!dlg)break;}
  const id=dlg.ev?dlg.ev.id:dlg.sc&&dlg.sc.id;if(id)(window.__lihat=window.__lihat||{})[id]=(window.__lihat[id]||0)+1;if(dlg.lines&&dlg.lines.some(l=>/[{}]|undefined/.test(l[1])))window.__rusak=id;
  const L=[...document.querySelectorAll('#dlgChoices:not([hidden]) button:not([disabled])')];if(L.length)(id==='jb_soal'&&'${G}'==='abai'?L[L.length-1]:/^jb_/.test(id||'')?L[0]:L[L.length-1]).click();else $('#dlgNext').click();}}`);
const jam=async n=>ev(`for(let i=0;i<${n};i++){__urus();hourTick();__urus();}`);
const sampaiHari=async(h,j)=>ev(`for(let i=0;i<900&&!(S.pim.jb&&(jbHari()>${h}||jbHari()===${h}&&S.hour>=${j}));i++){__urus();hourTick();__urus();${G==='rajin'||G==='dana'?"acaraKini().forEach(a=>{if(a.pr)acaraIkut(a);});":''}}`);
await sampaiHari(1,8);await ev('__urus()');R.awal=await J('[S.pim.jb.kas,S.mj.gm,S.pim.jb.plt,S.pim.jb.of]');C.serah=R.awal[1]!=null&&await ev('gmOk()');C.usulan=R.awal[3].length===3;const uang0=+await ev('S.money');
if(UI){await ev("CQ.length=0;cardHide();openPanel('usaha:balai')");await p.waitForTimeout(700);C.tab=await p.evaluate(()=>document.querySelectorAll('[data-act=jbpilih]').length)===7;C.lebar=await p.evaluate(()=>[...document.querySelectorAll('#pane .sec')].every(s=>s.scrollWidth<=s.clientWidth+1));await shot('kades30_balai');
  const id=R.awal[3][0];R.id=id;await p.evaluate(()=>document.querySelector('[data-act=jbpilih][data-arg$=swadaya]').click());C.kas=await ev('S.pim.jb.kas<S.pim.jb.kas0&&S.pim.jb.j.cara==="swadaya"');C.kolamAman=+await ev('S.money')===uang0;await p.waitForTimeout(400);await shot('kades30_jalan');C.adegan=await p.evaluate(()=>__G3.acaraN())>=7;
  await ev('closePanel()');await p.evaluate(()=>__G3.setFollow(true));const c=JSON.parse(await ev('JSON.stringify(S.pim.jb.j.at)'));C.tempat=await p.evaluate(c=>{const a=__G3.acaraPos()[0];return Math.hypot(a[0]-c[0],a[1]-c[1])<1;},c);
  await p.evaluate(c=>__G3.focusTo(c[0]-2.4,c[1]+2.6),c);await p.waitForTimeout(3500);R.tombol=await p.evaluate(()=>document.getElementById('heroAct').textContent);C.tombol=R.tombol.length>5&&!await p.evaluate(()=>document.getElementById('heroAct').hidden);await shot('kades30_adegan');
  await p.evaluate(()=>document.getElementById('heroAct').click());for(let i=0;i<60&&!+await ev('S.pim.jb.j.ikut');i++)await p.waitForTimeout(200);C.ikut=+await ev('S.pim.jb.j.ikut')===1;await ev('S.pim.jb.j.ikut=2;S.pim.jb.j.fin=S.day;S.hour=9;jbHour()');C.hasil=await p.evaluate(()=>__G3.jbN())===1&&await ev('S.pim.jb.D[0].m===1');
  await ev('QUEUE.length=0;CQ.length=0;cardHide()');await p.waitForTimeout(2500);await shot('kades30_hasil');
  /* semua bangunan hasil program: berdiri, tidak bertumpuk */
  await ev("Object.keys(JBP).forEach(id=>{const J=S.pim.jb;if(!J.hs.some(q=>q.id===id)){J.hs.push({id,at:G3.jbTempat(id)});G3.jbSync();}})");C.semua=await p.evaluate(()=>__G3.jbN())===8;R.at=await J('S.pim.jb.hs.map(q=>q.at)');C.pisah=R.at.every((a,i)=>R.at.every((b,j)=>i===j||Math.hypot(a[0]-b[0],a[1]-b[1])>4));
  if(process.env.FOTO){const T=await J('S.pim.jb.hs');for(const q of T){await p.evaluate(c=>__G3.focusTo(c[0],c[1]+3),q.at);await p.waitForTimeout(1500);await shot('hs_'+q.id);}}
  const s2=JSON.parse(await ev('JSON.stringify(merge(JSON.parse(JSON.stringify(S))).pim.jb.hs.length)'));C.simpan=s2===8;await done(R,C,'KADES 30 OK');return;}
/* main 30 hari penuh */
for(let w=1;w<=4;w++){await sampaiHari((w-1)*7+1,8);
  if(G==='abai')continue;if(G==='malas')await ev("jbPilih(S.pim.jb.of[0],'swadaya')");else await ev(G==='dana'?"(function(){const o=S.pim.jb.of,c=['penuh','swadaya'];for(const x of c)for(const id of o){jbPilih(id,x);if(S.pim.jb.j)return;}jbPilih('dengar','');})()":"(function(){for(const id of S.pim.jb.of){jbPilih(id,S.pim.jb.kas-jbHarga(id,'penuh')>uC(6000000)*(4-jbPekan())?'penuh':'swadaya');if(S.pim.jb.j)return;}})()");}
await sampaiHari(30,17);await jam(1);await ev('__urus()');
Object.assign(R,await J('({u:S.pim.jb.u,kas:S.pim.jb.kas,D:S.pim.jb.D.map(q=>q.id+":"+q.cara+":"+q.m),dl:S.pim.jb.dl,end:S.pim.jb.end,uang:S.money,rep:S.rep,air:S.water,gm:S.mj.gm,lost:S.lost,lihat:window.__lihat,rusak:window.__rusak||0})'));R.uang0=uang0;
C.tamat=!!R.end;C.kas=R.kas>=0;C.soal=R.dl.length===4;C.kolam=!R.lost&&R.uang>uang0*0.8;C.naskah=!R.rusak;C.tingkat=!!R.end&&(({rajin:['mandiri'],dana:['mandiri','tumbuh'],malas:['tumbuh','belajar'],abai:['belajar']})[G].includes(R.end.t));C.program=R.D.length===(G==='abai'?0:4)&&(G==='abai'||R.D.every(x=>x.startsWith('dengar')||!/undefined|null/.test(x)));C.menang=await ev("/30 hari memimpin/.test(window.__win||'')");
await jam(40);C.lanjut=!await ev('S.lost')&&!await ev('jbOn()');await ev("openPanel('usaha:balai')");await p.waitForTimeout(500);await shot('kades30_akhir');await done(R,C,'KADES 30 OK');})().catch(e=>{console.log('GAGAL',e.message);process.exit(1);});
