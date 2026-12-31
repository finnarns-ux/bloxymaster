# Nachbau: wie alles aufgebaut ist

Alles hier ist an den acht Vorbildern gemessen oder an Einzelbildern abgelesen und mit Bruno im Ordner `kit/` nachgebaut.
Maße gelten für 1080 x 1920 Pixel, 30 Bilder pro Sekunde.

Inhalt: 1 Schnitt und Kamera · 2 Hauptfigur · 3 Gesicht · 4 Sprechen und Bewegung · 5 Ausraster · 6 Monster · 7 Häuser und Straße ·
8 Innenräume · 9 Einblendungen · 10 Ton · 11 Baukasten benutzen · 12 Ganze Folge Schritt für Schritt · 13 3D-Look · 14 Typische Fehler

## 1 Schnitt und Kamera
| Folge | Look | Einstellungen | Mitte | kurze (10 %) | lange (10 %) | Zoom pro Sekunde |
|---|---|---|---|---|---|---|
| 1 | 3D | 31 | 2,2 s | 1,4 s | 3,1 s | 3,1 % |
| 2 | 3D | 37 | 2,5 s | 1,5 s | 3,9 s | 3,0 % |
| 3 | 3D | 29 | 2,3 s | 1,2 s | 5,2 s | 3,9 % |
| 4 | 3D | 31 | 2,4 s | 1,2 s | 3,4 s | 4,0 % |
| 5 | flach | 75 | 1,4 s | 0,9 s | 2,3 s | 5,6 % |
| 6 | flach | 58 | 1,7 s | 1,0 s | 2,5 s | 6,4 % |
| 7 | flach | 72 | 1,2 s | 0,8 s | 1,8 s | 8,2 % |
| 8 | 3D, dicke Linien | 67 | 1,3 s | 0,5 s | 3,2 s | 2,0 % |

Automatisch gezählt, einzelne Schnitte können fehlen oder zu viel sein.

- **Die Kamera fährt fast immer langsam hinein.** Je nach Folge in 71 bis 100 % der messbaren Einstellungen, in Folge 8 nur in
  54 %. Herausfahren kommt fast nie vor. Seitliche Schwenks sind selten.
- Schnitte sind hart. Keine Blenden.
- Im flachen Look jede Einstellung kurz halten und dafür schneller zoomen.
- Einstellungsgrößen im Wechsel: Totale (Figur 30 bis 45 % der Höhe), Halbnah (Kopf 25 bis 35 % der Bildbreite), Nah (Kopf 45 bis
  60 %), Gegenstand allein. Nie zweimal dieselbe hintereinander.
- Der Spruch kommt nah, die Drohung in der Totale: Monster groß, Figur klein und ruhig.

## 2 Hauptfigur
Maße in Kopfhöhen (H) und Kopfbreiten (B):
| Teil | flach | 3D |
|---|---|---|
| Kopf | Ei, B = 0,86 H, unten schmaler | Kugel, B = 0,93 H |
| ganze Figur | etwa 3,4 H | 3,4 H |
| Schulterbreite | etwa 0,9 B, schmaler als der Kopf | 0,9 B |
| Oberkörper | gut 1 H | 1 H |
| Beine mit Schuhen | gut 1,2 H, dünn | 1,3 H |
| Arme | Schläuche mit Ellbogenknick, etwa 0,2 B dick | Kästen mit Falten |

Reihenfolge beim Zeichnen: Bodenschatten, Beine, Schuhe, Körper, Kragen, Ohren, Kopf, Schattenkante, Augen, Nase, Mund, Haare, Brauen,
Gegenstand, Arme, Hände. Die Hände liegen **vor** dem Gegenstand.

Schatten: pro Form genau eine dunklere Fläche an der rechten Seite, 8 bis 15 % breit, harte Kante. Auf dem Kopf oben links ein
weicher heller Fleck.

