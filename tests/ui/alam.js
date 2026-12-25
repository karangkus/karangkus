// Mancing di alam (4 lokasi), buku ikan liar, petunjuk, riset, dan program ikan dewa sampai dilepas.
const {open,base}=require('./lib.js');
(async()=>{const {p,ev,clr,shot,done}=await open(base({hour:6,day:29,path:'sungai'}),0);const R={};await clr();
  await ev("bukuOpen('dewa',true);S.up.armada=1;S.hour=6");
  R.buka=await ev("Object.keys(ALOK).filter(l=>ALOK[l].buka()).join()");
  // sudut pandang tiap lokasi + menang
  await p.evaluate(()=>{localStorage.setItem('kp_fishmode','real');});R.lok={};
  for(const l of ['kali','situ','muara','hulu']){await ev("QUEUE.length=0;S.hour=7;AL().trip=null;alGo('"+l+"')");await p.waitForTimeout(1200);
    const st=await ev("rf?rf.o.src+','+rf.o.loc+','+ALAM[rf.o.sp].l:'tidak'");await shot('alam_'+l);await ev("rfFinish(true,'')");await p.waitForTimeout(500);await ev("rfClose(false)");await p.waitForTimeout(150);
    const op=await p.evaluate(()=>[...document.querySelectorAll('#dlgChoices button')].map(b=>b.textContent).join('|'));R.lok[l]=[st,op,await ev('G3.wldOn()')];
    await p.evaluate(()=>{const b=[...document.querySelectorAll('#dlgChoices button')];const x=b.find(x=>/keranjang/.test(x.textContent))||b[b.length-1];x&&x.click();});await p.waitForTimeout(900);await ev("qPump(true)");
    if(l!=='kali'){R.lagi=(R.lagi||0)+(await p.evaluate(()=>/Lempar lagi/.test(document.getElementById('dlgChoices').textContent))?1:0);await p.evaluate(()=>{const b=[...document.querySelectorAll('#dlgChoices button')].pop();b&&b.click();});}await clr();}
  R.bag=await ev("AL().bag.length");R.pt=await ev("RS().pt");
  // kalah
  await ev("S.hour=7;alGo('kali')");await p.waitForTimeout(300);await ev("rfFinish(false,'Bersembunyi di dasar kolam.')");R.kalah=await p.evaluate(()=>document.getElementById('rfDoneP').textContent);await ev("rfClose(false)");await clr();
  // mode cepat
  await p.evaluate(()=>localStorage.setItem('kp_fishmode','quick'));await ev("AL().c={};alCast('muara')");await p.waitForTimeout(200);R.cepat=await ev("!!mg&&mg.o.loc");R.jt=await p.evaluate(()=>document.getElementById('mgTitle').textContent);await ev("mgEnd(true,'ok')");await p.evaluate(()=>document.getElementById('mgClose').click());await clr();
  // petunjuk + riset
  await ev("S.hour=6;AL().obsD=0;alObs();S.wg.h.dinas=3;AL().kaliN=10;alClueTick();alamClue('sisik')");R.clue=await ev('clueN()');await clr();
  await ev("RS().pt=200;S.money=9e8;AL().dex.sidat={n:1,best:2,d:1};['alami','herbal','cepat','jernih','liar','dewa'].forEach(risBuy)");R.ris=await ev("Object.keys(S.rs.done).length+','+S.rs.st");await clr();
  await ev("S.hour=9");R.siang=await ev("dewaBisa('kali')");await ev("S.hour=6;AL().c={}");R.pagi=await ev("dewaBisa('kali')");
  await p.evaluate(()=>localStorage.setItem('kp_fishmode','real'));
  await ev("alGo('kali',true)");await p.waitForTimeout(900);await ev("rf.phase='lift';rf.lift=1;rf.fishVis=true");await p.waitForTimeout(700);await shot('alam_dewa');await ev("rfFinish(false,'lepas')");await ev("rfClose(false)");R.cd=await ev("S.rs.cd-S.day");await clr();
  await ev("S.day=S.rs.cd;S.hour=6;alGo('kali',true)");await p.waitForTimeout(300);await ev("rfFinish(true,'');rfClose(false)");await p.waitForTimeout(200);await clr();
  await ev("S.day++;S.hour=6;AL().trip=null;alGo('hulu',true)");await p.waitForTimeout(300);await ev("rfFinish(true,'');rfClose(false)");await p.waitForTimeout(200);await clr();R.st2=await ev("S.rs.st+','+!!S.rs.tk");
  // rawat: kondisi buruk turun, kondisi ideal naik
  await ev("risDay();risDay()");R.buruk=await ev("S.rs.tk.h");await ev("tkSet('ar:1');tkSet('ar:1');tkSet('pk:biji');for(let i=0;i<8;i++){S.rs.tk.su=23;risDay();}");R.baik=await ev("S.rs.tk.h");
  await ev("openPanel('cerita:alam')");await p.waitForTimeout(400);await ev("CQ.length=0;cardHide()");await shot('alam_panel');R.lebar=await p.evaluate(()=>{const e=document.querySelector('#pane');return e.scrollWidth-e.clientWidth;});
  await p.evaluate(()=>{const e=document.querySelector('.dewa');e&&e.scrollIntoView();});await p.waitForTimeout(200);await shot('alam_bak');
  await p.evaluate(()=>document.querySelector('[data-act=alpijah]').click());await ev("for(let i=0;i<12;i++){S.rs.tk.su=23;risDay();}");R.fry=await ev("S.rs.fry+','+S.rs.st+','+S.rs.left");
  await ev("CQ.length=0;cardHide();S.hour=6;renderPane()");await p.evaluate(()=>document.querySelector('[data-act=allepas]').click());await p.waitForTimeout(1500);await shot('alam_lepas');
  R.scene=await p.evaluate(()=>document.getElementById('dlgText').textContent.slice(0,30));for(let i=0;i<6;i++)await p.evaluate(()=>document.getElementById('dlgNext').click());R.aki=await p.evaluate(()=>document.getElementById('dlgText').textContent);await clr();
  R.akhir=await ev("S.rs.st+','+!!S.story.seen.dewaLepas+','+bukuHas('dewa2')");
  await ev("S.hour=9;for(let i=0;i<120;i++)hourTick()");await clr(60);R.day=await ev('S.day');
  const L=R.lok;await done(R,{buka:R.buka==='kali,situ,muara,hulu',lok:Object.keys(L).every(l=>L[l][0]==='liar,'+l+','+l&&/Lepas/.test(L[l][1])&&L[l][2]===false),lagi:R.lagi>=3,bag:R.bag>=1,pt:R.pt>=6,kalah:/sungai/.test(R.kalah),cepat:R.cepat==='muara'&&!/babon/.test(R.jt),
    clue:R.clue===5,ris:R.ris==='6,1',jam:!R.siang&&R.pagi,cd:R.cd===5,st2:R.st2==='2,true',rawat:R.buruk<40&&R.baik>=80,lebar:R.lebar<=0,fry:/^\d+,4,-?\d/.test(R.fry),scene:/Subuh/.test(R.scene),aki:/Aki|Nah/.test(R.aki)&&!/\{/.test(R.aki),akhir:R.akhir==='5,true,true',day:R.day>30},'ALAM OK');})();
