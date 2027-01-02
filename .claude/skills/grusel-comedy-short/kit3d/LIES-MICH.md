# 3D-Baukasten (three.js, läuft ohne Grafikkarte und ohne Kosten)

Macht aus Sätzen und Szenen einen bewegten 3D-Cartoon, 1080 x 1920, 30 Bilder pro Sekunde. Fertiges Beispiel hier: **"Schuhe aus."**
(45 s, 19 Szenen, Wohnung, normale Leute, Hund, Backflip). Zweites Beispiel für draußen: `beispiel-eismann/`.
Drittes und neuestes Beispiel für Comedy im Gespräch: **`beispiel-pizza/`** ("Für den im Schrank.", 45 s, 20 Szenen, vier Figuren).
**Neuestes Beispiel: `beispiel-stern/`** ("Ein Stern.", alles passiert gerade jetzt, Flur und Küche, Nacht und Tag, neueste Farben und Bühne). Anleitung: `../references/anfang.md` und `../references/storytime.md`, Farben: `../references/farben.md`.
Farben prüfen: `python3 farben_messen.py mein-video.mp4`.

## Start
Den Ordner `kit3d` in einen Arbeitsordner kopieren und dort arbeiten:
```bash
cp -r kit3d arbeit && cp kit/fonts/*.woff2 arbeit/web/ && mkdir -p arbeit/v && export KIT=$PWD/kit && cd arbeit && (cd web && npm i)
bash tafel.sh probe 6x2 1,3,6,9,12,15,18,21,24,27,30,33 300   # läuft sofort, die Zeiten liegen bei: probe.jpg ansehen
```
Für den Eismann danach `cp -r beispiel-eismann/. .` darüberkopieren, für die Pizza-Folge `cp -r beispiel-pizza/. .`, für die Storytime-Folge `cp -r beispiel-stern/. .`. Für die Geisterbahn zuerst `beispiel-stern`, dann `cp -r beispiel-bahn/. .` (ganzer Film, erst ohne Ton). **Für die neueste Folge mit Monstern, echten Geräuschen und Musik zuerst `beispiel-stern`, dann `cp -r beispiel-mama/. .`.** Für "Der Betonmann" danach noch `cp -r beispiel-beton/. .` darüber. **Für Alltag mit Mama, Papa, Wohnzimmer und Küche am Tag** ("Essen ist fertig!"): `beispiel-stern`, `beispiel-mama`, `beispiel-beton`, dann `beispiel-essen`. **Neueste Folge, beste Vorlage für neue Videos** ("Das WLAN ist weg", 69 Sekunden, neue Mama, viel Gerede): danach noch `beispiel-wlan` darüber. `kern.js`, `zeichnen.js`, `figuren.js`, `mensch.js` und `leute.js` sind gemeinsam.

## Neue Folge in dieser Reihenfolge
1. **`zeilen.py`:** Sätze als (Kürzel, Text). Der erste Buchstabe ist die Figur (t Bruno, d Dieb, f Mama, e Erzähler, j Jule, o Herr Krause, s Etwas im Schrank, n Erzähler in Er-Form, g beleidigter Einbrecher).
2. **Stimmen** mit `stimmen-frei/` (kostenlos, siehe `references/stimmen.md`). Ergebnis: `v/<kürzel>.wav` und `.json`.
3. `python3 stimme.py`: Stille weg, Ausklang, Lippendaten nach `web/stimmen.json`. Neue Figur-Buchstaben in `TE`, `LU`, `HT` eintragen.
4. **`web/film.js`** schreiben, dann `node plan.mjs`. Das nennt die Gesamtlänge. Über 45 s: erst Pausen in `sagt` kürzen, dann Szenen.
5. `bash tafel.sh a1 13x3 <zwei Zeiten je Szene> 150`: ansehen und verbessern. Eine schnelle Szene (Salto, Tritt) mit 20 Zeiten einzeln prüfen.
   Einfacher: `python3 sz.py bogen 8 "5:.2,.6;13:.6,.7,.8" 220` nimmt Szene und Anteil (0 bis 1) statt Sekunden.
6. `node render.mjs web film film 30` im Hintergrund, `python3 ton3d.py` für Musik, Geräusche und Mischung.
   In der Pizza-Folge heißt das `klang.py`. Dort sagt jede Szene selbst, ob Musik läuft: `musik: 'an'`, `'aus'` oder `'brumm'`. Für neue Folgen dieses nehmen.
7. Fertig machen:
```bash
ffmpeg -framerate 30 -i film/%05d.jpg -i ton.wav -vf "curves=all='0/0 0.1/0.065 0.25/0.24 0.6/0.73 0.83/0.88 1/0.965',eq=saturation=1.0" \
  -af "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=192000,alimiter=limit=0.8:level=0:attack=2:release=60,aresample=48000" -ar 48000 -c:v libx264 -preset veryfast -crf 21 \
  -maxrate 7M -bufsize 14M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest fertig.mp4
```

