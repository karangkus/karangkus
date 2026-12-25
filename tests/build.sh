#!/usr/bin/env bash
# Menyiapkan tests/.build: salinan index.html + varian dengan kait debug untuk uji Playwright.
set -euo pipefail
T="$(cd "$(dirname "$0")" && pwd)"; I="$T/../index.html"; B="$T/.build"
mkdir -p "$B"
[ -d "$T/node_modules/three" ] || (cd "$T" && npm install --no-audit --no-fund --silent)
ln -sfn "$T/node_modules" "$B/node_modules"
G3EXP='{if(prev=="  return api;" && $0=="})();"){print "})();window.__G3=G3;"}else print; prev=$0}'
cp "$I" "$B/index.html"
sed 's/new THREE.PerspectiveCamera(42,1.6,0.1,900);/&window.__cam=camera;/' "$I" > "$B/test16.html"
sed '/^function faceHTML(who)/a window.__chb=()=>({CHB,CHIBI});' "$I" > "$B/test17.html"
sed '/^function faceHTML(who)/i window.__dbg={S:()=>S,ev:id=>openScene({ev:EVENTS.find(e=>e.id===id)})};' "$I" | awk "$G3EXP" > "$B/t18.html"
sed '/^function faceHTML(who)/i window.__dbg={ev:c=>eval(c),S:()=>S,hour:()=>hourTick(),rp:()=>renderPane(),sf:o=>startFishing(o),rf:()=>rf,mg:()=>mgOpen,ng:(d,l)=>newGame(d,l),spd:()=>speed,x:()=>({running,picking,dlg:!!dlg,nightT,fc,pnlOpen})};' "$I" \
  | awk "$G3EXP" \
  | sed "s/^  return api;\$/  api.__cam=(a,b,c,d,e)=>{camera.position.set(a,b,c);controls.target.set(d,0,e);focus=null;controls.update();};\n  return api;/" > "$B/t22.html"
# t23: t22 + akses ke aset Blender (blendGeo) dan FISHM
sed 's/^  const FISHM=(function(){/  window.__BLD={geo:n=>blendGeo(n),fm:()=>FISHM,gunung:()=>gunung,scene:()=>scene};\n&/' "$B/t22.html" > "$B/t23.html"
grep -q 'window.__BLD' "$B/t23.html" || { echo "build: kait aset Blender gagal dipasang"; exit 1; }
grep -q 'window.__dbg' "$B/t22.html" && grep -q 'window.__G3=G3' "$B/t22.html" || { echo "build: kait debug gagal dipasang (struktur index.html berubah?)"; exit 1; }
echo "build OK -> $B"
