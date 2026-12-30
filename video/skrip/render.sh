#!/bin/sh
# Merender satu episode sampai siap unggah: sh skrip/render.sh <Komposisi> <nama-berkas>
# BUNDEL=<folder hasil `npx remotion bundle`> memakai kode yang sudah dibekukan sebelumnya.
# Hasil: out/<nama-berkas>.mp4 dan lembar pemeriksaan out/cek-<nama-berkas>.jpg (satu gambar per detik)
set -e
cd "$(dirname "$0")/.."
npx remotion render ${BUNDEL:+"$BUNDEL"} "$1" "out/$2-mentah.mp4" --gl=swangle --concurrency="${CONC:-3}" --log=error \
  ${CHROME:+--browser-executable="$CHROME"}
ffmpeg -loglevel error -y -i "out/$2-mentah.mp4" -c:v libx264 -preset veryfast -crf 21 \
  -af "volume=-1dB,alimiter=limit=0.84:level=false" -c:a aac -b:a 256k -movflags +faststart "out/$2.mp4"
rm -rf "out/cek-$2"
mkdir "out/cek-$2"
ffmpeg -loglevel error -y -i "out/$2.mp4" -vf "fps=1,scale=200:-1" "out/cek-$2/%02d.jpg"
montage "out/cek-$2"/*.jpg -tile 12x -geometry +2+2 "out/cek-$2.jpg"
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 "out/$2.mp4"
ffmpeg -hide_banner -i "out/$2.mp4" -af volumedetect -vn -f null - 2>&1 | grep -E "mean_vol|max_vol"
echo SELESAI
