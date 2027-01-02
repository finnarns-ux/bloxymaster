# Beispiel: "Essen ist fertig!" (72 Sekunden, Alltag, Stimmen, echte Geräusche, echte Musik)

Mama ruft zum Essen, aber es gibt noch keins. Regeln: `../../references/alltag.md`. Skript: Folge 12.
Einrichten: `kit3d` kopieren, dann nacheinander `beispiel-stern`, `beispiel-mama`, `beispiel-beton` und `beispiel-essen` darüberkopieren (`cp -r beispiel-…/. .`). Weiter wie in `beispiel-mama/LIES-MICH.md`.

| Datei | Inhalt |
|---|---|
| `web/daheim.js` | `Papa` (`bart` lässt den Bart wachsen), `Wohnzimmer`, `Fernseher` mit gemalten Bildern (`mal('kampf')`, `'gewonnen'`, `'werbung'`), `Auflauf` (Augen, Beine, laufen, schlafen), `Kartoffel`, `Schalen`, Besteck, Telefon, Controller, Spinnennetz |
| `web/leute.js` | `Mama(szene, { tag: 1 })`: Kleid, Schürze "CHEFIN", Kochlöffel im Dutt |
| `web/requisiten.js` | `Zimmer` jetzt auch am Tag (`tag: 1`) |
| `web/kueche.js` | Küche am Tag (`tag: 1`). Tisch breiter mit `ku.tisch.scale` |
| `web/buehne.js` | innen am Tag mehr Licht von vorn (`tagL: 1` in der Kamera) |
| `kopf.js` | Helfer: `spiel` (Bruno mit Controller), `sitz`, `mam`, `papt`, `liegt` (Papa schläft), `nacht`, `zzz`, `boss` (Lebensbalken) |
| `szenen.js` | 34 Szenen |
| `klang.py` | Musik `spiel` (alte Konsole), `sieg`, `werbung`, `drama2`. Schnarchen, Schälen, Telefon, Trippeln. `FERN`: Rufe aus dem anderen Zimmer |
| `pegel.py` | zeigt für jeden Satz, wie laut Musik und Geräusche daneben sind. Mindestens 9 dB leiser |

Stimmen: Mama `ref/f` (`mutter.wav`), Papa `ref/p` (`papa.wav`), Bruno `ref/t`, Erzähler `ref/n`. Auswahl mit `waehlen_essen.py`.
