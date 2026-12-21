const {chromium}=require('playwright');
const SS=require('os').tmpdir()+'/uli-';
(async()=>{
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:900,height:680}});
 const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{ const D=Date; const fixed=new D('2026-12-21T10:00:00').getTime(); const off=fixed-D.now(); window.Date=class extends D{constructor(...a){super(...(a.length?a:[D.now()+off]))} static now(){return D.now()+off}}; });
 await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href);
 const cur=()=>p.evaluate(()=>__uli.current);
 await p.screenshot({path:SS+'a-start.png'});
 await p.click('#playBtn',{force:true}); console.log('after play',await cur());
 if(await cur()==='lamp') await p.click('#lampYes',{force:true});
 const boxes=p.locator('#boxes .box'); console.log('boxes',await boxes.count());
 for(let i=0;i<3;i++) await boxes.nth(i).click({force:true});
 await p.screenshot({path:SS+'b-shelf.png'});
 await p.click('#goShelf',{force:true}); await p.waitForTimeout(500);
 console.log('level',await p.evaluate(()=>__uli.L.id));
 await p.screenshot({path:SS+'c-game.png'});
 // wrong attempt first then right
 await p.click('#palette [data-d="R"]',{force:true}); await p.click('#palette [data-d="R"]',{force:true});
 await p.click('#goBtn',{force:true}); await p.waitForTimeout(3500);
 console.log('after wrong: running',await p.evaluate(()=>__uli.running),'prog',await p.evaluate(()=>__uli.prog.join('')));
 await p.click('#undoBtn',{force:true}); await p.click('#goBtn',{force:true});
 await p.waitForTimeout(1500); await p.screenshot({path:SS+'d-win.png'});
 await p.waitForTimeout(3500);
 console.log('level2',await p.evaluate(()=>__uli.L.id), 'done',await p.evaluate(()=>__uli.S.done));
 // dark
 for(let i=0;i<5;i++) await p.evaluate(()=>__uli.onLux(10));
 console.log('dark?',await cur()); await p.screenshot({path:SS+'e-dark.png'});
 for(let i=0;i<3;i++) await p.evaluate(()=>__uli.onLux(300));
 console.log('back?',await cur());
 // solve level 2 (1-2) and 3 via solution
 for(let n=0;n<2;n++){
   const sol=await p.evaluate(()=>{const L=__uli.L;let pr=[];for(let i=0;i<12;i++){const h=__uli.hintFor(L,pr);if(!h.dir)break;pr=pr.slice(0,h.keep);pr.push(h.dir);}return pr;});
   for(const d of sol) await p.click(`#palette [data-d="${d}"]`,{force:true});
   await p.click('#goBtn',{force:true}); await p.waitForTimeout(1100*sol.length+5000);
   console.log('cur',await cur(), await p.evaluate(()=>__uli.L&&__uli.L.id));
 }
 await p.screenshot({path:SS+'f-rest.png'});
 console.log('cooldown set', await p.evaluate(()=>__uli.S.cooldownUntil>Date.now()), await p.evaluate(()=>__uli.S.day));
 // reload stays locked
 await p.reload(); console.log('after reload',await cur());
 // parent gate
 await p.click('.gear',{force:true}); const q=await p.textContent('#gateQ'); const [a,bb]=q.match(/\d+/g).map(Number);
 for(const c of String(a*bb)) await p.click(`#keypad button:text-is("${c}")`,{force:true});
 await p.click('#keypad button:text-is("OK")',{force:true}); console.log('parent',await cur());
 await p.screenshot({path:SS+'g-parent.png',fullPage:true});
 await p.click('#pUnlock',{force:true}); await p.click('#pClose',{force:true}); console.log('after unlock',await cur());
 // chapter 3 word visual + ch4
 await p.evaluate(()=>{__uli.S.done=__uli.levels.slice(0,8).map(l=>l.id);__uli.save();});
 await p.click('#playBtn',{force:true}); if(await cur()==='lamp') await p.click('#lampYes',{force:true});
 const bx=p.locator('#boxes .box'); console.log('unlocked',await bx.count());
 await bx.nth(8).click({force:true}); await bx.nth(9).click({force:true}); await bx.nth(10).click({force:true}); await p.click('#goShelf',{force:true}); await p.waitForTimeout(500);
 await p.screenshot({path:SS+'h-pasar.png'});
 const sol=await p.evaluate(()=>{const L=__uli.L;let pr=[];for(let i=0;i<12;i++){const h=__uli.hintFor(L,pr);if(!h.dir)break;pr=pr.slice(0,h.keep);pr.push(h.dir);}return pr;});
 for(const d of sol) await p.click(`#palette [data-d="${d}"]`,{force:true});
 await p.click('#goBtn',{force:true}); await p.waitForTimeout(1100*sol.length+700); await p.screenshot({path:SS+'i-word.png'});
 // phone portrait
 const m=await b.newPage({viewport:{width:390,height:844}}); await m.addInitScript(()=>{ const D=Date; const fixed=new D('2026-12-21T10:00:00').getTime(); const off=fixed-D.now(); window.Date=class extends D{constructor(...a){super(...(a.length?a:[D.now()+off]))} static now(){return D.now()+off}}; });
 await m.goto(require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href); await m.click('#playBtn',{force:true}); const mb=m.locator('#boxes .box'); for(let i=0;i<3;i++) await mb.nth(i).click({force:true}); await m.click('#goShelf',{force:true}); await m.waitForTimeout(400); await m.screenshot({path:SS+'j-phone.png'});
 const l=await b.newPage({viewport:{width:844,height:390}}); await l.addInitScript(()=>{ const D=Date; const fixed=new D('2026-12-21T10:00:00').getTime(); const off=fixed-D.now(); window.Date=class extends D{constructor(...a){super(...(a.length?a:[D.now()+off]))} static now(){return D.now()+off}}; });
 await l.goto(require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href); await l.click('#playBtn',{force:true}); const lb=l.locator('#boxes .box'); for(let i=0;i<3;i++) await lb.nth(i).click({force:true}); await l.click('#goShelf',{force:true}); await l.waitForTimeout(400); await l.screenshot({path:SS+'k-land.png'});
 console.log('errors',errs); await b.close();
})();
