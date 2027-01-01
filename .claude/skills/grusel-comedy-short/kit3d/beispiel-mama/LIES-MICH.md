# Beispiel: "Mama" (45 Sekunden, Stimmen, echte Geräusche, echte Musik)

Zottelmonster Grollo und Schleim Blobb wollen Bruno fressen. Bruno isst Cornflakes. Regeln und Gründe: `../../references/extrem-comedy.md`.

1. `kit3d` kopieren und einrichten (siehe `../LIES-MICH.md`), dann `cp -r beispiel-stern/. .`, danach `cp -r beispiel-mama/. .`.
2. `python3 sz.py probe 6 "3:.5;13:.5;19:.5" 330` zeigt einzelne Bilder (Szene:Stelle).
3. Ton: `for f in v/*.mp3; do ffmpeg -i $f ${f%.mp3}.wav; done; mkdir -p ton; python3 klang.py` (braucht `fluidsynth` und ein Soundfont, Pfad mit `SF=...`).
4. `node render.mjs web film film 30` (rund 6 Minuten), dann `bash mitton.sh mama.mp4`.

| Datei | Inhalt |
|---|---|
| `kopf.js`, `szenen.js` | Quelle der 26 Szenen. Danach immer `python3 bau.py`, das setzt `web/film.js` zusammen |
| `web/monster.js` | `Zottel` (Bausatz für Fellmonster), `Grollo`, `Mama`, `Blobb` |
| `web/requisiten.js` | Schüssel, Löffel, Packung, Spritzer, Schlafzimmer |
| `web/kueche.js` | Küche mit Tür (`tuerK`), Schild, kippendem Kühlschrank (`kipp`, `tuer`, `leer`), Decke mit Balken |
| `klang.py` | Liste `K`: welches Geräusch aus welchen Aufnahmen besteht. Musik als Noten. Mischung mit gemessenen Pegeln |
| `klang/` | die benutzten Aufnahmen, alle CC0 |

Neue Stimmen: `zeilen.py` ändern, dann in `stimmen-frei/`: `sprechen2.py` (Bruno, Erzähler, Grollo mit `grollo.wav` als `ref/m.wav`), `monster.py` und `monsterwahl.py` (Mama, Blobb), `waehlen_mama.py` (bester Versuch),
danach hier `stimme.py`, `node plan.mjs`, `klang.py`. Am fertigen Video prüfen: `python hoertest-folge.py film.mp4 <folge> 0/3` (auch `1/3` und `2/3`, gleichzeitig).
