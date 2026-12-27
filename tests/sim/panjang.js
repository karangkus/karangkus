const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
const MOB=process.env.MOB==="1";const VP=MOB?{width:390,height:844}:{width:1440,height:860};const TG=MOB?"m":"d";
const SC=['intro','dedi','warung','aerator','nila','saung','rara','rival','rivalEnd','kemarau','hujan','maling','ujang','bumdes','kota','resto','hotel','bencana1','lombaIdea','lombaWin','mujair','bawal','sop','pijah','patin','galatama','lampu','gabus','gudang','akuarium','surya','belida'];
const EV=['pinjam','banjir','penyakit','protes','rombongan','tengkulak','vlogger','aerator','ngecrek','monster','kolektor','rumor','perang','gelap','katering','loyal'];
const ALL=['nila','mujair','bawal','mas','patin','gurame','gabus','belida','saung','toko','deko','resto','parkir','petak','hotel','kolam2','promo','lomba','galatama','warung','aerator','aerator2','joran','karyawan','sop','member','hatchery','bioflok','lampu','gudang','akuarium','surya'];
function base(extra){const seen={};SC.forEach(k=>seen[k]=1);const evLast={};EV.forEach(k=>evLast[k]=30);const un={};ALL.forEach(k=>un[k]=1);
  return Object.assign({v:5,diff:'normal',day:30,hour:6,money:80000000,rep:4.2,water:85,pakan:60,price:25000,ph:7.0,
  fish:{lele:200,mujair:100,bawal:60,nila:200,mas:200,patin:120,gurame:150,gabus:40,belida:10},pond:[1,1,1,1,0,0,0,0,0,0],petak:1,up:{toko:4,resto:3,parkir:2,hotel:2},
  built:{warung:true,aerator:true,aerator2:true,saung:true,joran:true,karyawan:true,lampu:true,hatchery:true,bioflok:true,gudang:true,akuarium:true,surya:true},
  unlocked:un,deco:{gapura:true,pohon:true,jembatan:true,papan:true},signName:'MANCING MANIA CIKALONG',pondMode:['h','g','h','g','h','h','h','h','h','h'],night:true,member:true,
  gudang:{dedak:20,daun:10,maggot:10,umpan:5},hof:[{t:'gurame',kg:9.1,d:20},{t:'patin',kg:11.2,d:25}],
  ach:{buka:1,rawat:1,strike:1,juragan:1,dikenal:1,ramai:1,nila:1,pengusaha:1,kembar:1,favorit:1,lima:1,sibuk:1,juara:1,andal:1,babon:1,resort:1},
  story:{seen,flags:{}},stats:{visitors:900,maxPonds:4},nextOffer:999,evLast,dis:{next:999,plan:null}},extra||{});}
/* Uji main panjang: bot memainkan 80 hari (normal) dan 60 hari (sulit) dengan kejadian campur:
   bencana, jual ikan besar-besaran, beli ikan, pindah/ubah ukuran kolam, ganti khusus jenis kolam, gali kolam baru,
   pilih lalu ganti arah usaha, dan investasi besar. Setiap jam/hari diperiksa angka yang tidak masuk akal. */
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const errs=[];
async function page(state,speed){const p=await b.newPage({viewport:VP,hasTouch:TG!=='d',isMobile:TG!=='d'});
  await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url();const f=u.includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
  await p.route('https://fonts.**',r=>r.abort());
  p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.addInitScript(()=>{window.claude={hot:{snapshot(fn){window.__snap=fn;},ready(cb){window.__ready=cb;}}};});
  await p.goto('file://'+D+'/t22.html');await p.waitForTimeout(500);
  await p.evaluate(([s,sp])=>window.__ready({state:s,speed:sp}),[state,speed]);return p;}
