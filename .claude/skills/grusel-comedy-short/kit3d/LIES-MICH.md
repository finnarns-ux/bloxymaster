# 3D-Baukasten (three.js, läuft ohne Grafikkarte)

Macht aus Stimmen und Szenen einen bewegten 3D-Cartoon, 1080 x 1920, 30 Bilder pro Sekunde. Beispiel: "Das Müllmonster" (76 s, 25 Szenen).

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
node render.mjs web film film 30     # rund 7 Minuten für 76 s, im Hintergrund starten
KIT=$KIT python3 ton3d.py            # Musik, Geräusche, Stimmen nach ton.wav
ffmpeg -framerate 30 -i film/%05d.jpg -i ton.wav -af loudnorm=I=-14:TP=-1.2 -c:v libx264 -crf 23 -pix_fmt yuv420p -c:a aac -shortest fertig.mp4
```

## Dateien in web/
- `kern.js`: Material mit Randlicht, schwarze Umrisse, Gelenke (`Glied`), Augen mit echten Lidern (`Auge`), Mund (`malMund`), Lippen (`lippen`)
- `figuren.js`: `Bruno`, `Monster`, `Flasche`, `Sack`, `pizza`. Jede Figur hat `setz(t, {...})` mit allen Reglern
- `welt.js`: Straße, Häuser, Laternen, Tonnen, Müllwagen mit Gesicht
- `film.js`: alle Szenen. Neue Folge = neue `film.js`, `zeilen.py` und ein neues Monster

## Was die Folge lebendig macht
- **Nie nur stehen.** Jede Szene hat eine Handlung: ziehen, abwischen, zeigen, zappeln, stampfen, zerren, laufen.
- **Auftritt in Stufen:** Klappe, Kralle, zweite Kralle, Augen, Sprung, Aufprall mit Staub, dann erst Brüllen.
- **Lippen:** Buchstabe gibt die Form, die gemessene Lautstärke gibt die Öffnung. Kiefer und Kopf gehen mit.
- **Körper:** Gehen über Fußpunkte, Bademantel schwingt, Hasenohren wippen, Monsterbeulen wabbeln nach.
- **Kamera:** Monster ist breit und das Bild schmal. Regler `weg` (1,3 bis 1,7) holt die Kamera zurück.
- **Fehler, die vorkamen:** Kopf verdeckt Augen des Monsters, Krallen vor den Augen, Gesicht zu dunkel, Figur läuft in Tonnen.
