// Kolam budidaya (tebar, pakan, sortir, panen, olah, jual, kontrak) dan badan usaha (UMKM, koperasi, PT, BUMDes, jalur kedua).
const {open,base}=require('./lib.js');
(async()=>{const {p,ev,clr,shot,done}=await open(base({path:'juragan',pathDay:9}),0);const R={};await clr();
  R.ch=await ev("currentChapter().n");await ev("openPanel('usaha:budi')");await p.waitForTimeout(300);R.sub=await p.evaluate(()=>[...document.querySelectorAll('#pane [data-act=xsub]')].map(b=>b.textContent.trim()).join('|'));
  const m0=await ev("S.money");for(const t of ['terpal','beton','bioflok','keramba'])await ev("bdBuy('"+t+"')");R.u=await ev("BD().u.map(u=>u.ty).join()");R.bayar=m0>await ev("S.money");
  await ev("BD().u.forEach(u=>bdTebar(u.id+':nila'))");R.isi=await ev("BD().u.every(u=>u.sp==='nila'&&u.n===BDT[u.ty].cap)");
  R.tolak=await ev("(()=>{const n=BD().u.length;bdTebar(BD().u[0].id+':mas');return BD().u[0].sp==='nila'&&BD().u.length===n;})()");
  await ev("BD().u[0].pk='penuh';for(let i=0;i<5;i++){S.weather='cerah';BD().u.forEach(u=>u.sk=0);bdDay();}");R.g=await ev("BD().u[0].g>BD().u[1].g&&BD().u[3].g>BD().u[1].g");
  await ev("BD().u.forEach(u=>{u.sk=0;bdSortir(u.id);})");R.sortir=await ev("BD().u.every(u=>u.so)");await ev("BD().u[1].sk=1;renderPane()");await shot('budi_tumbuh');await ev("bdObat(BD().u[1].id)");R.obat=await ev("BD().u[1].sk===0");
  await ev("BD().u.forEach(u=>u.g=1);G3.bdSync();renderPane()");await ev("closePanel&&closePanel()").catch(()=>{});
  // kontrak + panen + jual
  await ev("BD().u.forEach(u=>bdPanen(u.id))");R.stok=await ev("BD().stok.nila");await ev("BD().kt={k:'nila',kg:50,pr:36000,due:S.day+9,w:'Rumah Makan Pak Haji',on:0};bdKontrak('ok');bdKontrak('kirim')");R.kt=await ev("BD().ktN===1&&!BD().kt");
  await ev("bdUp('ola')");R.kunci=await ev("BD().ola===0");await ev("S.money=9e8;bdUp('cold');bdUp('ola');bdUp('ola');bdUp('ola')");R.ola=await ev("BD().cold+','+BD().ola");
  await ev("bdOlah('nila:abon')");R.job=await ev("BD().job.length");await ev("bdDay();bdDay()");R.pak=await ev("BD().pak>0&&BD().packv>0");
  await ev("S.up.armada=1");const a=await ev("S.money");await ev("BD().stok.nila=500;bdJual('nila:kota')");R.kota=await ev("BD().kota===1&&BD().stok.nila===0")&&(await ev("S.money"))>a;
  await ev("BD().stok.nila=100;bdJual('nila:pasar')");R.fin=await ev("S.fin.inc.budidaya>0");await clr();await ev("BD().stok.nila=230;openPanel('usaha:budi')");await p.waitForTimeout(300);await ev("CQ.length=0;cardHide()");await p.evaluate(()=>{const h=[...document.querySelectorAll('#pane h3')].find(x=>/Hasil panen/.test(x.textContent));h&&h.scrollIntoView();});await shot('budi_panen');R.lebar=await p.evaluate(()=>{const e=document.querySelector('#pane');return e.scrollWidth-e.clientWidth;});
  // dunia 3D
  await ev("BD().u.forEach((u,i)=>{u.sp='nila';u.n=100;u.g=i%2?1:0.5;});G3.bdSync()");await p.evaluate(()=>{const c=document.querySelector('#pnlX,.pnl-x,[data-act=pnlclose]');c&&c.click();document.body.classList.remove('pnl-open');__G3.setFollow(false);__G3.__cam(-30,20,-16,-34,-40);});await p.waitForTimeout(1500);await shot('budi_3d');
  // badan usaha
  await clr();await ev("openPanel('usaha:badan')");await p.waitForTimeout(200);R.awal=await ev("BU().t");await ev("buPilih('pt')");R.tahan=await ev("BU().t==='pt'||BU().t==='orang'");
  await ev("S.bu=null;S.money=2e8;BU();buUmkm()");R.umkm=await ev("BU().t");await ev("buPinjam(20000000)");R.pinjam=await ev("BU().loan");await ev("buPinjam(5000000)");R.satu=await ev("BU().loan===21600000");await ev("for(let i=0;i<8;i++)buWeek()");R.lunas=await ev("BU().loan");
  await ev("BD().pak=100;BD().packv=2e6;buPameran()");R.pam=await ev("BD().pak===0&&BU().pam===S.day+28");await ev("CQ.length=0;cardHide();renderPane()");await shot('badan_pilih');
  const J=await ev("JSON.stringify(S)");R.jenis={};
  for(const k of ['koperasi','pt','bumdes']){await ev("(()=>{const o=JSON.parse("+JSON.stringify(J)+");Object.keys(S).forEach(x=>delete S[x]);Object.assign(S,o);})()");await clr();const m=await ev("S.money"),pt=await ev("ptCost(PETAK[S.petak+1]||{c:1e6,cost:1e6})").catch(()=>0),fx=await ev("(S.broken={},bFixCost('warung'))");await ev("buPilih('"+k+"')");const dl=await p.waitForFunction(()=>!document.getElementById('dlg').hidden,null,{timeout:8000}).then(()=>true,()=>false);if(k==='pt')await shot('badan_pt');await clr();
    await ev("S.fin.weeks=[{w:1,inc:{},exp:{},i:9e6,e:2e6}];buWeek()");R.jenis[k]=[await ev("BU().t"),dl,(await ev("S.money"))-m>0,fx>await ev("bFixCost('warung')"),await ev("sewaMinggu()"),await ev("BU().shu")];
    if(k==='pt'){await ev("S.day=BU().q.due;BU().q.got=9e9;buWeek()");R.ptok=await ev("BU().qok");await ev("S.day=BU().q.due;BU().q.got=-9e9;buWeek();S.day=BU().q.due;BU().q.got=-9e9;buWeek();if(buIs('pt')){S.day=BU().q.due;BU().q.got=-9e9;buWeek();}");R.ptno=await ev("(S.day=60,buPilih('pt'),BU().t)");await clr();}
    if(k==='koperasi'){await ev("S.day=BU().rat;buRat()");R.rat=await ev("QUEUE.some(q=>q.ev&&q.ev.id==='rat')||!!(dlg&&dlg.ev&&dlg.ev.id==='rat')");await clr();}}
  await ev("S.money=9e7;S.path='juragan';S.pathDay=1;S.path2=null;jalur2('sungai')");R.j2=await ev("pathIs('juragan')&&pathIs('sungai')&&!pathIs('wisata')");await ev("pathPick('sungai')");R.j2b=await ev("S.path+','+S.path2");
  await ev("S.hour=9;for(let i=0;i<140;i++){hourTick();}");await clr(60);R.day=await ev("S.day");R.nan=await ev("isFinite(S.money)&&isFinite(BD().tot)");
  const Q=R.jenis;await done(R,{sub:/Budidaya\|.*Badan/.test(R.sub),u:R.u==='terpal,beton,bioflok,keramba',bayar:R.bayar,isi:R.isi,tolak:R.tolak,g:R.g,sortir:R.sortir,obat:R.obat,stok:R.stok>500,kt:R.kt,kunci:R.kunci,ola:R.ola==='1,3',job:R.job===1,pak:R.pak,kota:R.kota,fin:R.fin,lebar:R.lebar<=0,
    umkm:R.umkm==='umkm',pinjam:R.pinjam===21600000&&R.satu,lunas:R.lunas===0,pam:R.pam,kop:Q.koperasi[0]==='koperasi'&&Q.koperasi[1]&&Q.koperasi[2]&&Q.koperasi[3]&&Q.koperasi[5]===840000,pt:Q.pt[0]==='pt'&&Q.pt[1]&&Q.pt[2]&&R.ptok===1&&R.ptno==='umkm',bum:Q.bumdes[0]==='bumdes',rat:R.rat,j2:R.j2&&R.j2b==='sungai,null',day:R.day>30&&R.nan},'BUDIDAYA OK');})();
