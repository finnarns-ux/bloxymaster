# 3D-Baukasten (three.js, läuft ohne Grafikkarte)

Macht aus Stimmen und Szenen einen bewegten 3D-Cartoon, 1080 x 1920, 30 Bilder pro Sekunde. Beispiel: "Der Eismann" (45 s, 21 Szenen).

## Start
Den ganzen Ordner `kit3d` in einen Arbeitsordner kopieren, dort arbeiten:
```bash
cp -r kit3d arbeit && mkdir -p arbeit/web/fonts arbeit/v && cp kit/fonts/*.woff2 arbeit/web/fonts/ && cd arbeit
(cd web && npm i)
KIT=<pfad zu kit>
python3 alle.py                      # Stimmen aus zeilen.py, kostet Punkte, vorher fragen
python3 stimme.py                    # Stille weg, Monsterstimme, Lippendaten nach web/stimmen.json
node plan.mjs                        # Szenenzeiten nach plan.json
bash tafel.sh probe 6x2 1.0,2.5,4    # Kontrollbilder ansehen, bevor der Film läuft
node render.mjs web film film 30     # rund 5 Minuten für 45 s, im Hintergrund starten
KIT=$KIT python3 ton3d.py            # Musik, Geräusche, Stimmen nach ton.wav
ffmpeg -framerate 30 -i film/%05d.jpg -i ton.wav -af loudnorm=I=-14:TP=-1.2 -c:v libx264 -crf 23 -pix_fmt yuv420p -c:a aac -shortest fertig.mp4
```

## Dateien in web/
- `kern.js`: Material mit Randlicht, schwarze Umrisse, Gelenke (`Glied`), Augen mit echten Lidern (`Auge`), Mund (`malMund`), Lippen (`lippen`)
- `figuren.js`: `Bruno(szene, farben)`. Mit anderen Farben wird daraus ein zweites Kind (Kevin). Jede Figur hat `setz(t, {...})`
- `eis.js`: `Eismann` (Vorlage für jedes höfliche Monster), `Wagen`, `Kugel`, `Schneemann`, `Pfosten` mit Kabel, `Foehn`. `grinsen()` zeichnet das Dauergrinsen
- `welt.js`: Straße im Winter, Häuser, Tannen, Laternen, Schneefall. `X.tag(1)` in `buehne.js` macht Morgen daraus
- `film.js`: alle Szenen. Neue Folge = neue `film.js`, `zeilen.py` und ein neues Monster

## Was die Folge lebendig macht
- **Nie nur stehen.** Jede Szene hat eine Handlung: ziehen, abwischen, zeigen, zappeln, stampfen, zerren, laufen.
- **Ruhiger Auftritt:** Das Monster ist schon im ersten Bild da und schaut in die Kamera. Kein Sprung, kein Brüllen.
- **Lippen:** Buchstabe gibt die Form, die gemessene Lautstärke gibt die Öffnung. Kiefer und Kopf gehen mit.
- **Körper:** Gehen über Fußpunkte, Bademantel schwingt, Hasenohren wippen, Monsterbeulen wabbeln nach.
- **Kamera:** Wer spricht, schaut fast in die Kamera, nicht zur Seite. Regler `weg` holt die Kamera zurück.
- **Look:** wenig Leuchten, gedämpfte Farben. Zu viel Glanz und Neon wirkt übertrieben.
- **Fehler, die vorkamen:** Kopf verdeckt Augen des Monsters, Krallen vor den Augen, Gesicht zu dunkel, Figur läuft in Tonnen.
