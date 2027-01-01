# Extreme Comedy: die Regeln aus dem großen Auftrag (Folge 10, auf Probe)

Der Nutzer hat eine lange Liste geschickt: "Bruno Extreme Storytime Comedy". Hier steht, was davon neu ist und wie wir es gebaut haben.
Beispiel zum Nachschauen: `kit3d/beispiel-mama/` ("Mama", 45 s, 26 Szenen, ein Monster, ein Schleim, eine winzige Mutter).

## Was der Nutzer will
| Wunsch | So umsetzen |
|---|---|
| Bruno behandelt Monster wie nervige Leute | Er isst weiter, schaut nur kurz hoch, meckert über Kleinkram |
| Nicht jeder Satz eine Beleidigung | Wechseln: Vergleich ("wie der Badteppich von meiner Oma"), falsches Kompliment, kurzer Einzeiler ("Ach so."), Alltagstipp ("Putz dir mal die Zähne. Alle drei.") |
| Nach dem Spruch die Reaktion zeigen | Auf jeden Spruch folgt ein eigenes Bild vom Gegner: Kinnlade, große Augen, beleidigt |
| Jedes Monster ist jemand | Eine Zeile Charakter je Figur, **bevor** sie gebaut wird (Tabelle unten) |
| Ton passend zum Bild | Jeder Schritt, jede Tür, jedes Tuch bekommt ein Geräusch zur genauen Zeit. Anleitung unten |
| Musik mit Pausen | Vor der Pointe wird es still. Die Stille ist der Trommelwirbel |
| Einmal etwas Akrobatisches | Salto mit der Müslischale, und er verschüttet nichts |
| Überraschender Schluss | Der Größte hat vor der Kleinsten Angst, und Bruno hat zum ersten Mal auch Angst |

Die alte Regel "nicht so krass" gilt weiter: Monster dürfen groß und bunt sein, aber **flauschig, eitel, albern**. Keine Wunden, kein Blut, keine echten Waffen.

## Figuren mit Charakter
| Figur | Art | Bewegung | Stimme |
|---|---|---|---|
| Grollo, pinkes Zottelmonster mit Waschzettel | eitler Schauspieler, schnell beleidigt | große Gesten, verschränkte Arme, heult | tief, viel Melodie |
| Blobb, gelber Schleim mit Socke im Bauch | langsam, denkt spät, lacht über den falschen | wabbelt, sinkt zusammen | hell, langsam |
| Mama Grollo, winzig, Lockenwickler | wütend und praktisch | steht still, zeigt mit dem Finger | schnell, scharf |

**Der Witz steckt am Körper.** Ein Zettel "BADTEPPICH 30° NICHT FÖNEN" am Fell macht Brunos Spruch wahr. Den Zettel sieht man vorher klein und nach dem Spruch groß.

## Aufbau (45 Sekunden)
1. **0 bis 4 s:** Gefahr im Bild, Erzähler harmlos ("Ein ganz normaler Abend.").
2. **4 bis 20 s:** Gegner droht, Bruno antwortet mit Alltag, Gegner immer beleidigter. Drei Runden.
3. **20 bis 25 s:** Angriff, Salto, Krach, danach **Stille** und ein kleiner Satz.
4. **25 bis 30 s:** Der Gegner gibt alles (Brüllen direkt in die Kamera), Bruno steht im Wind und gibt einen Tipp.
5. **30 bis 39 s:** Umkehr: Jemand viel Kleineres ist viel schlimmer.
6. **39 bis 45 s:** Neues Bild, das keiner erwartet (alle drei im selben Bett), dunkel, letzter Satz, Schlusspunkt.

## Zeiten kürzen
Pausen vor einem Satz 0,1 bis 0,4 s, nach dem Satz 0,1 s. Nur an zwei Stellen länger: nach dem Krach (0,35 s Stille) und vor Brunos Spruch nach dem Brüllen (0,9 s).
Eine stumme Reaktion braucht 0,8 bis 1,0 s, ein Salto mit Krach 1,5 s.

