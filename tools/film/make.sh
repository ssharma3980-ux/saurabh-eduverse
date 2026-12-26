#!/bin/bash
# Turns finished frames into the files in school/. Usage: tools/film/make.sh FRAMES_DIR PYTHON
# FRAMES_DIR holds wide_000.png and tall_000.png onward, and s/ with the start frames (wide_000, tall_000) and the five rooms.
set -e; F=$1; PY=${2:-python3}; H=$(cd "$(dirname "$0")" && pwd); O=$H/../../school; mkdir -p "$F/g"
$PY - "$H" "$F" "$O" <<'P'
import sys,glob,os; sys.path.insert(0,sys.argv[1]); from grade import grade; from multiprocessing import Pool; from PIL import Image
F,O=sys.argv[2:]
def frame(p): q=f'{F}/g/{os.path.basename(p)}'; os.path.exists(q) or grade(p,.004,int(p[-7:-4])).save(q)
def still(a): s,d,flip,w=a; i=grade(f'{F}/s/{s}.png',.003); i=i.transpose(Image.FLIP_LEFT_RIGHT) if flip else i; i.resize((w,round(w*i.height/i.width)),Image.LANCZOS).save(f'{O}/{d}.webp',quality=82,method=6)
with Pool(3) as p:
    p.map(still,[('wide_000','start',0,1920),('tall_000','start-m',0,1080)]+[(r,r,r not in('parent','exam'),1280) for r in('school','exam','teacher','parent','guest')]); p.map(frame,sorted(glob.glob(F+'/wide_*.png')+glob.glob(F+'/tall_*.png')))
P
for v in "wide film" "tall film-m"; do set -- $v
ffmpeg -v error -y -framerate 24 -i "$F/g/$1_%03d.png" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart -an "$O/$2.mp4" &
ffmpeg -v error -y -framerate 24 -i "$F/g/$1_%03d.png" -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -deadline good -cpu-used 2 -pix_fmt yuv420p -an "$O/$2.webm" & done; wait; ls -la "$O"
