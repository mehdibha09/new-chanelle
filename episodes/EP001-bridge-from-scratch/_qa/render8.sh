#!/usr/bin/env bash
set -u
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
cd "$REPO_ROOT" || exit 1
ROOT=episodes/EP001-bridge-from-scratch
OUT=$ROOT/export
TOTAL=28583
N=8
rm -f "$OUT"/seg-*.mp4 "$OUT"/seg-*.log "$OUT"/EP001-video.mp4 "$OUT"/EP001-final.mp4 "$OUT"/concat.txt

pids=()
for i in $(seq 0 $((N-1))); do
  S=$((TOTAL*i/N))
  E=$((TOTAL*(i+1)/N))
  PORT=$((9600+i))
  GPU=0
  if [ "$i" -lt 6 ]; then GPU=1; fi
  START_FRAME=$S END_FRAME=$E FPS=24 GPU=$GPU AUDIO=0 QA_PORT=4173 PORT=$PORT \
    OUT=seg-$i.mp4 node "$ROOT/_qa/export_mp4.mjs" > "$OUT/seg-$i.log" 2>&1 &
  pids+=($!)
done

fail=0
for p in "${pids[@]}"; do
  wait "$p" || fail=1
done
if [ "$fail" -ne 0 ]; then
  echo "SEGMENT_FAILED"
  grep -H "Error\|failed\|No capable" "$OUT"/seg-*.log | tail -20
  exit 1
fi

for i in $(seq 0 $((N-1))); do
  if [ ! -s "$OUT/seg-$i.mp4" ]; then echo "MISSING_SEGMENT_$i"; exit 1; fi
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/seg-$i.mp4")
  echo "seg-$i duration $D"
done

: > "$OUT/concat.txt"
for i in $(seq 0 $((N-1))); do echo "file 'seg-$i.mp4'" >> "$OUT/concat.txt"; done
ffmpeg -y -hide_banner -loglevel warning -f concat -safe 0 -i "$OUT/concat.txt" -c copy "$OUT/EP001-video.mp4" || { echo "CONCAT_FAILED"; exit 1; }
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/EP001-video.mp4")
echo "video duration $D"

VIDEO="$ROOT/export/EP001-video.mp4" OUT=EP001-final.mp4 node "$ROOT/_qa/mux_audio.mjs" || { echo "MUX_FAILED"; exit 1; }
ffprobe -v error -show_entries format=duration -show_entries stream=codec_name,width,height -of default=noprint_wrappers=1 "$OUT/EP001-final.mp4"
echo "RENDER_DONE"
