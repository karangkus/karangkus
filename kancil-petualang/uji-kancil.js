// Uji alur prototipe Kancil (Playwright). Jalankan: node uji-kancil.js
const {chromium}=require('playwright');
const path=require('path'), url=require('url');
const FILE=url.pathToFileURL(path.join(__dirname,'index.html')).href;
let bad=0; const ok=(c,m)=>{ console.log((c?'OK   ':'GAGAL')+' '+m); if(!c) bad++; };
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1024,height:768}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{ window.__fast=true; const D=Date; const off=new D('2026-12-21T10:00:00').getTime()-D.now(); window.Date=class extends D{constructor(...a){super(...(a.length?a:[D.now()+off]))} static now(){return D.now()+off}}; });
  await p.goto(FILE);
  const K=(f,a)=>p.evaluate(f,a);
  const cur=()=>K(()=>__kancil.current);
  const waitCur=async(c,ms=8000)=>{ const t=Date.now(); while(Date.now()-t<ms){ if(await cur()===c) return true; await p.waitForTimeout(50);} return false; };

  // 1. mulai → adegan pembuka → peta
  await p.click('#playBtn',{force:true});
  ok(await cur()==='scene','adegan pembuka muncul saat main pertama');
  ok(await waitCur('map'),'setelah adegan pembuka masuk ke Peta Nusantara');
  ok(await K(()=>__kancil.S.seen.opening===1),'adegan pembuka ditandai sudah ditonton');
  ok(await p.locator('.node.locked').count()===9,'hanya Dunia 1 terbuka di awal');

  // 2. dunia 1 → pilih 3 level otomatis → adegan awal dunia → level 1
  await p.click('.node[data-w="1"]',{force:true});
  ok(await cur()==='world','layar Dunia 1');
  ok(await p.locator('.stone.pick').count()===3,'tiga level terpilih otomatis');
  ok(await p.locator('.stone.lock').count()===7,'level 4–10 masih terkunci');
  await p.click('#goWorld',{force:true});
  ok(await waitCur('game'),'adegan awal dunia lalu masuk level');
  ok(await K(()=>__kancil.L.n)===1,'level pertama = L1');
  ok(await K(()=>!!__kancil.S.seen.w1in),'adegan awal dunia 1 ditandai');

  // 3. Tap & Go: menabrak tepi dua kali → tangan petunjuk
  await p.click('#palette [data-d="R"]',{force:true}); // L1 tujuan 1 kanan → menang
  await p.waitForTimeout(400);
  ok(await K(()=>__kancil.S.done.includes('L1')),'L1 selesai dengan satu ketukan kanan');
  ok(await K(()=>{ const x=__kancil.tapPos.join(); __kancil.tapMove('U'); return __kancil.tapPos.join()===x; }),'panah yang tidak ada di palet diabaikan');
  // selesaikan L2 & L3
  for(const n of [2,3]){
    await p.waitForFunction(n=>__kancil.L.n===n&&!__kancil.running,n);
    const from=await K(()=>[__kancil.tapPos[0],__kancil.tapPos[1],0]);
    for(let i=0;i<8;i++){ const h=await K(f=>__kancil.hintFor(__kancil.L,[],[__kancil.tapPos[0],__kancil.tapPos[1],0]).dir,from); if(!h) break; await K(d=>__kancil.tapMove(d),h); await p.waitForTimeout(120); if(await K(()=>__kancil.running)) break; }
    await p.waitForFunction(()=>!__kancil.running||__kancil.current!=='game',null,{timeout:8000}).catch(()=>{});
  }
  ok(await waitCur('rest'),'setelah 3 level sesi berakhir di layar kemah');
  ok(await K(()=>__kancil.S.cooldownUntil>Date.now()),'jeda istirahat terpasang');
  ok(await K(()=>__kancil.S.done.length)===3,'tiga level tercatat');

  // 4. muat ulang tetap terkunci
  await p.reload(); ok(await cur()==='rest','muat ulang tetap di layar kemah');

  // 5. Dunia 2: pondok salah → pesan nomor pondok
  await K(()=>{ const S=__kancil.S; S.cooldownUntil=0; S.done=Array.from({length:10},(_,i)=>'L'+(i+1)); S.seen.w1out=1; __kancil.save(); });
  await p.reload(); await p.click('#playBtn',{force:true});
  ok(await waitCur('map'),'langsung ke peta (pembuka tidak diulang)');
  ok(await p.locator('.isl.lit').count()===1,'Pulau Jawa menyala setelah Dunia 1 selesai');
  await p.click('.node[data-w="2"]',{force:true});
  await p.click('#goWorld',{force:true});
  ok(await waitCur('game'),'adegan Jalak Bali lalu level 11');
  ok(await K(()=>__kancil.L.n)===11,'L11 dimulai');
  ok(await p.locator('.tray .letter b').textContent()==='2','surat menampilkan nomor 2');
  await p.click('#palette [data-d="R"]',{force:true}); await p.click('#goBtn',{force:true});
  await p.waitForFunction(()=>!__kancil.running);
  const sim=await K(()=>__kancil.simulate(__kancil.L,['R']));
  ok(sim.result==='miss'&&sim.hut===6,'berhenti di pondok 6 → hasil "miss" dengan nomor pondok');
  for(let i=0;i<5;i++) await p.click('#palette [data-d="R"]',{force:true});
  ok(await K(()=>__kancil.prog.length)===4,'pita Dunia 2 maksimal 4 kartu');

  // 6. Dunia 3: suku kata terbalik → order
  const L26=await K(()=>{ const L=__kancil.levels[25]; return __kancil.simulate(L,['D','R','R','U']); });
  ok(L26.result==='order'&&L26.want===0,'HU sebelum TA → "order", minta TA dulu');
  const L30=await K(()=>{ const L=__kancil.levels[29]; return __kancil.simulate(L,['D','D']).result; });
  ok(L30==='missing','ke dermaga tanpa lampion → belum lengkap');

  // 7. akhir dunia: kepingan peta
  await K(()=>{ __kancil.endSession(true); const S=__kancil.S; S.cooldownUntil=0; S.done=S.done.filter(x=>x!=='L10'); S.seen.w1out=0; S.done=S.done.filter(x=>+x.slice(1)<=9); __kancil.save(); });
  await K(()=>__kancil.openWorld(1));
  ok(await p.locator('.stone.pick').count()===1,'hanya L10 yang belum selesai → satu level terpilih');
  await p.click('#goWorld',{force:true}); await waitCur('game');
  for(let i=0;i<10 && (await K(()=>__kancil.L.n))!==10;i++){ // lewati level lain yang mungkin terpilih
    const d=await K(()=>__kancil.hintFor(__kancil.L,[],[__kancil.tapPos[0],__kancil.tapPos[1],0]).dir); if(d) await K(d=>__kancil.tapMove(d),d); await p.waitForTimeout(150);
  }
  await K(()=>__kancil.tapMove('R')); await p.waitForTimeout(300); await K(()=>__kancil.tapMove('D')); await p.waitForTimeout(300);
  ok(await K(()=>__kancil.tapPos.join())==='2,2','L10: Kancil tidak keluar papan saat menabrak tepi');
  ok(await p.locator('#hand.on').count()===1,'setelah 2 kali menabrak muncul tangan petunjuk');
  for(let i=0;i<6;i++){ const d=await K(()=>__kancil.L.n===10&&__kancil.current==='game'?__kancil.hintFor(__kancil.L,[],[__kancil.tapPos[0],__kancil.tapPos[1],0]).dir:null); if(!d) break; await K(d=>__kancil.tapMove(d),d); await p.waitForTimeout(150); }
  await p.waitForFunction(()=>__kancil.S.seen.w1out===1,null,{timeout:8000});
  ok(true,'menang L10 → adegan kepingan peta diputar dan ditandai');
  await K(()=>__kancil.openMap());
  ok(await p.locator('.pieces .pc[style*="opacity:1"]').count()===1,'peta menampilkan 1 kepingan terkumpul');

  // 8. cahaya gelap
  await K(()=>__kancil.openMap());
  for(let i=0;i<5;i++) await K(()=>__kancil.onLux(10));
  ok(await cur()==='dark','cahaya < 50 lux → layar gelap');
  for(let i=0;i<3;i++) await K(()=>__kancil.onLux(300));
  ok(await cur()==='map','cahaya kembali → lanjut ke layar sebelumnya');

  // 9. waktu adegan ikut dihitung dalam sesi
  await K(()=>{ const S=__kancil.S; S.cooldownUntil=0; S.seen.w2in=0; __kancil.save(); __kancil.openWorld(2); });
  await p.click('#goWorld',{force:true});
  const before=await K(()=>__kancil.S.day.playedSec);
  await p.waitForTimeout(1500);
  ok(await K(()=>__kancil.S.day.playedSec)>before,'detik main bertambah selama adegan/level');

  // 10. Buku Jelajah
  await K(()=>{ __kancil.renderBook(); });
  ok(await p.locator('.fcard:not(.no)').count()>=2,'Buku Jelajah: Kancil + Kukang terbuka');

  ok(errs.length===0,'tidak ada error JavaScript '+(errs.join(' | ')));
  await b.close();
  console.log(bad?`\n${bad} pemeriksaan gagal`:'\nSemua pemeriksaan lulus');
  process.exit(bad?1:0);
})();