const BOT=`(function(DAYS){const dl=document.getElementById('dlg'),bad=[],log=[],acts={};let ld=S.day,d0=S.day,inc0=S.stats.income||0,incD=[],maxR=0,lost='';
  const A=(k,f)=>{try{const r=f();if(r!==false)acts[k]=(acts[k]||0)+1;}catch(e){bad.push('aksi '+k+' hari '+S.day+': '+e.message);}};
  const flag=(k,m)=>{if(bad.filter(x=>x.startsWith(k)).length<4)bad.push(k+' hari '+S.day+' jam '+S.hour+': '+m);};
  const clear=()=>{for(let k=0;k<30&&!dl.hidden;k++){const c=document.querySelector('#dlgChoices:not([hidden]) button')||document.getElementById('dlgNext');if(!c)break;c.click();}
    const w=document.getElementById('win');if(w&&!w.hidden&&!S.lost)w.hidden=true;if(typeof nego!=='undefined'&&nego)closeNego();if(typeof pedit!=='undefined'&&pedit)peClose();if(zedOpen)closeZed();};
  const check=()=>{
    const nums={money:S.money,rep:S.rep,water:S.water,pakan:S.pakan};for(const k in nums)if(!Number.isFinite(nums[k]))flag('nan',k+'='+nums[k]);
    if(S.rep<0||S.rep>5)flag('rep','rep '+S.rep);if(S.money<-30e6)flag('kas','kas '+S.money);
    FK.forEach(k=>{const v=S.fish[k]||0;if(v<0||!Number.isFinite(v))flag('ikan',k+'='+v);});
    pfEnsure();FK.forEach(k=>{const s=S.pf.reduce((x,p)=>x+(p[k]||0),0),t=Math.max(0,Math.round(S.fish[k]||0));if(s!==t)flag('stok','jumlah per kolam '+k+' '+s+' ≠ '+t);if(S.pf.some(p=>p[k]<0))flag('stok','negatif di kolam '+k);});
    PONDS.forEach((_,j)=>{if(S.pond[j]!==1){if(pTot(j)>0)flag('tutup','kolam '+j+' tidak aktif tapi berisi '+pTot(j));return;}const ex=pTot(j)-pCap(j);if(ex<=1)return;
      let free=0;FK.forEach(k=>{if(!S.pf[j][k])return;PONDS.forEach((_,o)=>{if(o!==j&&S.pond[o]===1&&pAllow(o,k))free=Math.max(free,pCap(o)-pTot(o));});});
      if(free>1)flag('padat','kolam '+j+' '+pTot(j)+'/'+pCap(j)+' padahal kolam lain masih ada ruang '+free);});
    if(S.wt&&S.wt.k==='inc'&&incD.length>=7){const avg=incD.slice(-14).reduce((x,y)=>x+y,0)/Math.min(14,incD.length),g=wtGoal(S.wt),r=g/Math.max(300000,avg*7);maxR=Math.max(maxR,r);if(r>2.6)flag('target','target pendapatan '+g+' = '+r.toFixed(2)+'× rata-rata pekanan');}
  };
  for(let h=0;h<DAYS*24+30;h++){clear();
    if(S.hour>=8&&S.hour<17&&V.length)S.stats.served=(S.stats.served||0)+1;
    (S.orders||[]).slice().forEach(o=>{if(o.st==='offer'&&S.fish[o.t]>=ordNeed(o)*1.5)ordAct('ordacc',o.id);else if(o.st==='on'&&S.fish[o.t]>=ordNeed(o))ordAct('ordsend',o.id);});
    if(S.hour===8){/* pemain wajar: perbaiki kolam berlumpur & bangunan rusak setelah bencana */
      PONDS.forEach((_,i)=>{if(S.pond[i]===2&&S.money>pondFixCost(i)+2e6)A('perbaiki',()=>doFixPond(i));});
      Object.keys(S.broken||{}).forEach(k=>{if(S.money>bFixCost(k)+4e6)A('perbaikiBangunan',()=>doFix(k));});}
    if(S.hour===9){const n=S.day-d0;
      if(adults()<capacity()*0.55&&S.money>6e6)A('beli',()=>{const t=['nila','mas','lele','gurame'][n%4],room=capacity()-adults()-bibit(),q=Math.min(Math.floor(room*0.6),Math.floor(S.money*0.3/(FISH[t].price*1.2)));if(q<10)return false;pay(FISH[t].price*1.2*q,'bibit');S.fish[t]+=q;});
      if(n%6===2)A('jualBesar',()=>{const t=FK.filter(k=>!FISH[k].cr).sort((a,c)=>S.fish[c]-S.fish[a])[0],q=Math.floor(S.fish[t]*0.45);if(q<10)return false;S.fish[t]-=q;earn(FISH[t].price*q,'ikan');});
      if(n%9===4)A('bencana',()=>{triggerDisaster(validDisaster(pickDisaster()));});
      if(n%10===6)A('pindahKolam',()=>{const op=activePonds();if(!op.length)return false;const i=op[n%op.length];openPEdit(i,false);const sz=['S','M','L'][(n/10|0)%3],sh=['oval','persegi','panjang','bulat'][(n/10|0)%4];pedit.sz=sz;pedit.sh=sh;const f=pondFind(i,sh,sz);if(!f){peClose();return false;}pedit.x=f[0];pedit.z=f[1];peSync();if(pedit.why){peClose();return false;}peApply();});
      if(n%7===3)A('khusus',()=>{const op=activePonds();if(!op.length)return false;const i=op[(n/7|0)%op.length],opt=[[],['nila'],['lele','mas'],[]];pspSet(i,opt[(n/7|0)%4]);});
      if(S.pond.some((v,j)=>v===0&&j<S.stats.maxPonds&&!projOf('pond',j))&&S.money>15e6)A('galiUlang',()=>{const i=S.pond.findIndex((v,j)=>v===0&&!projOf('pond',j));if(i<0)return false;doPond(i);});
      if(n===12||n===35)A('galiKolam',()=>{const i=S.pond.findIndex((v,j)=>v===0&&!projOf('pond',j));if(i<0)return false;S.money+=0;doPond(i);});
      if(n===5)A('arah',()=>pathPick('wisata'));if(n===40)A('gantiArah',()=>{if(S.money<PATH_SWITCH+5e6)return false;pathPick('juragan');});
      if(S.money<0)A('pinjamTutup',()=>false);
      if(invOpen()){
        for(let i=0;i<(S.rivals||[]).length;i++)if(!rivOwn(i)&&S.money>acqCost(i)*1.15){A('akuisisi',()=>acqBuy(i));break;}
        if(provReady()&&S.money>provCost()*4)A('turnamen',()=>provRun());
        if((S.dana||0)<DANA.length&&S.money>danaCost(S.dana||0)*3.5)A('dana',()=>danaGive());}
    }
    V.forEach(v=>{v.seated=true;});/* jam dipercepat: pemancing tidak sempat berjalan ke lapak, jadi didudukkan langsung */
    try{__dbg.hour();}catch(e){flag('err',e.message);}
    if(S.hour%3===0)check();
    if(S.lost){/* kalah karena bot kurang pintar bukan bug: dicatat, lalu dilanjutkan supaya seluruh hari tetap teruji */lost+=(lost?', ':'')+S.lost+' hari '+S.day;S.lost=null;if(S.wt)S.wt.fails=0;S.streak.neg=0;S.streak.rep=0;document.getElementById('win').hidden=true;}
    if(S.day!==ld){ld=S.day;const inc=S.stats.income||0;incD.push(inc-inc0);inc0=inc;
      if((S.day-d0)%10===0)log.push({d:S.day,m:Math.round(S.money/1e5)/10,rep:+S.rep.toFixed(2),fish:adults(),cap:capacity(),wt:(S.stats.wtOk||0)+'/'+(S.stats.wtFail||0),path:S.path||'-',acq:(S.rivals||[]).filter(r=>r.own).length,dana:S.dana||0});
      if(S.day-d0>=DAYS)break;}
  }
  return JSON.stringify({days:S.day-d0,bad,log,acts,maxR:+maxR.toFixed(2),lost,dis:acts.bencana||0});})`;
