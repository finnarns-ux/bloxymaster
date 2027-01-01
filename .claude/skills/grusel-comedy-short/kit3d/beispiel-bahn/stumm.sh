# stumm.sh ziel.mp4: Bilder -> MP4 ohne Ton, danach Prüfung auf Standbilder und Schwarzbilder
O=$1
ffmpeg -v error -y -framerate 30 -i film/%05d.jpg -vf "curves=all='0/0 0.1/0.065 0.25/0.24 0.6/0.73 0.83/0.88 1/0.965'" -an -c:v libx264 -preset veryfast -crf 21 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -movflags +faststart "$O"
ls -la "$O"; ffprobe -v error -show_entries stream=codec_type,width,height,duration -of csv=p=0 "$O"
ffmpeg -hide_banner -i "$O" -vf "freezedetect=n=0.0008:d=0.7,blackdetect=d=0.1" -an -f null - 2>&1 | grep -E "freeze_(start|dur)|black_start" || echo "keine Standbilder, kein Schwarz"
