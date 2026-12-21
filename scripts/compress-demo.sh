#!/usr/bin/env bash
# Shrink a screen recording into a small web demo.
#   scripts/compress-demo.sh <input> <project-slug> [height=480]
# Writes public/demos/<slug>.mp4 (+ <slug>.jpg poster). Audio is dropped
# unless KEEP_AUDIO=1. Height 240 or 480 is plenty for a demo.
set -euo pipefail

in="${1:?usage: compress-demo.sh <input> <project-slug> [height]}"
slug="${2:?usage: compress-demo.sh <input> <project-slug> [height]}"
height="${3:-480}"
out="$(dirname "$0")/../public/demos"
mkdir -p "$out"

audio=(-an)
[[ "${KEEP_AUDIO:-0}" == 1 ]] && audio=(-c:a aac -b:a 48k -ac 1)

ffmpeg -v error -y -i "$in" \
  -vf "scale=-2:${height},fps=24" \
  -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p \
  "${audio[@]}" -movflags +faststart \
  "$out/$slug.mp4"

ffmpeg -v error -y -ss 1 -i "$out/$slug.mp4" -frames:v 1 -q:v 4 "$out/$slug.jpg"

ls -lh "$out/$slug.mp4" | awk '{print "wrote", $9, $5}'
