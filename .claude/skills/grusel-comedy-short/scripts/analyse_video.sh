#!/usr/bin/env bash
# Macht aus einem Video Bildtafeln (1 Bild/s mit Zeit), erstes Bild in voller Größe, Schnittliste und Tonspur.
# Aufruf: bash analyse_video.sh <video> <zielordner>
set -euo pipefail
[ $# -eq 2 ] || { echo "Aufruf: $0 <video> <zielordner>" >&2; exit 2; }
v=$1; o=$2; mkdir -p "$o"
ffprobe -v error -show_entries format=duration:stream=width,height,avg_frame_rate -of default=nw=1 "$v" > "$o/info.txt"
ffmpeg -v error -y -i "$v" -vf "fps=1,scale=300:-1,drawtext=text='%{pts\:hms}':x=5:y=5:fontsize=20:fontcolor=yellow:box=1:boxcolor=black,tile=6x3" "$o/tafel_%02d.jpg"
ffmpeg -v error -y -i "$v" -frames:v 1 "$o/erstes_bild.png"
ffmpeg -v error -y -i "$v" -vn -ac 1 -ar 16000 -b:a 48k "$o/ton.mp3" || echo "Keine Tonspur gefunden" >&2
ffmpeg -v info -i "$v" -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 | { grep -o 'pts_time:[0-9.]*' || true; } | cut -d: -f2 > "$o/schnitte.txt"
echo "Fertig: $(ls "$o"/tafel_*.jpg | wc -l) Tafeln, $(wc -l < "$o/schnitte.txt") Schnitte in $o"
