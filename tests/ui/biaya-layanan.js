// Biaya layanan pengunjung: mulai Babak 4, bertingkat menurut keramaian, dibatasi 40% pendapatan.
const {open}=require('./lib.js');const fs=require('fs');
const st=JSON.parse(fs.readFileSync(__dirname+'/../../contoh/simpanan-babak-6.json')).state;st.mj.k={};st.mj.gm=null;st.mj.rap=null;
(async()=>{const {p,ev,shot,done}=await open(st,0);const R={};await p.waitForTimeout(800);
  R.t=JSON.parse(await ev("JSON.stringify([0,50,150,250,600].map(v=>layanan(v,1e9)))"));R.cap=await ev("layanan(600,1000000)");R.nol=await ev("layanan(600,0)");
  R.kb=await ev("(MJ().k.kolam={m:70,d:80,g:900000},layanan(250,1e9))");R.san=await ev("(delete MJ().k.kolam,S.diff='santai',layanan(250,1e9))");
  R.b3=await ev("(()=>{S.diff='normal';const o=S.story.seen,n={...o};['kemarau','bumdes','lombaIdea','ending'].forEach(k=>delete n[k]);S.story.seen=n;const c=currentChapter().n,r=layanan(600,1e9);S.story.seen=o;return c+':'+r;})()");
  await ev("(()=>{const d=S.day;delete S.story.flags.layanan;S.fin.exp={};for(let i=0;i<40&&S.day===d;i++)hourTick();})()");R.exp=await ev("S.fin.exp.ramai||0");R.flag=await ev("S.story.flags.layanan");R.uang=await ev("S.money");
  await ev("QUEUE.length=0;dlg=null;document.getElementById('dlg').hidden=true;openPanel('uang')");await p.waitForTimeout(400);
  R.hint=await p.evaluate(()=>{const h=document.getElementById('layHint');if(h)h.scrollIntoView({block:'center'});return h?h.textContent:'';});R.pos=await p.evaluate(()=>[...document.querySelectorAll('.fbar span')].some(e=>e.textContent==='Layanan pengunjung'));await p.waitForTimeout(200);await shot('layanan');
  await done(R,{t:R.t.join()==='0,0,1400000,2800000,14000000',cap:R.cap===400000&&R.nol===0,kb:R.kb===2380000,san:R.san===1680000,b3:R.b3==='3:0',exp:R.exp>0&&R.flag===1&&isFinite(R.uang),ui:/14 rb/.test(R.hint)&&/32 rb/.test(R.hint)&&R.pos},'LAYANAN OK');})();
