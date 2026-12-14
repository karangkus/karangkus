const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];const VP=process.argv[3]==='mob'?{width:390,height:844}:{width:1360,height:860};const tag=process.argv[3]||'d';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[];
const ctx=await b.newContext({viewport:VP});const p=await ctx.newPage();
await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url();const f=u.includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
await p.route('https://fonts.**',r=>r.abort());
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+D+'/index.html');await p.waitForSelector('#title:not([hidden])');await p.waitForTimeout(800);
await p.screenshot({path:'p_'+tag+'_login.png'});
await p.fill('#tName','Asep');await p.click('.avb[data-i="0"]');await p.click('[data-t="create"]');await p.waitForTimeout(400);
await p.screenshot({path:'p_'+tag+'_menu.png'});
await p.click('[data-t="new"]');
const shots={0:'kota',3:'surat',6:'kenangan',7:'bus',8:'desa',10:'kolam',13:'pagi'};
for(let i=0;i<14;i++){await p.waitForTimeout(1400);if(shots[i]&&(tag==='d'||i==3||i==8))await p.screenshot({path:'p_'+tag+'_'+i+'_'+shots[i]+'.png'});await p.click('#proBox');await p.waitForTimeout(60);if(await p.evaluate(()=>{const t=document.getElementById('proText');return t&&t.textContent.length>0&&false;}));
  // ensure text completes then advance
  const typing=await p.evaluate(()=>!!document.querySelector('#proText'));if(typing)await p.click('#proBox');}
await p.waitForTimeout(1300);await p.screenshot({path:'p_'+tag+'_form.png'});
await p.fill('#proPond','KOLAM ASEP JAYA');await p.click('[data-d="normal"]');await p.click('#proGo');await p.waitForTimeout(1500);
await p.screenshot({path:'p_'+tag+'_game.png'});
const info=await p.evaluate(()=>({dlg:!document.getElementById('dlg').hidden,name:document.getElementById('dlgName')&&document.getElementById('dlgName').textContent,menu:document.getElementById('btnMenu').textContent,prof:localStorage.getItem('kp_prof')}));console.log(JSON.stringify(info));
// close story, play a bit, go to menu and continue
for(let i=0;i<8;i++){await p.evaluate(()=>{const c=document.querySelector('#dlgChoices:not([hidden]) button');if(c)c.click();else if(!document.getElementById('dlg').hidden)document.getElementById('dlgNext').click();});await p.waitForTimeout(150);}
for(let i=0;i<10;i++){const z=await p.evaluate(()=>!document.getElementById("zed").hidden);if(z){await p.screenshot({path:"p_"+tag+"_zed.png"});await p.click("[data-z=ok]");console.log("zed closed");break;}await p.evaluate(()=>{const c=document.querySelector("#dlgChoices:not([hidden]) button");if(c)c.click();else if(!document.getElementById("dlg").hidden)document.getElementById("dlgNext").click();});await p.waitForTimeout(600);}await p.waitForTimeout(500);
await p.click('#btnMenu');await p.waitForTimeout(500);await p.screenshot({path:'p_'+tag+'_menu2.png'});
console.log('menu2',await p.textContent('#tCard'));
await p.reload();await p.waitForSelector('#title:not([hidden])');await p.waitForTimeout(500);console.log('reload',await p.textContent('#tCard'));
const c=await p.$('[data-t="cont"]');if(c){await c.click();await p.waitForTimeout(600);console.log('cont ok',await p.evaluate(()=>document.getElementById('title').hidden));}
console.log('ERRS',JSON.stringify(errs));await b.close();})();
