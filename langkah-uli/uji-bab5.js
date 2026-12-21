const {chromium}=require('playwright');
const SS=require('os').tmpdir()+'/uli-';
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:900,height:680}});
 const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{ const D=Date; const fixed=new D('2026-12-21T10:00:00').getTime(); const off=fixed-D.now(); window.Date=class extends D{constructor(...a){super(...(a.length?a:[D.now()+off]))} static now(){return D.now()+off}}; });
 await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href);
 // logic check: compressed solutions fit max
 console.log(await p.evaluate(()=>__uli.levels.filter(l=>l.ch===5).map(L=>{ const out=[]; let prog=[]; for(let i=0;i<6;i++){ const h=__uli.hintRepeat(L,prog); if(h.keep>=prog.length&&h.slot==null&&!h.dir)break; prog=prog.slice(0,h.keep); if(h.slot!=null) prog[h.slot]=prog[h.slot][0]+(h.n>1?h.n:''); else prog.push(h.dir+(h.n>1?h.n:'')); } return L.id+' '+prog.join(',')+' max'+L.max+' '+__uli.simulate(L,prog).result; })));
 await p.evaluate(()=>{__uli.S.done=__uli.levels.filter(l=>l.ch<5).map(l=>l.id);__uli.save();});
 await p.click('#playBtn',{force:true}); if(await p.evaluate(()=>__uli.current)==='lamp') await p.click('#lampYes',{force:true});
 const bx=p.locator('#boxes .box'); const n=await bx.count(); console.log('boxes',n);
 for(const i of [15,16,17]) await bx.nth(i).click({force:true});
 await p.click('#goShelf',{force:true}); await p.waitForTimeout(500);
 console.log('level', await p.evaluate(()=>__uli.L.id));
 // 5-1: wrong first: R with dice 2 (too short)
 await p.click('#palette [data-d="R"]',{force:true}); await p.click('#repBtn',{force:true});
 await p.screenshot({path:SS+'l-dermaga.png'});
 console.log('prog',await p.evaluate(()=>__uli.prog));
 await p.click('#goBtn',{force:true}); await p.waitForTimeout(4500);
 console.log('after fail running',await p.evaluate(()=>__uli.running));
 await p.click('#strip .s >> nth=0',{force:true}); console.log('prog',await p.evaluate(()=>__uli.prog));
 await p.click('#goBtn',{force:true}); await p.waitForTimeout(6500);
 console.log('next level', await p.evaluate(()=>__uli.L.id), await p.evaluate(()=>__uli.S.done.includes('5-1')));
 await p.evaluate(()=>{}); 
 // jump to 5-4 display num
 await p.evaluate(()=>{ __uli.session.bag[2]='5-4'; });
 await p.click('#palette [data-d="R"]',{force:true}); for(let i=0;i<3;i++) await p.click('#repBtn',{force:true});
 await p.click('#goBtn',{force:true}); await p.waitForTimeout(7000);
 await p.click('#palette [data-d="R"]',{force:true}); await p.click('#repBtn',{force:true});await p.click('#repBtn',{force:true});await p.click('#repBtn',{force:true});
 await p.click('#palette [data-d="U"]',{force:true});
 await p.screenshot({path:SS+'m-both.png'});
 console.log('L',await p.evaluate(()=>__uli.L.id),await p.evaluate(()=>__uli.prog));
 console.log('errors',errs); await b.close(); })();
