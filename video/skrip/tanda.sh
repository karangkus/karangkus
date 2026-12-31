#!/bin/sh
# Menempelkan tanda kanal ke video yang sudah jadi: sh skrip/tanda.sh <masuk.mp4> <keluar.mp4>
# Butuh out/tanda.png (lihat src/tanda.tsx). Suara: volume sama dengan render.sh bila sumbernya berkas -mentah.
set -e
cd "$(dirname "$0")/.."
case "$1" in
*-mentah.mp4) SUARA="-af volume=-1dB,alimiter=limit=0.84:level=false -c:a aac -b:a 256k" ;;
*) SUARA="-c:a copy" ;;
esac
# shellcheck disable=SC2086
ffmpeg -loglevel error -y -i "$1" -i out/tanda.png -filter_complex "[0:v][1:v]overlay=0:0,format=yuv420p" \
  -c:v libx264 -preset veryfast -crf 21 $SUARA -movflags +faststart "$2"