**Bruno** hat dieselben Verhältnisse, aber alles andere ist eigen: Topfschnitt, Sommersprossen, grüner Bademantel mit hellem Kragen,
Schlafanzug, Hasen-Hausschuhe, deren Ohren mitspielen (hängen = müde, stehen = Alarm).

## 3 Gesicht
| Teil | Lage und Größe |
|---|---|
| Augenmitte | 45 % der Kopfhöhe von oben (3D: 43 %) |
| Augenabstand | 40 % der Kopfbreite, Mitte zu Mitte |
| Auge | 29 bis 33 % der Kopfbreite breit, etwas höher als breit |
| Augenhöhle | dunklerer Ring in Hautton, rund 15 % größer als das Auge |
| Lid | dunkler Hautton, deckt die obere Hälfte, untere Kante als dicke Linie |
| Pupille | flach: schwarz, 40 % der Augenbreite. 3D: braune Iris dazu. Lichtpunkt oben links |
| Braue | 25 bis 29 % der Kopfhöhe, so breit wie das Auge, dick, runde Enden |
| Tränensack | kurzer Bogen direkt unter dem Auge |
| Nase | winziger Bogen bei 64 % |
| Mund | 20 % der Kopfbreite, flach bei 81 %, 3D bei 71 % |

**Gefühle entstehen aus vier Reglern:** Lid (0 offen bis 1 zu), Winkel der Brauen, Höhe der Brauen, Mundform. Werte für acht
Gefühle stehen in `kit/studio.js` unter `GES`: normal, genervt, skeptisch, frech, schock, wut, zufrieden, denkt.
Erst die Augen bewegen, dann den Kopf. Bei Haaren muss die Braue unter dem Pony frei sichtbar bleiben.

## 4 Sprechen und Bewegung
- **Mund:** springt zwischen festen Formen, etwa 10- bis 12-mal pro Sekunde, ohne Übergang: Strich, klein, oval, breit, auf. Zwischen
  Wörtern kurz zu. A = auf, O/U = oval, E/I = breit, M/B/P = zu.
- **Beim Sprechen bewegt sich sonst fast nichts.** Kopf dreht einmal zur Seite oder nickt leicht, eine Hand geht hoch und bleibt da.
- **Nach dem Satz** sofort Strichmund, 0,3 bis 1 s stehen lassen.
- **Leben in der Ruhe:** Atmen (1 % der Körperhöhe, etwa alle 3 s), Blinzeln alle 3 bis 4,5 s für 0,16 s, dazu immer etwas im
  Hintergrund: Laub, Regen, Lampe, Blinkpunkt der Uhr.
- **Schnelle Bewegung:** kurz ausholen, dann schnell mit leichtem Überschwingen ins Ziel. Aufprall: Kamera 0,2 s um 10 bis 15 %
  hineinstoßen und wackeln.
- Echte 30 Bilder pro Sekunde, fast keine Standbilder (0,2 bis 5 %).

## 5 Ausraster, Bild für Bild (Folge 5)
| Zeit | Bild |
|---|---|
| 0,0 s | Augen springen ganz auf, Pupillen klein, Mund nach unten. Musik weg |
| 0,2 bis 1,0 s | leiser Satz, kaum Mundbewegung |
| ab 0,3 s | **ein** Lid zuckt halb zu und wieder auf, etwa alle halbe Sekunde |
| 0,5 bis 2 s | Haut wird langsam rot, von unten her. Brauen kippen Stück für Stück nach innen. Kamera fährt schneller hinein |
| dann | Schnitt: rote Strahlen, Kopf rot, Ader an der Stirn, Dampf, ganz offener Mund, Arme hoch |
| 1,5 bis 3 s später | Schnitt auf die Wirkung: Risse in den Scheiben, Monster weicht zurück |
| danach | wieder normales müdes Gesicht, als wäre nichts gewesen |

