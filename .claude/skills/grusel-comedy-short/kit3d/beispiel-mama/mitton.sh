# mitton.sh ziel.mp4: Bilder + ton.wav -> MP4, danach Lautstärke, Standbilder, Schwarzbilder prüfen
O=$1
ffmpeg -v error -y -framerate 30 -i film/%05d.jpg -i ton.wav -vf "curves=all='0/0 0.1/0.065 0.25/0.24 0.6/0.73 0.83/0.88 1/0.965'" -af "loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000" -c:v libx264 -preset veryfast -crf 21 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "$O"
ls -la "$O"; ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 "$O"
ffmpeg -hide_banner -i "$O" -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
ffmpeg -hide_banner -i "$O" -vf "freezedetect=n=0.0008:d=0.7,blackdetect=d=0.1" -an -f null - 2>&1 | grep -E "freeze_(start|dur)|black_start" || echo "keine Standbilder, kein Schwarz"
