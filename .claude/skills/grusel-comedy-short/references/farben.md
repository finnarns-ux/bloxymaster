# Farben: gemessen an allen acht Vorbildern

Der Nutzer wollte, dass die Farben näher an die Vorbilder kommen. Hier steht, was gemessen wurde und wie man es einstellt. Stand: auf Probe (siehe `lernheft.md`).
**Neuester Wunsch: kräftige Farben.** Die gedämpften Farben aus Version 3 waren dem Nutzer zu blass. Vorbild ist deshalb der bunteste Fall, der Park bei Nacht (Sättigung 0,60).
Nachmessen: `python3 kit3d/farben_messen.py mein-video.mp4 vorbild.mp4`. Danach immer auch Bilder nebeneinander legen, Zahlen allein reichen nicht.

## Die sieben Regeln
1. **Ein Ort hat zwei Farbfamilien, mehr nicht.** Eine kühle (Wand, Himmel, Schatten) und eine warme (Holz, Lampe, Essen). Alles andere im Raum ist eine blasse
   Mischung davon. Unser Fehler vorher: orange Wand, grüne Schränke, rot-weißer Boden, blauer Himmel, rote Vorhänge, alles gleich laut.
2. **Der Hintergrund ist etwas dunkler als die Figur** und bei Nahaufnahmen weich, aber nicht blass. Das Hellste im Bild ist fast immer das Gesicht. So findet man die Figur sofort, auch auf dem Handy.
3. **Schatten sind nachtblau oder lila**, nie braun und nie schwarz.
4. **Licht ist cremig warm**, nie reinweiß. Auch Papier, Kacheln, Zähne und Handy-Bildschirm sind creme.
5. **Kräftig, aber geordnet.** Wand und Holz dürfen satt sein, wenn sie zu den zwei Farbfamilien gehören (Blaugrün gegen Rot-Orange). Nie drei laute Familien im selben Raum.
6. **Jede Figur hat ihre eigene Farbe, die sich von der Wand abhebt.** Blauer Pulli vor petrolfarbener Wand geht, weil er heller und satter ist. Lila Mantel
   vor lila Wand geht nicht.
7. **Tag und Nacht deutlich trennen.** Nacht: kühle Wand, warme Lampe. Tag: helle, cremige Wand, warmes Holz, blasser Himmel. Ein neuer Ort bekommt neue Farben.

## Gemessene Werte
Helligkeit 0 bis 100. "Schatten" und "Licht" geben an, wohin die dunkelsten und hellsten Stellen kippen.
| Vorbild | Helligkeit Mitte | hellste | Sättigung | Schatten | Licht | Farben im Bild |
|---|---|---|---|---|---|---|
| Park bei Nacht | 24 | 76 | 0,60 | stark blau | gelb-orange | Nachtblau, dazu Gelb-Orange |
| Straße und Zimmer nachts | 27 | 79 | 0,44 | blau-lila | rosa-creme | Lila, dazu Weinrot |
| Nachtbus (zwei Folgen) | 22 bis 25 | 70 bis 74 | 0,40 | blau-lila | creme | Lila und Petrol, dazu Rotbraun |
| Wohnzimmer nachts | 22 | 79 | 0,37 | blau-lila | rosa-creme | dunkles Lila, dazu rotes Sofa |
| Schulbus am Tag | 41 | 81 | 0,42 | leicht blau | creme | Petrol, dazu Bus-Gelb |
| Haus bei Regen | 42 | 81 | 0,40 | leicht blau | warm creme | Graublau, dazu Orangebraun |
| Haus mit dem Mann im Regenmantel | 31 | 73 | 0,42 | neutral dunkel | orange-creme | Petrol und Oliv, dazu Orange |
| "Ein Stern." Version 2 (unser altes) | 36 | **93** | 0,43 | rötlich braun | weißblau | Orange, Rot, Blau, Türkis, Gelb durcheinander |

Die Sättigung war bei uns also schon richtig. Falsch waren: zu helle weiße Stellen, braune Schatten und zu viele Farben auf einmal. Nicht einfach "bunter" oder "blasser" drehen.