## 6 Monster bauen
1. Eine einzige lange Silhouette. Mindestens doppelt so lang wie die Figur oder deutlich breiter.
2. Haut grau-grün oder porzellanweiß. Kleidung dunkel und schlicht, damit das Gesicht leuchtet.
3. Augen: viel Weiß, winzige Pupille, dunkle unregelmäßige Ringe. Blick starr auf die Figur.
4. Grinsen breiter als der Abstand der Augen. 10 bis 16 einzelne Zähne, dunkler Mund, farbiger Rand. Einen Zahn verfärben.
5. Ein normales Ding, das nicht passt: Lockenwickler, Schlafmaske, Schleifen. Es sagt, wer das Monster gern wäre.
6. Bewegung langsam und gleichmäßig. Sprünge nur beim Zugreifen.
7. **Regler Laune** von Grinsen bis Angst: Mundbogen dreht um, Pupillen werden noch kleiner, Brauen innen hoch, Hände vor den
   Bauch, Schweißtropfen. Dieselbe Figur wirkt dann bemitleidenswert.
8. Vor dem ersten ganzen Bild nur Teile zeigen: Augen im Spalt, Hand, Schatten.

## 7 Häuser und Straße
Ein Haus, Schritt für Schritt (Breite = 1): Wand 1 breit und 0,72 hoch, Giebel 0,5 hoch · 22 waagerechte Brettlinien, etwas dunkler
als die Wand · rechte Seite als dunkler Streifen · Dachkante dick, darunter helle Leiste · rundes Fenster im Giebel · links Sprossenfenster
mit Läden und Blumenkasten · rechts Tür mit Kranz, Vordach und zwei Pfosten · Schornstein · Briefkasten mit Namen.

Ein zweites Haus ist **dasselbe** Haus mit anderer Wand-, Tür- und Dachfarbe.

Ebenen der Straße von hinten nach vorn: Himmel mit Verlauf, Wolken oder Mond, Umriss am Horizont, Hügel, Bäume, Häuser, Rasen,
Lattenzaun, Gehwegplatten, Bordstein, Straße mit gelben Strichen, Laterne, fallendes Laub. Dunkle Ecken zum Schluss.

Drei Zustände (Regler `lieb`, `nacht`, `kaputt`): Zuerst mischt man alle Farben mit einem Lilaton (0, 48 und 80 %). Bei "kaputt" kommen
kahle Bäume, Bretter vor dem Fenster, fehlende Zaunlatten, Risse und ein riesiger Mond dazu. Das warme Fenster bleibt.

## 8 Innenräume
Rückwand mit Streifentapete · untere 25 % Holzvertäfelung mit Kassetten · Boden als Schachbrett oder Dielen, die zum Betrachter breiter
werden · ein Fenster mit Vorhang und Mond · **eine Tür, die wichtig wird** · eine Hängelampe als warme Lichtinsel. Vorn ein Tisch, der
unten 25 % abdeckt: Das spart die Beine und gibt Platz für den Untertitel.

- **Treppe nach unten:** nur Trittflächen, oben schmal und schwarz, unten breit und hell. Sieht man Stirnseiten, wirkt sie wie eine
  Treppe nach oben.
- **Dunkelheit:** schwarzes Bild, nur zwei halb geschlossene Augen. Billig zu bauen und immer lustig.

## 9 Einblendungen
| Was | Lage | Aussehen |
|---|---|---|
| Uhr | links 5 %, 10 bis 18 % der Höhe | dunkler runder Kasten, 80 % deckend. Titel 28 px, Wert 74 px in Rot, leichter Schein, blinkender Punkt |
| Untertitel flach | Mitte, 75 % der Höhe | GROSS, 54 px im Baukasten (Vorbild etwas kleiner), Weiß, schwarzer Rand, ein Wort in Limette |
| Untertitel 3D | Mitte, 73 % der Höhe | normal geschrieben, etwa 70 px, Farbe je Figur oder ein Wort orange |
| Rundenkarte | Titel 29 %, Gegenstand 48 %, Wort 69 % der Höhe | lila Strahlen, die sich langsam drehen, alles springt in 0,2 s auf Größe |
| Knöpfe | über dem Kopf der Figur | zwei Pillen, Grün und Rot, federn nacheinander auf |

