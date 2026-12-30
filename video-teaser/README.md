# Laternen-Teaser (Blender, Klötzchen-Look)

Stand: Figuren, Stadt und Animation fertig (7 Szenen, 24 fps, 9:16). Offen: die endgültige Erzählerstimme.

Text: "In this town, your lantern shows how long you have left to live. Mine went out three days ago. And last night, something in the fog found me."

- `lib.py` Figuren, Häuser, Laternen, Materialien
- `anim.py` Szenen, Kamera, Bewegung. `python anim.py x <von-bis> <prozent> <samples> <ordner>`
- `face.py` zeichnet die Gesichter und die Schilder (41 YEARS, 2 DAYS, 0 DAYS)
- `finish.py` Untertitel, Glühen, fertiges MP4 (`finish_p.py` = Vorschau)
- `all.sh` rendert zuerst die Vorschau, dann die scharfe Version
- `cuts.json` Schnitte in Bildern, `words.json` Wortzeiten der letzten Teststimme

Braucht: `pip install bpy pillow`, ffmpeg, Schrift Lilita One (`npm pack @fontsource/lilita-one`).
Die Pfade in den Skripten zeigen auf den alten Arbeitsordner (`S`, `R`, `cd`) und müssen angepasst werden.
Neue Stimme: Wortzeiten nach `words.json`, Schnitte in `cuts.json` und `CUTS` in `anim.py` anpassen, dann neu rendern.
