#!/bin/sh
# Menyambung adegan penutup subscribe ke akhir video: sh skrip/sambung-penutup.sh <nama-asal> <nama-baru>
# Penutup dibuat sekali: sh skrip/render.sh PenutupSubscribe penutup-subscribe. Hasil: out/<nama-baru>.mp4
set -e
cd "$(dirname "$0")/.."
ffmpeg -loglevel error -y -i "out/$1.mp4" -i out/penutup-subscribe.mp4 -filter_complex "\
[0:a]apad[p];[p]atrim=0:$(ffprobe -v error -select_streams v -show_entries stream=duration -of csv=p=0 "out/$1.mp4" | tr -d ,)[a];\
[0:v][a][1:v][1:a]concat=n=2:v=1:a=1[v][s]" \
  -map "[v]" -map "[s]" -r 30 -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart "out/$2.mp4"
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration -of csv=p=0 "out/$2.mp4"
echo SELESAI
