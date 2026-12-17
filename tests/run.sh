#!/usr/bin/env bash
# Uji regresi Playwright untuk index.html.
#   bash tests/run.sh          -> semua uji UI (desktop + HP), ±5 menit
#   bash tests/run.sh --sim    -> + simulasi ekonomi & sampah (±10 menit tambahan)
#   bash tests/run.sh hud ...  -> hanya uji tertentu (nama berkas di tests/ui tanpa .js)
set -uo pipefail
T="$(cd "$(dirname "$0")" && pwd)"; B="$T/.build"
bash "$T/build.sh" || exit 1
cd "$B"
SIM=0; ONLY=()
for a in "$@"; do [ "$a" = "--sim" ] && SIM=1 || ONLY+=("$a"); done
# nama|argumen|env|penanda lulus tambahan
CASES=(
  "hud|mp||"
  "dialog-popup|mp||"
  "chibi|||"
  "panel-kunci|||"
  "bangun-proyek|||"
  "label-tips|||"
  "profil-simpan|||cont ok true"
  "pakan-rekrut-desa|||"
  "pakan-rekrut-desa||MOB=1|"
  "interaksi-sawah|||"
  "interaksi-sawah||MOB=1|"
  "warisan-pengaturan|||"
  "mancing-panel|||PANEL OK"
  "mancing-panel||MOB=1|PANEL OK"
)
[ $SIM = 1 ] && CASES+=("../sim/ekonomi|||BAL OK" "../sim/sampah|||SAMPAH OK")
mkdir -p logs; fail=0; pids=(); names=()
runone(){ local n="$1" arg="$2" env="$3" must="$4" log="logs/$(basename "$1")${3:+-m}.log"
  env $env timeout 900 node "$T/ui/$n.js" "$B" $arg > "$log" 2>&1; local rc=$?
  local ok=1; grep -q "ERRS \[\]" "$log" || ok=0; [ -n "$must" ] && { grep -q "$must" "$log" || ok=0; }; [ $rc -ne 0 ] && ok=0
  if [ $ok = 1 ]; then echo "LULUS  $(basename "$n")${env:+ ($env)}"; else echo "GAGAL  $(basename "$n")${env:+ ($env)}  -> $B/$log"; tail -5 "$log" | sed 's/^/       /'; return 1; fi; }
i=0
for c in "${CASES[@]}"; do IFS='|' read -r n arg env must <<<"$c"
  if [ ${#ONLY[@]} -gt 0 ] && [[ ! " ${ONLY[*]} " =~ " $(basename "$n") " ]]; then continue; fi
  runone "$n" "$arg" "$env" "$must" & pids+=($!); i=$((i+1))
  if [ $((i%3)) = 0 ]; then for p in "${pids[@]}"; do wait $p || fail=1; done; pids=(); fi
done
for p in "${pids[@]}"; do wait $p || fail=1; done
[ $fail = 0 ] && echo "SEMUA LULUS" || echo "ADA YANG GAGAL"; exit $fail
