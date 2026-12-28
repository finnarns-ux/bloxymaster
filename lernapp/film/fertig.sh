v=$1; node render.js full $v
I=$(ffmpeg -nostdin -i work/${v}_mix.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | grep -oE "\-[0-9.]+"); G=$(python3 -c "print(round(-15-($I),2))")
ffmpeg -nostdin -y -loglevel error -i work/${v}_v.mp4 -i work/${v}_mix.wav -map 0:v -map 1:a -af "volume=${G}dB,alimiter=limit=0.89:level=false" -c:v libx264 -threads 1 -preset medium -tune animation -crf 30 -pix_fmt yuv420p -c:a aac -b:a 160k -ar 44100 -movflags +faststart out/$v.mp4 && echo "FERTIG $v Lautheit $I -> -15"