Der Farbschritt macht Haut und Licht heller und die Farben ruhiger. Ohne ihn lag die Sättigung bei 0,57 statt rund 0,35 bis 0,45 in den Vorbildern.
Der Begrenzer hält laute Schläge unter −1 dB, `loudnorm` allein reichte beim Tritt nicht.

## Dateien in web/
- `kern.js`: Material mit zwei Lichtstufen, Umrisse, Gelenke (`Glied`), Bewegungskurven (`wei`, `raus`, `feder`, `stoss`), Lippen
- `zeichnen.js`: gezeichnete Gesichter, die auf dem Kopf kleben (`maske`, `auge`, `braue`, `mund`, `wange`)
- **`leute.js`: die Besetzung** `Nerd` (Bruno), `Uwe`, `Mama`, `Horst`, `Jule`, `Krause`, `Einbrecher` und die abnehmbare `Peruecke`. `Nerd(s, { hoodie: '#3f74bd' })` zieht Bruno Hoodie, dunkle Hose und Turnschuhe an. Anleitung in `../references/leute-bauen.md`
- `mensch.js`: `Mensch` als Bausatz für normale Erwachsene, Helfer für Kleidung, Haare, Nase, Brille, dazu `Dackel`, `Mopp`, `Stiefel`
- `figuren.js`: Grundform von `Bruno`
- `haus.js`: Flur mit Tür, Fenster und Regen, Schild, Treppe, Schrank, Lampe, Fußspuren. Alles mit Reglern (`spalt`, `augen`, `fleck` ...)
- `buehne.js`: Kamera, Licht, glänzender Boden, Untertitel, `X.zeig(t, K)` mit `blitz`, `wackel`, `roll`, `tief`, `hoch`
- `sachen.js` (nur Pizza): Karton, Pizzastück, Pömpel, Knopf, Zettel, `LangArm`
- Nur in `beispiel-stern/web/`: `garten.js` (Haus von außen im Regen: Tür, Fenster, Weg, Gartenzwerg), `kueche.js` (Küche mit Schubladen, Oberschränken, Kühlschrank, Tag und Nacht), `sachen.js` mit Brot, Plastikdosen, Senfglas,
  Scherben, Quietscheball und Handy mit Bewertung
- `film.js`: alle Szenen. Geräusche dürfen am Satz hängen: `['t1', 'ende', .3, 'plopp', 1]`, `['j5', 'wort', 4, -.15, 'wusch', 1]`. Jede hat `sagt: [Pause, 'satz', Pause]`, `laute: [[Zeit, 'name', Stärke]]`, `still: [von, bis]` (Musik leiser) und `mal: u => Kamera`
- `vorstellung.js`: zeigt alle Leute (0 Gruppe, 1 bis 6 nah, 7 bis 12 ganzer Körper). Zum Testen kurz statt `film.js` in `index.html` eintragen

## Cooler Trick in Zeitlupe (Szene 11, Backflip)
- **Seitliche Kamera, ganzer Raum sichtbar.** Von vorn versteht man einen Salto nicht.
- Eine **Zeitkurve** steuert die Drehung: schnell hoch, etwa 1 Sekunde fast stehen, dann schnell weiter. Der Körper liegt waagerecht in der Luft.
- **In der Zeitlupe dreht die Figur den Kopf und schaut gelangweilt in die Kamera.** Das ist der Witz, nicht der Salto.
- Erst beim Tritt kommen Comic-Stern, heller Blitz und Wackeln. Der Gegner fliegt flach weg, seine Stiefel bleiben stehen.
- Die Kamera fährt dem Getroffenen nach. Sonst ist nach dem Tritt keiner mehr im Bild.
- Ein Gegenstand (die Tasse) fliegt vorher hoch und wird danach nebenbei gefangen.
- Ton: Musik ganz weg, tiefes Absacken mit Herzschlag, dann ein lauter Schlag.

## Was die Folge lebendig macht
- **Nie nur stehen.** Jede Szene hat eine kleine Handlung.
- **Lippen:** Der Buchstabe gibt die Form, die gemessene Lautstärke die Öffnung.
- **Vor Brunos Spruch:** langsames Blinzeln, ein Lid höher, kleine faule Handbewegung. Die Tasse bleibt in der Hand.
- **Fehler, die vorkamen:** Messer in der hinteren Hand war unsichtbar · Messer vor den Augen · Mützenrand verdeckt die Brauen · Figur steht vor der
  Kamera und verdeckt Bruno · Nahaufnahme zu eng, Kinn oder Haare abgeschnitten · Mama sah erschrocken statt wütend aus (Brauen innen tiefer).
