// Memimpin desa: daftar 8 syarat (125%), tawaran Pak Darsa, tiga jawaban, pemilihan, pelantikan, dan penutup
const {open,base}=require('./lib.js');
(async()=>{const {p,ev,shot,done}=await open(base({desa:null,day:95}),0);const R={},C={};
const bersih="QUEUE.length=0;CQ.length=0;TQ.length=0;dlg=null;$('#dlg').hidden=true;$('#win').hidden=true;cardHide();closePanel();";
const tunggu=async(c,ms)=>{for(const T=Date.now();Date.now()-T<(ms||9000);){if(await ev(c))return true;await p.waitForTimeout(150);}return false;};
/* baca satu adegan sampai selesai, kembalikan isinya */
const baca=async()=>{const L=[];for(let i=0;i<30;i++){const o=await p.evaluate(()=>{const d=document.getElementById('dlg'),n=document.getElementById('dlgNext');return d.hidden||n.hidden?null:document.getElementById('dlgText').textContent;});if(o==null)break;L.push(o);await ev('dlgT0=-1e9');await p.evaluate(()=>document.getElementById('dlgNext').click());await p.waitForTimeout(60);}return L;};
const jawab=async re=>{await tunggu("!!(dlg&&dlg.ev&&dlg.ev.id==='pim_jawab')");await ev('dlgT0=-1e9');await p.evaluate(r=>{const b=[...document.querySelectorAll('#dlgChoices button')].find(b=>new RegExp(r).test(b.textContent));b.click();},re);await p.waitForTimeout(150);await p.evaluate(()=>{const n=document.querySelector('#dlgNext:not([hidden])')||document.querySelector('#dlgChoices button');n&&!document.getElementById('dlg').hidden&&n.click();});await p.waitForTimeout(100);await ev(bersih);};
await ev(bersih+"speed=0;S.hour=9;S.pname='Raka';delete S.pim");
/* belum Babak 6: tidak ada daftar */
await ev("S.story.seen.__l=S.story.seen.lombaIdea;delete S.story.seen.lombaIdea");C.terkunci=await ev("pimHTML()===''||currentChapter().n>=6");await ev("S.story.seen.lombaIdea=1;delete S.story.seen.__l");
C.babak=+await ev('currentChapter().n')>=6;
await ev("pimHour()");C.daftar=await ev("PIM.length===8&&PIM.every(q=>Math.abs(q.t/q.b-1.25)<1e-9)");
await ev(bersih+"openPanel('misi')");await p.waitForTimeout(1200);C.tampil=await p.evaluate(()=>document.querySelectorAll('#pimSec .pimr').length)===8;R.lebar=await p.evaluate(()=>{const s=document.getElementById('pimSec');return [s.scrollWidth,s.clientWidth,Math.round(s.getBoundingClientRect().right),innerWidth];});C.rapi=R.lebar[0]<=R.lebar[1]+1&&R.lebar[2]<=R.lebar[3];await shot('pim_daftar');
/* tujuh syarat saja: belum ditawari */
await ev(bersih+"PIM.slice(0,7).forEach(q=>PIMP().ok[q.k]=S.day);pimHour()");C.belum=!(await ev("pimAda('pim_tawar')"));
/* syarat terakhir lewat angka sungguhan; tawaran datang; yang sudah tercapai tidak hilang walau angkanya turun */
await ev("S.hour=15;S.stats.visitors=15000;pimHour();S.stats.visitors=9000");C.siap=await ev("pimSiap()&&(pimAda('pim_tawar'))");
await ev("S.wg=S.wg||WG();S.wg.ev.kades8=1;QUEUE.length=0;pimTawar(true)");await tunggu("!!dlg");await shot('pim_tawar');R.tawar=(await baca()).length;await shot('pim_jawab');
await jawab('waktu');C.waktu=await ev("PIMP().st===0&&PIMP().nx===S.day+7");await ev("pimHour()");C.tidakMendesak=!(await ev("pimAda('pim_tawar')"));
await ev("S.day+=7;pimHour()");C.tanyaLagi=await ev("pimAda('pim_tawar')");await ev('qPump(true)');await tunggu("!!dlg");await baca();await jawab('mengurus kolam');C.menolak=+await ev('PIMP().st')===1;
await ev("S.day+=20;pimHour()");C.hormat=!(await ev("pimAda('pim_tawar')"));await ev(bersih+"openPanel('misi')");await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('#pimSec [data-act="pim"]').click());await tunggu("!!dlg");await baca();await jawab('bersedia');R.d=JSON.parse(await ev('JSON.stringify([PIMP().st,PIMP().d-S.day])'));C.maju=R.d[0]===2&&R.d[1]===3;
/* hari pemilihan: adegan, bilik suara lewat tombol aksi */
await ev("S.day+=3;S.hour=9;S.acV=[];S.stats.gotong=4;pimHour();G3.acaraSync()");C.adeganPilih=await p.evaluate(()=>__G3.acaraN())>=10;await ev("QUEUE.length=0;CQ.length=0;cardHide()");
await p.evaluate(()=>__G3.setFollow(true));const c=await p.evaluate(()=>__G3.acaraPos()[0]);await p.evaluate(c=>__G3.focusTo(c[0],c[1]+4.5),c);await p.waitForTimeout(4500);await shot('pim_pilih');
R.tombol=await p.evaluate(()=>document.getElementById('heroAct').textContent);C.tombol=/bilik suara/.test(R.tombol);await p.evaluate(()=>document.getElementById('heroAct').click());C.mulai=await tunggu("!!(dlg&&dlg.sc&&dlg.sc.id==='pim_pilih')",15000);
R.pilih=await baca();C.nama=R.pilih.some(t=>/Raka/.test(t))&&!R.pilih.some(t=>/[{}]/.test(t));R.v=JSON.parse(await ev('JSON.stringify(PIMP().v)'));C.suara=R.v.ya+R.v.kosong+R.v.rusak===398&&R.v.ya>R.v.kosong*3;C.terpilih=await ev('PIMP().st===3&&PIMP().d===S.day+1');await ev(bersih);
/* pelantikan */
await ev("S.day+=1;S.hour=9;pimHour();G3.acaraSync();QUEUE.length=0;CQ.length=0;cardHide()");const e=await p.evaluate(()=>__G3.acaraPos()[0]);await p.evaluate(c=>__G3.focusTo(c[0],c[1]+4.5),e);await p.waitForTimeout(4500);await shot('pim_lantik');
/* pemain tidak datang: pukul 15 tetap berjalan sendiri */
await ev("S.hour=15;pimHour()");C.otomatis=await tunggu("!!(dlg&&dlg.sc&&dlg.sc.id==='pim_lantik')");R.lantik=(await baca()).length;await tunggu("!$('#win').hidden");C.penutup=await p.evaluate(()=>/Raka, Kepala Desa/.test(document.getElementById('win').textContent));await shot('pim_win');
await p.evaluate(()=>document.getElementById('pmGo').click());C.jadi=await ev("PIMP().st===4&&$('#win').hidden");await ev(bersih+"openPanel('misi')");C.status=await p.evaluate(()=>/Kepala Desa Sukamaju/.test(document.getElementById('pimSec').textContent));
await ev("pimHour();pimHour()");C.sekali=await ev("!pimAda('pim_tawar')&&!pimAda('pim_pilih')&&!pimAda('pim_lantik')");
await done(R,C,'PIMPIN DESA OK');})().catch(e=>{console.log('GAGAL',e.message);process.exit(1);});