## Fertige Farbpaare für neue Orte
| Ort | Wand | Muster | Holz und Möbel | Boden | Schatten | Knallfarbe |
|---|---|---|---|---|---|---|
| Küche nachts | `#0f6f80` | `#3fa8ae` | `#c4521c`, Kühlschrank `#e03a28` | `#f0c988` und `#7a2650` | Nachtblau | Gelb (Käse, Vorhang `#e8a21e`) |
| Flur nachts | `#136a88` | `#38a0b8` | `#c25e26`, Haustür `#d23a26` | `#cc7434` | Nachtblau | Gelb (Lampe, Vorhang) |
| Haus von außen nachts | `#12808f` | `#0f7686` | Rahmen `#f3e2c0`, Tür `#d23a26`, Dach `#8e2f52` | `#5a66b4` nass | Blau | Fenster `#ffe27a` |
| Küche am Morgen | Wand heller | | `#e8762c` | wie nachts | Dunkelbraun-lila | Obst |
| Figuren | | | | | | Pulli `#1f66e0`, Mantel `#7a34b4`, Schal `#ffa216` |
| Kinderzimmer nachts | `#3a3560` | `#504a80` | `#5a3a48` | `#4a3a50` | Lila | Gelb (Nachtlicht) |
| Straße nachts | `#1c2a55` | | `#3a4a70` | `#2c3a5e` | Blau | Laternen-Orange |
| Straße am Tag | `#c9a9a4` | | `#a8683c` | `#8d8a80` | Blaugrau | ein Auto oder eine Tür |

Kinderzimmer und Straßen sind Vorschläge nach den Messwerten, noch nicht ausprobiert.

## Regler in `kit3d/beispiel-stern/web/buehne.js`
Diese Bühne ist der neueste Stand. **Für neue Folgen von hier kopieren.** Alle Werte kann man je Szene in der Kamera setzen.
| Regler | Normal | Wirkung |
|---|---|---|
| `hinten` | 0,86 | Helligkeit von allem hinter der Figur. Am Tag 1,08 |
| `schwarz` | `#02041a` | Farbe der dunkelsten Stellen. Am Tag `#06030c`. Heller macht das Bild milchig |
| `satt` | 1,12 | Farbkraft des Hintergrunds bei Nahaufnahmen |
| `weiss` | `#fbf1df` | Farbe der hellsten Stellen |
| `schein`, `scheinY` | 0,1 und 760 | Warmer Lichtschein in der Bildmitte |
| `tagL` | aus | An: warmes Himmelslicht für Tagszenen |
| `licht`, `mond` | `#ffe6c4`, 2,2 | Farbe und Stärke des Hauptlichts |
| `seite`, `hoch` | 1 und 5,4 | Lichtseite wechseln (`-1`) und tiefer stellen, wenn ein Gesicht ganz im Schatten liegt |

Tapeten hellen sich mit `tag` von selbst auf (`TA` in `haus.js` und `kueche.js`). Zum Schluss kommt beim Zusammenbauen mit ffmpeg dieser Farbschritt:
`curves=all='0/0 0.1/0.065 0.25/0.24 0.6/0.73 0.83/0.88 1/0.965',eq=saturation=1.0`
(tiefe Stellen dunkler, helles Weiß gedämpft). Der alte Schritt mit `0.25/0.27` und Sättigung 0,74 gehört zu den alten Farben und macht die neuen milchig.

**Ergebnis "Ein Stern." Version 3 (zu blass):** Helligkeit Mitte 30, dunkelste 5, hellste 87, Sättigung 0,44. Schatten jetzt blau-lila statt braun, Orange von 33 auf 16 %,
Blau und Lila zusammen von 27 auf 52 %. Die hellsten Stellen sind wegen der Handy-Szene noch etwas über den Vorbildern (bis 81).

**Ergebnis Version 4 (kräftig):** Helligkeit Mitte 37, dunkelste 5, hellste 90, Sättigung 0,66.

## Fallen
- Vor jedem Bild die Zeichenfläche leeren (`clearRect` in `X.zeig`). Sonst bleibt in Lücken zwischen Wand und Decke das vorige Bild stehen.
- Nur Wände blau machen reicht nicht: Dann ist alles kalt und langweilig. Erst das warme Holz bringt den Gegensatz.
- Schatten ganz abdunkeln macht Gesichter grau. Das Hauptlicht dafür stärker stellen, nicht das Nebenlicht.
- Lücken zwischen Wand und Decke fallen auf, sobald das Licht kühler wird. Die Bühne füllt sie jetzt dunkel.
- Am Tag mit denselben Wandfarben sieht es aus wie nachts. Wände und Möbel müssen heller werden, nicht nur das Licht.
- Im letzten Farbschritt nie nur Blau herunterdrehen: Weiß wird dann gelbgrün und der blaue Pulli grünlich.
- Farbschritte zuerst an fünf Einzelbildern testen (mit `tile` nebeneinander), nicht am ganzen Video.
