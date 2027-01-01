# Beispiel: Die Geisterbahn (sechs Standbilder)

So startet man (Grundaufbau siehe `../LIES-MICH.md`):
1. Den Ordner `kit3d` kopieren, darin `cp -r beispiel-stern/. .` und danach `cp -r beispiel-bahn/. .`.
2. `bash tafel.sh probe 3x2 0.4,1.4,2.4,3.4,4.4,5.4 520` macht alle sechs Bilder.

| Datei | Inhalt |
|---|---|
| `bahn.js` | Front mit Maul, Tunnel (`weg` lässt die Kulissen nach hinten wandern), Kürbiswagen, Zuckerwatte (`biss`), Papierstreifen, Taschenlampe |
| `geister.js` | Graf (Preisschild, Umhang), Hexe Gabi (`nase: 1` lässt die Pappnase rutschen), Mumie (`nackt: 1` ohne Kopfwickel) |
| `buehne.js` | neu: `bunt` (rosa und grünes Seitenlicht), `himmel`, `grund`, `sonne` (Licht von unten) |
| `film.js` | sechs Bilder, je eines pro Sekunde, noch kein Film |
