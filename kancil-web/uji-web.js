// Pakai (butuh Playwright): node uji-web.js "$(pwd)"
// Uji alur kesehatan & kunci progres kancil-web.
const http=require('http'),fs=require('fs'),path=require('path');const ROOT=process.argv[2];
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.mp3':'audio/mpeg'};
const miss=[];const s=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(ROOT,u);
 if(!fs.existsSync(f)){miss.push(u);r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':T[path.extname(f)]||''});fs.createReadStream(f).pipe(r);}).listen(8126);
const {chromium}=require('playwright');let fails=0;const ok=(c,m)=>{console.log((c?'✓ ':'✗ ')+m);if(!c)fails++;};
async function page(b,hour,seed){const ctx=await b.newContext({viewport:{width:1180,height:820}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(([h,seed])=>{const real=Date;const base=new real(2026,11,22,h,0,0).getTime();const t0=real.now();
   window.Date=class extends real{constructor(...a){super(...(a.length?a:[base+(real.now()-t0)]))}static now(){return base+(real.now()-t0)}};
   if(seed&&!sessionStorage.seeded){localStorage.setItem('kancil_petualang_v4_web',JSON.stringify(seed));sessionStorage.seeded=1;}
   window.speechSynthesis&&(window.speechSynthesis.speak=()=>{});},[hour,seed]);
 await p.goto('http://localhost:8126/');await p.waitForTimeout(500);return {p,errs,ctx};}
const active=(p,id)=>p.evaluate(id=>document.getElementById(id).classList.contains('active'),id);
(async()=>{const b=await chromium.launch();
 // 1. progres terkunci
 let {p,errs,ctx}=await page(b,10,{seenStory:true});
 ok(await p.evaluate(()=>document.querySelectorAll('.world-card.world-locked').length)===7,'pemain baru: 7 dunia terkunci, hanya D1 terbuka');
 await p.evaluate(()=>startGame(25));ok(!(await p.evaluate(()=>document.getElementById('game-screen').classList.contains('active'))),'tidak bisa lompat ke level 25');
 await p.evaluate(()=>startGame(1));ok(await p.evaluate(()=>document.getElementById('game-screen').classList.contains('active')),'level 1 bisa dimainkan');
 await p.evaluate(()=>{openLevelModal();});ok(await p.evaluate(()=>document.querySelectorAll('#lvl-grid .lvl-locked').length)===9,'pilih level: 9 dari 10 level D1 terkunci');
 await p.evaluate(()=>closeModal('level-modal'));
 // 2. jeda mata di menit 7,5
 await p.evaluate(()=>{health().sessionSec=449;});await p.waitForTimeout(1600);
 ok(await active(p,'eye-modal'),'jeda mata 20 detik muncul di tengah sesi');
 const before=await p.evaluate(()=>health().playedSec);await p.waitForTimeout(2100);
 ok(await p.evaluate(()=>health().playedSec)===before,'waktu main tidak dihitung selama jeda mata');
 ok(await p.evaluate(()=>document.querySelectorAll('#eye-dots i.on').length)>=2,'titik hitung jeda mata bertambah');
 await p.evaluate(()=>{clearInterval(eyeHandle);closeModal('eye-modal')});
 // 3. waktu habis -> istirahat terkunci, juga setelah reload
 await p.evaluate(()=>{health().sessionSec=15*60+179;health().timeUpAt=15*60-1;});await p.waitForTimeout(1600);
 if(!(await active(p,'rest-modal')))console.log(await p.evaluate(()=>({h:health(),running,act:[...document.querySelectorAll('.modal-bg.active')].map(m=>m.id),c:isCounting()})));ok(await active(p,'rest-modal'),'sesi 15 menit + toleransi habis: layar istirahat muncul');
 ok(await p.evaluate(()=>document.getElementById('rest-done-btn').disabled),'tombol "Selesai Istirahat" terkunci');
 const wake=await p.evaluate(()=>document.getElementById('rest-wake').textContent);ok(/pukul 10\.1[5-9]/.test(wake),'jeda 15 menit (sama dengan lama main): '+wake);
 await p.reload();await p.waitForTimeout(600);
 ok(await active(p,'rest-modal'),'setelah reload tetap istirahat');
 await p.evaluate(()=>handleStartPlay());ok(!(await p.evaluate(()=>document.getElementById('game-screen').classList.contains('active'))),'tombol MULAI tidak menembus istirahat');
 // gerbang orang tua acak & buka kunci
 await p.evaluate(()=>openParentGate());const q1=await p.evaluate(()=>document.getElementById('gate-q').textContent);
 await p.fill('#gate-input','56');await p.evaluate(()=>checkParentGate());
 ok(!(await active(p,'parent-modal'))||q1.startsWith('7 × 8'),'jawaban tetap 56 tidak lagi membuka panel ('+q1+')');
 await p.evaluate(()=>openParentGate());await p.evaluate(()=>{document.getElementById('gate-input').value=gateAnswer;checkParentGate();});
 ok(await active(p,'parent-modal'),'jawaban benar membuka panel orang tua');
 ok(/Istirahat sampai/.test(await p.evaluate(()=>document.getElementById('p-today').textContent)),'panel menampilkan status istirahat');
 await p.evaluate(()=>parentUnlockNow());await p.evaluate(()=>closeModal('parent-modal'));
 ok(!(await active(p,'rest-modal')),'orang tua bisa membuka kunci');
 ok(errs.length===0,'tanpa error JS '+errs.join('|'));await ctx.close();
 // 4. kuota harian
 ({p,errs,ctx}=await page(b,11,{seenStory:true,health:{date:'2026-12-22',playedSec:45*60,sessionSec:0,cooldownUntil:0}}));
 ok(await active(p,'rest-modal'),'kuota 45 menit habis: terkunci saat dibuka');
 ok(/besok/.test(await p.evaluate(()=>document.getElementById('rest-wake').textContent)),'pesan: lanjut besok');await ctx.close();
 ({p,errs,ctx}=await page(b,11,{seenStory:true,health:{date:'2026-12-21',playedSec:45*60,sessionSec:0,cooldownUntil:0}}));
 ok(!(await active(p,'rest-modal')),'hari baru: kuota kembali');await ctx.close();
 // 5. jam tidur default 20.00 -> kunci mulai 19.00
 ({p,errs,ctx}=await page(b,19,{seenStory:true}));ok(await active(p,'bedtime-modal'),'pukul 19.00: kunci jam tidur aktif (default)');await ctx.close();
 ({p,errs,ctx}=await page(b,18,{seenStory:true}));ok(!(await active(p,'bedtime-modal')),'pukul 18.00: masih boleh');await ctx.close();
 // 6. Dunia 10 butuh izin orang tua
 const allDone={};for(let i=1;i<=70;i++)allDone[i]=true;
 ({p,errs,ctx}=await page(b,10,{seenStory:true,done:allDone,mapPieces:[1,2,3,4,5,6,7]}));
 ok(await p.evaluate(()=>!isWorldOpen(10)),'D10 terkunci walau D1–7 tamat');
 await p.evaluate(()=>changeHealthSetting('advanced','true'));ok(await p.evaluate(()=>isWorldOpen(10)),'D10 terbuka setelah izin orang tua');
 // 7. semua level bisa dimuat tanpa error
 await p.evaluate(async()=>{for(const l of LEVELS){currentLevelId=l.id;loadLevel(false);}});
 ok(errs.length===0,'80 level dimuat tanpa error '+errs.join('|'));await ctx.close();
 ok(miss.filter(u=>!u.includes('favicon')).length===0,'tidak ada file 404 '+miss.join(','));
 await b.close();s.close();console.log(fails?`GAGAL: ${fails}`:'Semua pemeriksaan lulus');process.exit(fails?1:0);})();
