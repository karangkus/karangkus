// Pakai: node cek-level.js levels.js
// BFS: cek setiap level di levels.js bisa diselesaikan dalam batas kartu (maxQ).
const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(process.argv[2],'utf8')+'\n;this.LEVELS=LEVELS;this.WORLDS=WORLDS;';
const ctx={};vm.createContext(ctx);vm.runInContext(src,ctx);
const D={R:[1,0],L:[-1,0],U:[0,-1],D:[0,1]};
for(const L of ctx.LEVELS){
  const items=L.items||[], n=items.length, full=(1<<n)-1;
  const blocked=(x,y)=>x<0||y<0||x>=L.size||y>=L.size||L.rocks.some(r=>r[0]===x&&r[1]===y);
  // urutan: game menuntut collectedIdx berurutan bila ada >=2 suku kata
  const ordered=items.filter(i=>i.syl).length>=2;
  const mults=(L.mode==='dice'||L.mode==='debug')?[1,2,3,4,5]:[1];
  const key=(x,y,m)=>x+','+y+','+m; const seen=new Map(); const q=[[L.start[0],L.start[1],0,0,'']];
  seen.set(key(L.start[0],L.start[1],0),0); let sol=null;
  while(q.length){const [x,y,m,c,p]=q.shift();
    if(x===L.goal[0]&&y===L.goal[1]&&m===full&&c>0){sol=p;break;}
    if(L.mode!=='tap'&&c>=(L.maxQ||4)) continue;
    const cards=Object.keys(D).concat(L.jurus?['S']:[]);
    for(const d of cards)for(const k of mults){let nx=x,ny=y,nm=m,ok=true;
      const seq=[];for(let r=0;r<k;r++)seq.push(...(d==='S'?L.jurus:[d]));
      for(const sd of seq){nx+=D[sd][0];ny+=D[sd][1]; if(blocked(nx,ny)){ok=false;break;}
        const i=items.findIndex(it=>it.x===nx&&it.y===ny); if(i>=0&&!(nm&(1<<i))){ if(ordered&&nm!==(1<<i)-1){ok=false;break;} nm|=1<<i; } }
      if(!ok)continue; const kk=key(nx,ny,nm); if(seen.has(kk)&&seen.get(kk)<=c+1)continue; seen.set(kk,c+1); q.push([nx,ny,nm,c+1,p+d+(k>1?k:'')+' ']);}
  }
  const bad=!sol; const pre=L.preset?' preset='+JSON.stringify(L.preset):'';
  console.log((bad?'TIDAK BISA ':'ok ')+'L'+L.id+' w'+L.w+' '+L.mode+' maxQ='+(L.maxQ||'-')+' solusi='+(sol||'-')+(bad?pre:''));
}
