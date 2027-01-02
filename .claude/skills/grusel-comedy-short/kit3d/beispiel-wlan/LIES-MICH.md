# Beispiel: "Das WLAN ist weg" (Version 2, 69 Sekunden, Alltag, neueste Vorlage)

Alle drehen ohne WLAN durch, nur Bruno nicht. Der Hund hat den Router. Regeln: `../../references/bruno-sketch.md`. Skript: Folge 13.
Einrichten: `kit3d` kopieren, dann nacheinander `beispiel-stern`, `beispiel-mama`, `beispiel-beton`, `beispiel-essen` und `beispiel-wlan` darüberkopieren (`cp -r beispiel-…/. .`). Weiter wie in `beispiel-mama/LIES-MICH.md`.

| Datei | Inhalt |
|---|---|
| `web/familie.js` | **neue Mama** `Mutter(szene)`: große Augen mit Wimpern, großer Mund, Dutt mit Kochlöffel (`dutt`), Strickjacke, Ringelshirt. `traenen: 1` lässt sie weinen |
| `web/wlan.js` | Router, Kabel (`setz2(punkte)`), Laptop (`mal(...)` malt den Bildschirm), Körbchen "WURST", Gardinen-Haufen, Staub, Lagerfeuer, Wandmalerei (`mal2(0 bis 1)`), Shampoo, Deckenzelt "PRIVAT" mit Lichterkette und Fanclub-Plakat, Chips, Schärpe und Umhang, Matheheft, `oper` (sprechende Würste auf dem Bildschirm) |
| `web/daheim.js` | `Wohnzimmer` mit abnehmbaren Gardinen (`vor`), Bild, Lampe, Sofa und Hocker, jeweils 0 oder 1 |
| `web/mensch.js` | `streck` zieht den Oberkörper lang, Handgelenk geschlossen |
| `kopf.js` | Helfer: `woh`, `bru`, `pap`, `mam`, `turm` (Mama auf dem Stuhl), `haufen`, `stein` (Lagerfeuer), `reihe` (alle auf dem Sofa), `hoehle` und `vorn` (Zelt), `schau` (Blick auf den Laptop), `mama_da` (Mama mit Laptop), `telefonat`, `akku` (leerer Akku über Papa) |
| `szenen.js` | 28 Szenen |
| `klang.py` | neue Musik: `engel` (Heiligenschein), `steinzeit` (Trommeln, Okarina), `schmalz` (Liebesfilm), `hektik` (Mama in Panik), `floete` (Papa übt Blockflöte). `TV`: Stimme kommt aus dem Laptop |
| `bogen.py` | Übersicht aus fertigen Bildern: `python3 bogen.py u.jpg 8 250 "1:.1,.5,.9;2:.5"` |

Stimmen wie bei "Essen ist fertig!", dazu `ref/w` (`wurst.wav`) für die Wurst. Auswahl mit `waehlen_wlan.py`.

Neue Figuren oder Sachen immer in `DINGE` eintragen, sonst bleiben sie in der nächsten Szene stehen.