Untertitel zeigen 1 bis 4 Wörter, blenden in 0,1 s ein und wechseln mit dem Satzteil. Pointen allein stehen lassen. Schriften, die passen: Montserrat
ExtraBold und Oswald SemiBold (beide frei, liegen in `kit/fonts`). Welche Schrift das Vorbild genau nutzt, ist geschätzt.
Unten 20 % und rechts 12 % frei lassen, dort liegen die Knöpfe von TikTok.

## 10 Ton
- **Lautheit** der Vorbilder: meist -12 bis -15 LUFS, Folge 3 und 4 leiser (-21). Ziel etwa -14 bis -16.
- **Musik** läuft fast durch und liegt in Sprechpausen 7 bis 18 dB unter der Stimme. Gezupfter Bass, kurze schiefe Akkorde, tapsig.
  Automatisch gemessenes Tempo 103 bis 144, ungenau.
- **Musik stoppt** vor dem wichtigsten Spruch und beim Verlust der heiligen Sache. Die Stille macht den Witz.
- **Geräusche:** jeder Schnitt mit Bewegung ein leises Wusch, jeder Zahlenwechsel ein Ping, jede Drohung ein tiefer Schlag. Dazu kleine echte
  Geräusche der Figur (Knirschen, Schlürfen) genau in die Stille.
- Im Baukasten: klingel, wusch, schlag, stufe, knarz, knirsch, rieseln, klick, aus, plopp, ping, steigen, dampf, riss, angst.

Die Vorbilder wurden gemessen, nicht gehört. Genaue Instrumente sind eine Einschätzung.

## 11 Baukasten benutzen
Ordner `kit/`, geprüft in dieser Umgebung. Braucht Node, Playwright mit Chromium, ffmpeg, Python mit numpy.
| Datei | Zweck |
|---|---|
| `studio.js` | zeichnet alles: `bruno`, `monster`, `haus`, `strasse`, `kueche`, `treppe`, `schale`, `packung`, `telefon`, `uhr`, `untertitel`, `karte`, `knoepfe`, `kamera` |
| `folge-demo.js` | fertiges Beispiel, 24 s, zum Kopieren |
| `folge-muster.js` | Musterblatt mit allen Gesichtern, Mündern, Monstern und Orten |
| `folge-zahnfee.js`, `zeilen-zahnfee.json` | ganze Folge auf Deutsch, 81 s, 33 Szenen, eigener Bösewicht und eigenes Zimmer. **Beste Vorlage für neue Folgen** |
| `plan.mjs` | macht aus den Szenen automatisch den Tonplan |
| `render.mjs` | macht Kontrollbilder oder das fertige Video |
| `ton.py`, `ton-demo.json` | Musik, Geräusche, Stimmen mischen |
| `stimmen.py`, `zeilen-beispiel.json` | Stimmen über ElevenLabs mit Zeiten je Buchstabe |

```bash
node kit/render.mjs kit/folge-muster.js muster.png 0.5,1.5,2.5,3.5,4.5,5.5,6.5,7.5,8.5,9.5
python3 kit/ton.py kit/ton-demo.json ton.wav
node kit/render.mjs kit/folge-demo.js demo.mp4 ton.wav      # rund 15 Sekunden
```

