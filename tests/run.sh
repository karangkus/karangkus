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
  "bibit-scroll|||SCROLL OK"
  "bibit-scroll||MOB=1|SCROLL OK"
  "tokoh-kerja|||TOKOH OK"
  "tokoh-kerja||MOB=1|TOKOH OK"
  "tokoh-tahapB|||TOKOHB OK"
  "tokoh-tahapB||MOB=1|TOKOHB OK"
  "layani-hud|||LAYANI OK"
  "layani-hud||MOB=1|LAYANI OK"
  "arah-target|||ARAH OK"
  "arah-target||MOB=1|ARAH OK"
  "kapasitas-kolam|||KAPASITAS OK"
  "kapasitas-kolam||MOB=1|KAPASITAS OK"
  "misi-utama|||MISIUTAMA OK"
  "misi-utama||MOB=1|MISIUTAMA OK"
  "permintaan-harian|||PERMINTAAN OK"
  "permintaan-harian||MOB=1|PERMINTAAN OK"
  "pagar-target|||PAGAR OK"
  "pagar-target||MOB=1|PAGAR OK"
  "tujuan-ringkas|||RINGKAS OK"
  "tujuan-ringkas||MOB=1|RINGKAS OK"
  "investasi|||INVESTASI OK"
  "investasi||MOB=1|INVESTASI OK"
  "kontras-tema|||KONTRAS OK"
  "kontras-tema||MOB=1|KONTRAS OK"
  "pakan-gudang|||PAKAN OK"
  "pakan-gudang||MOB=1|PAKAN OK"
  "kalender|||KALENDER OK"
  "kalender||MOB=1|KALENDER OK"
  "si-belang|||BELANG OK"
  "si-belang||MOB=1|BELANG OK"
  "gotong-royong|||GOTONG OK"
  "gotong-royong||MOB=1|GOTONG OK"
  "bangunan-desa|||BANGUNAN OK"
  "prolog|||PROLOG OK"
  "prolog||MOB=1|PROLOG OK"
  "tujuh-hari|||TUJUH HARI OK"
  "tujuh-hari||MOB=1|TUJUH HARI OK"
  "bangunan-desa||MOB=1|BANGUNAN OK"
  "hud-hp-layout|||HUDHP OK"
  "warga|||WARGA OK"
  "warga||MOB=1|WARGA OK"
  "alam|||ALAM OK"
  "alam||MOB=1|ALAM OK"
  "budidaya|||BUDIDAYA OK"
  "budidaya||MOB=1|BUDIDAYA OK"
  "manajemen|||MANAJEMEN OK"
  "manajemen||MOB=1|MANAJEMEN OK"
  "popup-kas-kosong|||POPUP OK"
  "popup-kas-kosong||MOB=1|POPUP OK"
  "simpanan-contoh|||CONTOH OK"
  "simpanan-kades|||KADES OK"
  "kades-30-hari||GAYA=rajin|KADES 30 OK"
  "kades-30-hari||GAYA=dana|KADES 30 OK"
  "kades-30-hari||GAYA=malas|KADES 30 OK"
  "kades-30-hari||GAYA=abai|KADES 30 OK"
  "kades-30-hari||CEK=ui|KADES 30 OK"
  "kades-30-hari||CEK=ui MOB=1|KADES 30 OK"
  "dana-warga|||DANA OK"
  "dana-warga||MOB=1|DANA OK"
  "simpanan-kades||MOB=1|KADES OK"
  "biaya-layanan|||LAYANAN OK"
  "biaya-layanan||MOB=1|LAYANAN OK"
  "aset-blender|||ASETBLENDER OK"
  "sungai-sawah|||SUNGAI SAWAH OK"
  "sungai-sawah||MOB=1|SUNGAI SAWAH OK"
  "jembatan-gantung|||JEMBATAN GANTUNG OK"
  "jembatan-gantung||MOB=1|JEMBATAN GANTUNG OK"
  "notif-acara|||NOTIF ACARA OK"
  "notif-acara||MOB=1|NOTIF ACARA OK"
  "acara-warga|||ACARA WARGA OK"
  "acara-warga||MOB=1|ACARA WARGA OK"
  "pimpin-desa|||PIMPIN DESA OK"
  "pimpin-desa||MOB=1|PIMPIN DESA OK"
  "kerja-bakti||BAKTI=jalan|KERJA BAKTI OK"
  "kerja-bakti||BAKTI=sampah MOB=1|KERJA BAKTI OK"
  "kerja-bakti||BAKTI=irigasi|KERJA BAKTI OK"
)
[ $SIM = 1 ] && CASES+=("../sim/ekonomi|||BAL OK" "../sim/sampah|||SAMPAH OK" "../sim/panjang|||PANJANG OK")
mkdir -p logs; fail=0; pids=(); names=()
check(){ local log="$1" must="$2" rc="$3"; grep -q "ERRS \[\]" "$log" || return 1; [ -n "$must" ] && { grep -q "$must" "$log" || return 1; }; [ "$rc" -eq 0 ]; }
runone(){ local n="$1" arg="$2" env="$3" must="$4" log="logs/$(basename "$1")${3:+-$(echo "$3" | tr -c "A-Za-z0-9\n" "-")}.log" note=""
  env $env timeout 900 node "$T/ui/$n.js" "$B" $arg > "$log" 2>&1; local rc=$? ok=1
  check "$log" "$must" $rc || ok=0
  # uji yang mengetuk kanvas 3D kadang meleset saat banyak uji jalan bersamaan: ulangi sekali
  if [ $ok = 0 ]; then cp "$log" "$log.1"; env $env timeout 900 node "$T/ui/$n.js" "$B" $arg > "$log" 2>&1; rc=$?; ok=1; check "$log" "$must" $rc || ok=0; note="  (setelah diulang; log pertama: $B/$log.1)"; fi
  if [ $ok = 1 ]; then echo "LULUS  $(basename "$n")${env:+ ($env)}$note"; else echo "GAGAL  $(basename "$n")${env:+ ($env)}  -> $B/$log"; tail -5 "$log" | sed 's/^/       /'; return 1; fi; }
i=0
for c in "${CASES[@]}"; do IFS='|' read -r n arg env must <<<"$c"
  if [ ${#ONLY[@]} -gt 0 ] && [[ ! " ${ONLY[*]} " =~ " $(basename "$n") " ]]; then continue; fi
  runone "$n" "$arg" "$env" "$must" & pids+=($!); i=$((i+1))
  if [ $((i%3)) = 0 ]; then for p in "${pids[@]}"; do wait $p || fail=1; done; pids=(); fi
done
for p in "${pids[@]}"; do wait $p || fail=1; done
[ $fail = 0 ] && echo "SEMUA LULUS" || echo "ADA YANG GAGAL"; exit $fail
