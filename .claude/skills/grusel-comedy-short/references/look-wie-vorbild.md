# So kommt das Bild nah an die Vorbilder

Inhalt: Das Geheimnis · Gemessene Werte · Gesicht · Licht · Umrisse und Unschärfe · Untertitel · Requisite · Vorgehen · Fehler, die vorkamen

## Das Geheimnis
Die Vorbilder sind **3D-Körper mit einem gezeichneten Gesicht**. Der Kopf ist eine einfache Kugel, aber Augen, Lider, Brauen,
Nase und Mund sind flache Linien, die auf dem Kopf kleben. Echte Kugelaugen und Rundnasen sehen dagegen nach Spielzeug aus. Das war
bei uns der größte Unterschied, größer als Licht oder Farben.

## Gemessene Werte (acht Vorbilder, ohne Ränder und Untertitel)
| Wert | Vorbilder | Ziel |
|---|---|---|
| Helligkeit Mitte (0 schwarz, 1 weiß) | 0,20 bis 0,44 | nachts 0,25 bis 0,45, am Tag bis 0,5 |
| hellste Stellen | 0,74 bis 0,89 | nie reinweiß auf Haut |
| dunkelste Stellen | 0,03 bis 0,11 | dunkel, aber nicht schwarz |
| Sättigung Mitte | 0,33 bis 0,39, Park bei Nacht 0,66 | um 0,35 bis 0,45 |

Nachmessen: `python3 kit3d/farben_messen.py mein-video.mp4`, statt nach Gefühl zu schieben. Welche Farben wohin gehören: `farben.md`.

## Gesicht (`kit3d/web/zeichnen.js`)
`maske()` legt eine durchsichtige Zeichenfläche passend auf den Kopf. Maße sind Meter, die Figur ist rund 1,3 m groß.
- **Augen der Hauptfigur:** hochkant oval, 0,066 breit und 0,077 hoch (Radius), braune Iris 60 % des Auges, Pupille 60 % der Iris,
  ein großer und ein kleiner Glanzpunkt. Dünne braune Linie rundherum.
- **Müder Blick:** Das Lid ist eine Fläche in dunklerer Hautfarbe, die das obere Drittel bis die Hälfte verdeckt. Unten eine **kräftige, fast
  gerade schwarze Linie**, darunter ein schmaler lila Schatten. Diese Linie trägt den genervten Ausdruck.
- **Brauen:** innen dick und eckig, außen spitz. Kurz halten.
- **Nase:** nur ein Bogen und ein heller Fleck. **Mund:** ein kurzer Strich, beim Reden eine kleine Form mit Zähnen oben.
- **Wangen:** flacher rosa Fleck mit klarer Kante, kein weicher Verlauf.
- **Monster:** große runde Augen, kleine graublaue Iris (46 %), Augenweiß leicht gelblich mit feinen roten Adern, lila Augenringe, drei Falten,
  hohe dünne Brauen. Grinsen über die halbe Gesichtsbreite, viele schmale Zähne, Fältchen an den Mundwinkeln. Haut normal beige, nicht grün oder grau:
  So wirkt es wie ein echter Mensch, mit dem etwas nicht stimmt.

## Licht
- **Zwei Farbstufen mit harter Kante**, kein Verlauf. Auf der Haut ist der Schatten eine sattere Version der Farbe, kein Grau. In dunklen Ecken und im Raum
  kippt er nach **Nachtblau oder Lila**. Alles zu Farben steht in `farben.md`.
- **Genau eine Schattenkante im Gesicht.** Das Hauptlicht steht immer schräg neben der Kamera und nur wenig höher. Dann fällt der Schatten auf eine
  Wange und das Kinn. Steht es zu hoch, sieht der Schatten wie ein Bart aus.
- Nebenlichter (Laternen, Lichterkette) stark herunterdrehen. Jedes macht eine weitere Kante. `kern.js` staucht das Licht zusätzlich, damit nichts ausbrennt.
- Dünner heller Rand auf der Lichtseite. Innenräume warm, Himmel und Schatten blau.
- Dächer und Markisen keinen Schatten werfen lassen, sonst steht die Figur darunter im Dunkeln.

## Umrisse und Unschärfe
Dünne dunkle Linie um jede Form. Bei Nahaufnahmen wird alles hinter der Figur 1,5 bis 3,5 Pixel weich (`tief`, `unscharf` in der Kamera). Das löst die Figur vom Hintergrund.

## Untertitel
Normale Schreibung mit großem Anfang, **keine Großbuchstaben**. Fette runde Schrift, dunkler Rand, bei drei Viertel der Bildhöhe, 2 bis 4 Wörter.
Jede Figur hat ihre Farbe: Hauptfigur gelb, Monster pfirsich, Erzähler weiß mit einem gelben Wort. Kaum hüpfen lassen.

## Requisite
In den Vorbildern hält der Junge fast immer etwas: Saft, Glas, Chips, Leine. Das gibt den Händen etwas zu tun und zeigt, wie egal ihm alles ist. Bruno hat eine
Tasse Kakao mit der Aufschrift "NEIN." (`tasse: 1`). Verschränkte 3D-Arme sahen verknotet aus, also lieber ein Gegenstand in einer Hand, die andere hängt.
Auf Brusthöhe halten, sonst liegt der Untertitel darauf.

## Vorgehen beim Verbessern
1. Ein großes Einzelbild vom Vorbild neben ein eigenes mit gleichem Bildausschnitt legen.
2. Den **größten** Unterschied suchen und nur den ändern. 3. Neu rechnen, wieder ansehen. Einzelbilder dauern Sekunden, der ganze Film Minuten.

## Fehler, die vorkamen
Haut überstrahlt weiß (zu viele Lampen) · Schatten wie ein Bart (Licht zu hoch) · grüne Haut (Farbton mit Grauanteil) · Straße sah aus wie Wasser (weiche Flecken,
jetzt klare Reifenspuren) · Laden innen dunkel (Haus gegenüber lag vor der Lampe).
