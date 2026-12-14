const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[];
const p=await b.newPage({viewport:{width:1200,height:820}});
await p.route('https://cdn.jsdelivr.net/**',r=>{const u=r.request().url();const f=u.includes('OrbitControls')?D+'/node_modules/three/examples/js/controls/OrbitControls.js':D+'/node_modules/three/build/three.min.js';r.fulfill({body:fs.readFileSync(f),contentType:'application/javascript'});});
await p.route('https://fonts.**',r=>r.abort());p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+D+'/test17.html');await p.waitForTimeout(1500);
await p.evaluate(()=>{const {CHB,CHIBI}=window.__chb();const names={kamu0:'Pemain 1',kamu1:'Pemain 2',kamu2:'Pemain 3',kamu3:'Pemain 4',kamu4:'Pemain 5',kamu5:'Pemain 6',aki:'Aki Darma',kades:'Pak Darsa',siti:'Bu Siti',ujang:'Mang Ujang',dedi:'Kang Dedi',rara:'Neng Rara',bambang:'Pak Bambang',camat:'Pak Camat',ahan:'Koh Ahan',ozi:'Bang Ozi',dinas:'Bu Ratna',ibu:'Bu Haji Enok',oman:'Pak Haji Oman',kolektor:'Om Hendra',gelap:'Orang tak dikenal',preman:'Bang Jago',chef:'Chef Rudi'};
  const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:9999;background:#1e2a4a;display:grid;grid-template-columns:repeat(8,1fr);gap:10px;padding:16px;align-content:start';
  for(const k in CHIBI){const u=CHB.portrait(k);d.innerHTML+='<div style="background:linear-gradient(#cfe0ff,#9fb8ea);border-radius:12px;overflow:hidden;text-align:center;border:2px solid #fff"><img src="'+u+'" style="width:100%;display:block"><div style="background:#14306a;color:#fff;font:700 12px sans-serif;padding:5px 2px">'+(names[k]||k)+'</div></div>';}
  document.body.appendChild(d);});
await p.waitForTimeout(300);await p.screenshot({path:'chibi_all.png'});
console.log('ERRS',JSON.stringify(errs));await b.close();})();