const out={};
for(const [diff,days] of [['normal',80],['sulit',60]]){
  const p=await page(base({diff,hour:6,nextOffer:9999,day:6,money:12000000,rep:3.2,pond:[1,1,1,0,0,0,0,0,0,0],fish:{lele:250,mujair:80,bawal:0,nila:250,mas:150,patin:0,gurame:60,gabus:0,belida:0},
    up:{toko:1,resto:0,parkir:0,hotel:0},ach:{buka:1,rawat:1,strike:1},stats:{visitors:120,maxPonds:3,income:9000000},
    staff:[{id:1,role:'penjaga',name:'Mang Ujang',gaji:60000,lelah:20,morale:70,off:false,since:1,raiseAt:40,core:true,skill:2}],staffSeq:1,plv:3}),0);
  const ev=c=>p.evaluate(c=>__dbg.ev(c),c);const t0=Date.now();
  out[diff]=JSON.parse(await ev(BOT+'('+days+')'));out[diff].sec=Math.round((Date.now()-t0)/1000);
  await p.close();}
for(const d in out){const o=out[d];console.log('== '+d+' '+o.days+' hari, '+o.sec+' dtk, bencana '+o.dis+(o.lost?', kalah (info, permainan dilanjutkan): '+o.lost:''));console.log('aksi',JSON.stringify(o.acts),'rasio target maks',o.maxR);o.log.forEach(r=>console.log(' ',JSON.stringify(r)));o.bad.forEach(x=>console.log('  ✗',x));}
const bad=Object.values(out).reduce((n,o)=>n+o.bad.length,0),short=Object.entries(out).some(([d,o])=>o.days<(d==='normal'?80:60));
const need=['beli','jualBesar','bencana','pindahKolam','khusus','arah','gantiArah','akuisisi'].filter(k=>!out.normal.acts[k]);if(need.length)console.log('aksi belum terjadi:',need.join(','));
console.log('ERRS',JSON.stringify(errs.slice(0,6)));
console.log('PANJANG',!bad&&!short&&!need.length&&!errs.length?'OK':'FAIL');await b.close();})();
