# tafel.sh name spalten zeiten
rm -rf $1; node render.mjs web $1 bilder $3 | grep -E "FEHLER|SEITE|fertig|at "; ffmpeg -v error -y -i $1/%05d.jpg -vf "scale=${4:-300}:-1,tile=$2" -frames:v 1 $1.jpg
