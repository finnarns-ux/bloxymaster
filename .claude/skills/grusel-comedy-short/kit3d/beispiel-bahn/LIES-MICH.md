# Beispiel: Die Geisterbahn (43 Sekunden, mit Stimmen, ohne Musik und Geräusche)

So startet man (Grundaufbau siehe `../LIES-MICH.md`):
1. Den Ordner `kit3d` kopieren und einrichten (Schriften und `npm i`, Befehl steht in `../LIES-MICH.md`), dann darin `cp -r beispiel-stern/. .` und danach `cp -r beispiel-bahn/. .`.
2. `node plan.mjs` rechnet die Länge aus. (Nur für einen neuen stummen Film vorher `python3 zeiten.py`, das macht Platzhalter-Zeiten aus dem Text.)
3. `python3 sz.py probe 6 "8:.5,.6;14:.9" 330` zeigt einzelne Bilder (Szene:Stelle), `node render.mjs web film film 30` rechnet den Film.
4. `bash stumm.sh geisterbahn.mp4` macht daraus das Video ohne Ton und sucht nach Standbildern und Schwarzbildern.

| Datei | Inhalt |
|---|---|
| `zeiten.py` | **Film ohne Ton:** schätzt Sprechtempo, Lippen und Untertitel aus dem Text |
| `web/bahn.js` | Front mit Maul (`neu` lässt das Schild herunterklappen, `blinz` blinzelt), Tunnel (`weg` lässt die Kulissen nach hinten wandern), Kürbiswagen, Zuckerwatte (`biss`), Papierstreifen, Taschenlampe, Gebiss, grüner Mundgeruch (`Dunst`) |
| `web/geister.js` | Graf (Preisschild, Umhang, `zahnlos`), Hexe Gabi (`nase: 1` lässt die Pappnase rutschen), Mumie (`nackt: 1` ohne Kopfwickel) |
| `web/buehne.js` | neu: `bunt` (rosa und grünes Seitenlicht), `himmel`, `grund`, `sonne` (Licht von unten) |
| `web/film.js` | 14 Szenen |

**Mit Stimmen:** `web/stimmen.json` enthält die echten Zeiten, `ton.m4a` die fertige Stimmspur. Also nach dem Rechnen `ffmpeg -i ton.m4a ton.wav` und `bash mitton.sh film.mp4`.
`zeiten.py` **nicht** starten, sonst überschreibt es die echten Zeiten. Selbst neu sprechen: `zeilen.py` (Text) → `stimmen-frei/sprechen.py`, `geister.py`, `geisterwahl.py`, `waehlen.py` → `schreie.py` → `stimme.py` → `plan.mjs` → `stimmton.py`.

**Andere Stimmen einbauen:** Alle Bewegungen hängen an den Wörtern in `web/stimmen.json`. Sind die echten Aufnahmen da, dieselbe Datei mit den echten Zeiten erzeugen
(Aufbau je Satz: `text`, `dauer`, `b` = Buchstabe mit Anfang und Ende, `e` = Lautstärke, 100 Werte je Sekunde), Länge prüfen (höchstens 45 s), neu rechnen. Geräusche fehlen noch: in den Szenen `laute` ergänzen wie in `beispiel-stern`.
