# Lern-Heft: was der Nutzer sagt und was wir daraus lernen

**Vor jeder neuen Folge ganz lesen. Nach jeder Rückmeldung sofort ergänzen**, auch nach einem kurzen "mach das besser". Der Nutzer hat
ausdrücklich darum gebeten: Alles, was er zum Stil schreibt, und jede Änderung daran wird hier fürs nächste Mal gespeichert.

## So wird das Heft geführt
1. **Wunsch** mit seinen Worten kurz festhalten, dann **Regel** daraus machen, dann **Stand** eintragen: `gilt`, `auf Probe` oder `verworfen`.
2. Neues ist zuerst **auf Probe**. Erst wenn der Nutzer sagt, dass es gut ist, wird daraus `gilt`. Schweigen ist kein Ja.
3. **"Nicht gut" heißt: alles zurück.** Vor jedem Umbau die alte Version sichern (Video und Projektordner kopieren) und den Umbau als eigene
   Änderung in Git speichern, damit `git revert <Nummer>` genau ihn zurücknimmt. Danach die Zeile hier auf `verworfen` setzen, mit dem Grund. Die Zeile bleibt
   stehen, sonst macht man denselben Fehler noch einmal.
4. Widerspricht eine neue Rückmeldung einer alten Regel, gewinnt die neue. Die alte Stelle in den anderen Dateien auch ändern.
5. Nur Dinge zum Video aufschreiben. Nichts Persönliches (Name, Adresse, Konten, wo jemand gerade ist).

## Was gilt
| Wunsch des Nutzers | Regel |
|---|---|
| "wie er guckt, wie er redet, genervt" | Hauptfigur ist genervt und cool, nie ängstlich vor der Gefahr |
| "die ganze Zeit so rumstehen" war schlecht | In jeder Szene passiert etwas mit Körper oder Händen |
| "Mund und so sollen sich gut bewegen" | Lippen aus Buchstaben und gemessener Lautstärke |
| "nur 45 Sekunden" | Höchstens 45,0 s, zuerst normale Pausen kürzen |
| "Monster meistens nicht so krass" | Gegner sind normale Leute oder Hunde |
| "die sagen auch voll viele Beleidigungen" | Freche, harmlose Beleidigungen wegen Kleinkram |
| "weil sie so coole Sachen machen, entspannt, Backflip" | Mindestens ein cooler Trick, dabei gelangweilt gucken |
| "wie so ein 14-Jähriger in der Pubertät" | Bruno, 14, Nerd |
| "nicht mehr so wie eine KI anhört" | Mehrere Versuche je Satz, messen, besten nehmen |
| "mach da gratis" | Nur kostenlose Werkzeuge |
| "mit den Stimmen machen wir nicht weiter, wir verbessern die Personen" | Brunos Stimme so lassen, Arbeit in Figuren stecken |
| Lange Liste: Storytime, Ich-Erzähler, Kamera, Geräusche, Lippen, Räume | Steht in `storytime.md` |

## Auf Probe
**Umbau von "Ein Stern." zu Version 2** (Nutzer: "Wie machen wir das noch besser", dann "Mach das mal"). Version 1 ist gesichert.
Zurücknehmen: `git log --grep "Ein Stern. Version 2"` nennt die Nummer, dann `git revert <Nummer>`. Dieses Heft danach nicht mit zurücksetzen, sondern den Stand ändern.

| Schwach in Version 1 | Neue Regel | So gebaut |
|---|---|---|
| Erstes Bild war ein dunkler Türknauf | **In Bild 1 ist die Gefahr groß zu sehen, und in der ersten halben Sekunde kracht etwas.** Der erste Satz startet nach 0,5 s | Tür fliegt auf, Blitz, Einbrecher springt mit hochgerissenen Armen herein |
| Bruno guckte immer gleich | **Vier bis fünf große Gesichter je Folge, dazwischen Ruhe.** Groß wird es nur wegen der heiligen Sache | Funkelaugen beim Käsebrot, Augenrollen, Panik um den Käse, ein Zwinkern am Schluss |
| Bruno stand und kaute | **Er tut nebenbei etwas Schwieriges und tut so, als wäre nichts** | duckt sich unter dem Griff weg, Drehsprung auf die Küchenplatte, weicht im Sitzen fliegenden Dosen aus |
| Beleidigung kam ohne Grund | **Zuerst fasst jemand die heilige Sache an, dann kommt die Beleidigung** | Einbrecher tippt ans Brot, Käse fällt, Bruno kickt ihn mit dem Fuß zurück, dann "Wischmopp" |
| Beim Salto sah man nur den Mantel | **In der Zeitlupe zählt das Gesicht.** Körper quer, Gesicht zur Kamera, vorn der Gelangweilte | Einbrecher schwebt schreiend durchs Bild, Bruno beißt davor ins Brot |

Regler dafür: Bruno hat jetzt `ir` und `pup` (Größe von Iris und Pupille), `augG` (Auge größer), `glanz` (Funkeln). Große Augen mit kleiner Iris (`ir: .34`) wirken
erschrocken, große Iris (`ir: .84`) mit `glanz: 1` wirkt verliebt. Sitzen: `SI` und `baum()` in `film.js`. Käse: `Kaese` in `sachen.js`, `br.kaese.visible`.

**Neue Farben für "Ein Stern.", Version 3** (Nutzer: "Das geht noch besser, guck dir mal die Farben an, von meinem Video und von allen Videos von Nox").
Version 1 und 2 sind gesichert. Zurücknehmen: `git log --grep "Ein Stern. Version 3"`, dann `git revert <Nummer>`. "Geht noch besser" war kein Nein zu Version 2.

| Schwach in Version 2 | Neue Regel | So gebaut |
|---|---|---|
| Orange Wand, grüne Schränke, rot-weißer Boden, alles gleich laut | **Ein Ort hat zwei Farbfamilien: eine kühle und eine warme** | petrolfarbene Wände, warmes Holz |
| Hintergrund so hell wie Bruno | **Hintergrund dunkler und blasser, das Gesicht leuchtet** | `hinten: .82` in der Bühne |
| Braune Schatten, grelles Weiß | **Schatten nachtblau, Licht cremig** | `schwarz`, `weiss` in der Bühne |
| Tag und Nacht sahen fast gleich aus | **Am Tag helle Wände und helles Holz** | Tapeten hellen mit `tag` auf |

Nebenbei behoben: Zwei Untertitel lagen kurz übereinander. Regel: **Fängt der nächste Satz an, verschwindet der alte sofort.**
Alle Messwerte, Farbpaare und Regler: `farben.md`.

## Verworfen
| Was | Warum |
|---|---|
| Flacher 2D-Look der ersten Folge | "ganz schlimm", zu steif |
| Müllmonster und Zahnfee | zu krass, keine normalen Leute |
| Bezahlte Dienste | Nutzer möchte kein Geld ausgeben |