Wichtigste Regler:
- `bruno(x, y, größe, {t, ges, wut, blick:[-1..1,-1..1], mund, lid:[l,r], armL:[x,y,knick], schale:{x,y,voll}|false, ohren, ohneBeine})`
- `monster(x, y, größe, {t, laune:-1..1, blick, zaehne, armL, armR, kopftuch})`
- `kamera(t, {start, zoom, fx, fy, stoss, wackel, dreh}, () => {...})`. `fx, fy` ist der Punkt in der Bildmitte.
- Szene: `{dauer, uhr:[titel, wert], zeilen:[{wer,text,a,b,zeiten}], ut:[[von,bis,'TEXT *WORT*']], mal(t,s), oben(t,s)}`

Neue Figur: `bruno` kopieren, Haare, Kleidung und Schuhe tauschen, Gesicht und Maße lassen. Neuer Ort: `kueche` kopieren.

## 12 Ganze Folge Schritt für Schritt
1. Skript schreiben und mit `scripts/check_script.py` prüfen.
2. Zeilen in `zeilen.json` eintragen. `stimmen.py` ohne `--los` zeigt den Preis. Nutzer fragen. Erst **einen** Testsatz erzeugen und
   anhören lassen, dann den Rest. Kostenlose Konten dürfen über das Skript nur die
   Standardstimmen nutzen, keine Bibliotheksstimmen (Fehler 402). Welche auf Deutsch funktionieren, steht in `stimmen.md`.
3. Szenenliste mit `szene({sagt:[pause,'id',pause], uhr, laute, stille, mal})` anlegen. Dauer, Mund und Untertitel rechnet sie aus
   `zeiten.json` selbst aus. Die Zeiten kommen in `TEXTE`, siehe `folge-zahnfee.js`. Pro Satz eine Einstellung, vor jedem Spruch 0,3 bis 0,7 s Luft.
4. `folge-demo.js` kopieren und Szenen bauen. Zuerst das erste Bild mit dem versteckten Hinweis und das Schlussbild.
5. Kontrollbilder rendern, je Szene Mitte und Schluss. **Ansehen** und Fehler beheben. Dem Nutzer die Tafel zeigen.
6. Tonplan: `node kit/plan.mjs folge.js stimmen-ordner plan.json`, danach `python3 kit/ton.py plan.json ton.wav`.
7. Video rendern (81 s Film brauchen etwa 80 s), Bilder ansehen, Standbilder, Länge und Lautheit prüfen. Ton wieder abschreiben
   lassen (`/v1/speech-to-text`), damit klar ist, dass man jedes Wort über der Musik versteht. Dann schicken.

## 13 Der 3D-Look (Folge 1 bis 4 und 8)
Der Baukasten hier macht nur den flachen Look. Für 3D den Skill `cartoon-audio-short` nutzen und so einstellen:
- Körper aus einfachen Formen (Kugel, Kasten, Zylinder) mit abgerundeten Kanten, matte Farben, zwei Helligkeitsstufen.
- Umriss dünn und dunkel. In Folge 8 um Figuren dreimal so dick wie um die Welt.
- Eine Hauptlampe von oben links, kaltes Umgebungslicht, warme Lampen als Inseln. Vorn scharf, hinten unscharf.
- Kamera auf Augenhöhe des Kindes oder tiefer, dann wirken Erwachsene riesig. Zoom 3 bis 4 % pro Sekunde.
- Gesichter flach auf die Kugel zeichnen, nicht modellieren.

## 14 Typische Fehler
- Figur zappelt beim Reden: nimmt ihr die Ruhe und damit den Witz.
- Augen ganz offen im Normalzustand: wirkt freundlich statt genervt.
- Monster zu früh ganz sichtbar oder zu niedlich.
- Uhr überdeckt Gesicht oder Hinweis. Knöpfe liegen auf dem Kopf. In Totalen große Monster kleiner zeichnen (rund 0,8), damit ihr
  Kopf unter der Uhr bleibt.
- Lispeln und Nuscheln als Schreibweise ("Daf ift") nur bei Sätzen, die man auch ohne Ton im Untertitel versteht.
- Musik läuft über die Pointe.
- Umlaute stoßen in großen Zahlen und Titeln oben an. Platz lassen.
