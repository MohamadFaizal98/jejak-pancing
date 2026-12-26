#!/usr/bin/env bash
# Guna: ./bina.sh mendatar   atau   ./bina.sh menegak
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p output
case "${1:-mendatar}" in
  mendatar) js=render.js; p=new; out=hang-tuah-epik.mp4;;
  menegak) js=renderv.js; p=v; out=hang-tuah-tiktok.mp4;;
  *) echo "Guna: $0 mendatar|menegak"; exit 1;;
esac
python3 timeline.py
python3 music.py
ffmpeg -v error -y -i output/mix.wav -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 output/mixn.wav
pids=(); for k in 0 1 2 3; do node "$js" "$k" 4 & pids+=($!); done
for x in "${pids[@]}"; do wait "$x"; done
printf "file ${p}%d.mp4\n" 0 1 2 3 > output/senarai.txt
ffmpeg -v error -y -f concat -i output/senarai.txt -i output/mixn.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest "output/$out"
echo "Siap: output/$out"