## Ton mit echten Aufnahmen (kostenlos)
Der selbst gerechnete Ton gefiel dem Nutzer nicht ("der ist kacke"). Jetzt: echte Geräusche und echte Instrumente.
- **Geräusche:** zwei freie Sammlungen (CC0, ohne Namensnennung, auch für Geld verwendbar): npm-Pakete `@fastmotion/sfx` (320 Stück) und `game-sound-effects` (997 Stück, unter anderem von Kenney).
  Die benutzten liegen in `kit3d/beispiel-mama/klang/`. Mehr holen: `npm pack @fastmotion/sfx game-sound-effects` und entpacken.
- **Musik:** Noten aus `klang.py`, gespielt mit `fluidsynth` und einem Soundfont (`apt-get install fluidsynth musescore-general-soundfont`). Schleichen: gezupfte Streicher, Fagott, Klarinette. Angriff: Pauken, Posaunen. Bett: Spieluhr.
- **Mehrere Aufnahmen übereinander** machen ein gutes Geräusch: Schritt auf Holz + tiefer Schlag + etwas Bass = schweres Monster. Dieselbe Aufnahme bei jedem Schritt ein wenig höher oder tiefer.
- **Regen** läuft durch: draußen hell, in der Küche dumpf, im Bett ganz leise.
- **Lautstärke gegen die Stimme:** Geräusche −4 dB, Musik im Mittel −12 dB, Regen rund −24 dB. `klang.py` misst das und druckt es aus. Unter Sprache werden Musik und Geräusche leiser.
- **Jeden Musikteil einzeln auspegeln** (`PEG`). Erst war alles zusammen gemessen: Die Posaunen waren laut, und das Zupfen war 17 dB leiser, also nicht zu hören.
- **Immer den Hörtest am fertigen Video machen** (`hoertest-folge.py`). Er fand drei Sätze, die unter Donner, Türknall und Posaunen verschwanden. Lösung: Auf einem kurzen Satz wie "Ruhe!" nie Musik oder Knall, lieber Stille.
- Ein Zischen (`'mitte'` in der Liste `K`) wird an seiner lautesten Stelle auf die Bewegung gelegt, nicht am Anfang.
- In jeder Szene steht `musik: 'an' | 'leise' | 'aus' | 'tick' | 'drama' | 'schlaf' | 'schluss'`.

## Stimmen für Monster
- Frei entworfene Monsterstimmen (`monster.py`) **schreien fast immer** (360 bis 600 Hz), auch wenn "tief" dabeisteht. Gut wurden nur die helle Mama (324 Hz) und der Schleim (353 Hz).
- **Besser für tiefe Figuren:** eine eigene tiefe Stimme aus einer alten Folge als Vorlage nehmen (Grollo = der beleidigte Graf), sechs Versuche je Satz, dann 1 bis 5 Halbtöne tiefer. Danach prüfen, ob man ihn noch versteht: Ein Satz wurde bei 5 Halbtönen unklar und bekam nur 2. So klingt er groß und spielt trotzdem.
  Das Tieferlegen ist nur für Monster erlaubt, nicht für Bruno oder den Erzähler.
- **Gebrüll** nicht sprechen lassen: zwei echte Brüll-Aufnahmen übereinander, dazu tiefes Grollen.

## Bildfehler, die vorkamen
- Zottelponys verdecken die Brauen: Gesicht größer frei lassen, die Haare oben als Büschel aufstellen.
- Zimmerdecke flimmerte, weil Decke und Wand gleich hoch lagen: Decke 3 cm tiefer setzen und ohne Schatten.
- Ein ausgestreckter Finger verdeckt leicht ein Auge: Hand nach außen und unter Kinnhöhe.
- Untertitel verdeckt den Mund: Kamera tiefer zielen, dann rückt das Gesicht hoch.
- Breite des Bildes im Hochformat vorher rechnen: halbe Breite = Abstand × tan(Winkel / 2) × 0,5625.
