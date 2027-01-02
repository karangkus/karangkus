#!/bin/sh
# Menaruh satu potongan video di depan sebagai cuplikan pembuka, tanpa merender ulang.
# sh skrip/cuplikan-depan.sh <nama-asal> <nama-baru> <frame-awal> <frame-akhir>
# Memakai out/<nama-asal>-mentah.mp4 dari skrip/render.sh. Hasil: out/<nama-baru>.mp4
set -e
cd "$(dirname "$0")/.."
A=$(awk "BEGIN{printf \"%.5f\", $3/30}")
B=$(awk "BEGIN{printf \"%.5f\", $4/30}")
L=$(awk "BEGIN{printf \"%.5f\", $B-$A-0.03}")
ffmpeg -loglevel error -y -i "out/$1-mentah.mp4" -filter_complex "\
[0:v]split[v1][v2];[v1]trim=start_frame=$3:end_frame=$4,setpts=PTS-STARTPTS[a];[v2]setpts=PTS-STARTPTS[b];\
[0:a]asplit[s1][s2];[s1]atrim=$A:$B,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=$L:d=0.03[c];[s2]asetpts=PTS-STARTPTS[d];\
[a][c][b][d]concat=n=2:v=1:a=1[v][m];[m]volume=-1dB,alimiter=limit=0.84:level=false[s]" \
  -map "[v]" -map "[s]" -r 30 -c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart "out/$2.mp4"
ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration -of csv=p=0 "out/$2.mp4"
echo SELESAI
