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
| "er soll nicht schon voraus sagen, was passiert oder ob einer hinter ihm steht, sondern irgendwas anderes" | **Der Held verrät nichts.** Erst passiert es, dann Stille, dann ein Spruch über etwas anderes. Tabelle in `anfang.md` |
| "nur 45 Sekunden", später noch einmal: "erstmal nur so 45 Sekunden" | Zwischendurch "1.30 min oder 1 min". **Neu: 25 bis 45 Sekunden** |
| Langer eigener Text: wie Bruno ist, wie die Videos sind ("reine Comedy und Sketch, kein Monster-Style", "Bruno redet so wenig wie möglich") | **Neueste und wichtigste Regeln: `bruno-sketch.md`** |
| Nennt Sätze und Gags aus "Essen ist fertig!" als Muster (abgenommen, mit den Ohren gucken, Auflauf läuft weg, Hund gewinnt) | Diese Art Witz ist richtig. Gleiche Machart, aber jedes Mal neue Witze |
| "nicht nur immer so Grusel Storys, sondern einfach normale Sachen, die passieren, wo er halt ist, wie er ist, frech und so" | **Alltag ist der Normalfall**, Grusel nur ab und zu. Regeln und Ideen: `alltag.md` |
| "Monster meistens nicht so krass" | Gegner sind normale Leute oder Hunde |
| "die sagen auch voll viele Beleidigungen" | Freche, harmlose Beleidigungen wegen Kleinkram |
| "weil sie so coole Sachen machen, entspannt, Backflip" | Mindestens ein cooler Trick, dabei gelangweilt gucken |
| "wie so ein 14-Jähriger in der Pubertät" | Bruno, 14, Nerd |
| "nicht mehr so wie eine KI anhört" | Mehrere Versuche je Satz, messen, besten nehmen |
| "mach da gratis" | Nur kostenlose Werkzeuge |
| "mit den Stimmen machen wir nicht weiter, wir verbessern die Personen" | Brunos Stimme so lassen, Arbeit in Figuren stecken |
| "Der Betonmann soll vielleicht in einem Video drin sein, nicht in allen, und immer unterschiedliche Sachen" | **Jede Folge bekommt etwas Neues.** Besondere Figuren und ihr Gag gelten nur für eine Folge. Keinen Dauerwitz daraus machen, außer der Nutzer wünscht es. Liste der verbrauchten Sachen: `serie-und-plan.md`, "Schon benutzt" |
| "Die Storys sind immer zu kurz und dann nicht mehr witzig" | **Mehr Geschichte:** mindestens fünf Stationen, an jeder geht etwas Neues schief. Ideen nie nur als Witz plus Schluss zeigen, sondern gleich ganz erzählen. Regeln: `alltag.md`, "Genug Geschichte" |
| "Da passiert zu wenig, zu wenig gesagt manchmal, mach es viel besser mit dem, was die sagen, die anderen sollen mehr reden" (zu Folge 13, Version 1) | **Die anderen reden viel, Bruno wenig.** Rund 130 bis 160 Wörter pro Minute Film, davon Bruno höchstens 20. Keine stumme Szene länger als 2 Sekunden, etwa alle 2 Sekunden ein neues Bild. Genaue Regeln: `bruno-sketch.md`, "Viel Gerede, viel los" |
| Lange Liste: Storytime, Kamera, Geräusche, Lippen, Räume | Steht in `storytime.md` |

## Auf Probe
**Folge 13, Version 2** (Nutzer zu Version 1: "zu wenig passiert, zu wenig gesagt, die anderen sollen mehr reden"). Zurücknehmen: `git log --grep "Folge 13 Version 2"`, dann `git revert <Nummer>`.
- **47 Wörter wurden rund 160.** Bruno hat davon nur 20. Länge: 69 Sekunden. Mama jammert über ein Kuchenvideo, telefoniert mit Sabine und liest Shampoo vor. Papa redet im Schlaf und erklärt seine Kunst.
- **Jede Figur hat ihre eigene Art Quatsch:** Mama macht aus Kleinkram ein Drama, Papa ist stolz auf Unsinn, Bruno verbessert mit einem Wort.
- **Was gesagt wird, sieht man auch:** "Keiner atmet!" und sogar Papas Zzz bleibt in der Luft stehen. "Energiesparmodus" und über Papa blinkt ein leerer Akku. "Mathe-Hausaufgaben" und die Hefte mit der Fünf liegen im Feuer.
- **Ein Grund für das letzte Wort:** Bruno sagt erst "Nö.", als die Serie gerade spannend ist. Danach kommt noch ein Witz obendrauf ("Ich bin vegan." sagt die Wurst).
- **Auch Dinge dürfen reden:** Die Würste in der Serie haben einen Mund und eine eigene Stimme (`oper` in `wlan.js`, Stimme `w`).

**Folge 13, Version 1, "Das WLAN ist weg"** (Nutzer zum Skript: "Dann mach das Video besser"). 39 Sekunden, 17 Szenen. Zurücknehmen: `git log --grep "Folge 13"`, dann `git revert <Nummer>`.
- **Zuerst die schwächste Figur neu bauen.** Bruno sah gut aus, Mama nicht. Neue Mama: große Augen mit Wimpern, großer Mund, Dutt mit Kochlöffel, rosa Strickjacke, Ringelshirt (`Mutter` in `familie.js`).
- **Jeder Satz bekommt einen Witz im Bild.** Mama fällt mit der Gardine herunter, danach guckt nur ihr Kopf aus dem Haufen. Papa malt mit Mayo ein WLAN-Zeichen an die Wand. Beim Hund hängt ein Fanclub-Plakat.
- **Alle werden wilder, Bruno bleibt gleich.** Er sitzt in fast jeder Szene am selben Platz mit demselben Gesicht. Genau dadurch wird der Rest lustig.
- **Die Lösung liegt im ersten Bild:** leeres Körbchen und ein Kabel, das wegrutscht. Keiner sagt etwas dazu.
- **Erst das Bild kaputt machen, dann der Spruch aus.** Nach "Das ist die Gardinenstange." kommt eine kleine Stille, dann kracht es.
- **Was danach kaputt ist, bleibt kaputt:** Die Gardine hängt als Umhang an Mama und als Schärpe an Papa, das Bild hängt schief.
- **Nie ein einzelner Finger nach oben.** Das sah aus wie ein Stinkefinger. Offene Hand oder winken.
- **Wichtige kleine Dinge brauchen eine Farbe, die sonst nicht im Bild ist.** Das gelbe Kabel war auf dem bunten Teppich kaum zu sehen, jetzt ist es lila.
- **Fremdwörter für die Aufnahme so schreiben, wie man sie spricht** ("Weelahn", "Schampuh"). Im Untertitel steht das echte Wort. Nach neuen Aufnahmen die alten `roh/*.json` löschen, sonst wird das alte Ergebnis bewertet.

**Folge 12, "Essen ist fertig!"** (erste reine Alltags-Folge, 34 Szenen). Zurücknehmen: `git log --grep "Folge 12"`, dann `git revert <Nummer>`.
- **Alltag wie ein Abenteuer filmen:** Die rohe Kartoffel bekommt einen Lebensbalken und die Schrift "ENDGEGNER", wie in Brunos Spiel. Der Witz aus dem ersten Bild (Spiel) kommt in der Küche wieder.
- **Jede Station hat ihren eigenen Ort oder ihr eigenes Ding:** Zimmer, Kartoffel, Schälen, Sofa, Auflauf, Telefon, Nacht. Alle 7 bis 10 Sekunden etwas Neues.
- **Eine verrückte Sache pro Alltags-Folge reicht** (der Auflauf bekommt Beine), und alle behandeln sie normal: Mama ruft "Hinsetzen!", und auch der Auflauf setzt sich.
- **Der Erste im Bild ist der Letzte im Bild:** Der Dackel starrt in Szene 1 auf den Controller und hat am Ende gewonnen.
- **Keiner sagt, was passiert:** Bruno erklärt weder die Spinnweben noch Papas Bart. "Drei Stunden später" reicht.
- **Ruf aus einem anderen Zimmer** klingt dumpf und mit Hall (`FERN` in `klang.py`).
- **Innen am Tag** braucht mehr Licht von vorn, sonst sind die Gesichter dunkel (`tagL` in `buehne.js`).
- **Erwachsene klingen wie Erwachsene:** Die alte Mama-Stimme war zu piepsig (400 Hz). Die neue liegt bei 230 Hz, Papa bei 85 Hz. Nach dem Aufnehmen immer messen.
- **Ganze Figur prüfen:** Im letzten Bild steckte Bruno halb im Bett. Jede Szene einmal groß ansehen, auch das Ende.
- **Stimme nachbauen:** Hinweistext und Aufnahme müssen genau gleich enden. Fehlt am Ende der Aufnahme ein Wort, sagt die Stimme es vor jedem neuen Satz.

**Folge 11, "Der Betonmann"** (Nutzer schickt Figuren und Sätze fertig auf Englisch: Küche mit Blaugrün, Schachbrettboden, oranger Lampe, Bruno im blauen Pi-Hoodie, rosa Zottelmonster, grauer Betonmann, 25 bis 35 Sekunden).
Zurücknehmen: `git log --grep "Folge 11"`, dann `git revert <Nummer>`.
- **Genau so will er es haben:** Er beschreibt Küche, Bruno und Grollo so, wie sie in "Mama" aussehen. Farben, Linien und Bruno sind also die Vorlage für neue Folgen. Ort, Gegner und Gag wechseln trotzdem.
- **Seine Sätze wortgleich nehmen.** Eigene Ideen kommen ins Bild, nicht in den Text.
- **Hintergrund-Gag (verbraucht, nicht wiederholen):** Eine Figur steht von der ersten Sekunde an regungslos da, niemand erklärt sie. In jeder Einstellung bewegen sich nur ihre Augen ein kleines Stück. Erst spät sagt sie leise einen Satz.
- **Danach ein zweiter Gag ohne Worte:** Im letzten Bild steht sie plötzlich woanders (neben Bruno) und hält ihm die Packung hin. Das Monster klebt draußen am Fenster.
- **Ein Satz bekommt ein Bild, das ihn beweist:** "Der Kühlschrank war teurer als du" zeigt das Preisschild am Fell (9,99) und dann das am Kühlschrank (999).
- Die 25 bis 35 Sekunden galten nur für diese eine Folge. Jetzt gelten 25 bis 45 Sekunden.

**Folge 10, "Mama"** (Nutzer schickt einen langen Auftrag: "Bruno Extreme Storytime Comedy"). Alles steht in `extrem-comedy.md`. Zurücknehmen: `git log --grep "Folge 10"`, dann `git revert <Nummer>`.

| Wunsch aus dem Auftrag | Neue Regel | So gebaut |
|---|---|---|
| Monster wie nervige Leute behandeln | Erst Charakter aufschreiben, dann bauen | eitler Grollo, langsamer Blobb, winzige Mama |
| Ton professionell und genau zum Bild | **Echte Aufnahmen und echte Instrumente**, kein gerechneter Ton | `beispiel-mama/klang.py`, alles CC0 |
| Musik bei Pointen weg | Stille vor und nach dem Spruch | `musik: 'aus'` je Szene |
| Reaktion nach jedem Spruch | Eigenes Bild vom Gegner | 26 kurze Szenen statt 14 |
| Viel Bewegung, Akrobatik | Salto mit voller Schale, ohne zu verschütten | Szene 13 und 14 |
| Kreative Beleidigungen, nicht in jedem Satz | Vergleich, falsches Lob, Einzeiler, Tipp abwechseln | siehe Tabelle in `extrem-comedy.md` |

Ob Stimmen und Ton dem Nutzer gefallen, ist noch offen. Claude kann nicht hören, also nachfragen.

**Folge 9, die Geisterbahn: sechs Bilder vor dem Film** (Nutzer: "ein anderes Video mit einer anderen Idee", dann "Wir machen Geisterbahn"). Beim Bauen gelernt:
- **Das heilige Essen nie vor das Gesicht halten**, sondern seitlich auf Brusthöhe. Zuckerwatte aus vielen kleinen Kugeln mit einem Umriss nur außen. Große gestreifte Kugeln sehen aus wie Wolle.
- **Decken gestalten.** Im Hochformat ist das obere Drittel oft nur Decke: Wimpel, Fledermäuse an Fäden, Lichterbogen.
- **Kostüme müssen billig aussehen:** Preisschild, Pappnase am Gummiband, Namensschild. So bleiben es normale Leute und keine Monster.
- **Taschenlampe unterm Kinn:** Licht von unten (`sonne`), hinten dunkel (`hinten: .5`), Strahl mit Deckkraft .3.
- **Die sechs Bilder haben dem Nutzer gefallen** ("Ja mach das"). Diesen Schritt beibehalten.
- **Film erst ohne Ton** (Nutzer: "mach erstmal ohne Ton, weil der ist kacke"). Die jetzigen kostenlosen Stimmen und Geräusche gefallen ihm nicht. Bis es bessere gibt: stumm mit Untertiteln liefern, Zeiten aus `zeiten.py`. Keine alten Stimmen daruntermischen.
- **Salto seitlich drehen** (um die Blickachse), dann bleibt das gelangweilte Gesicht die ganze Zeit zur Kamera, auch kopfüber. Vorwärts gedreht sieht man nur Rücken und Haare.
- **Stimmen für alle** (Nutzer: "mach mir mal eine Stimme für alle Leute vom Video"): sechs verschiedene Stimmen, kostenlos, auf Probe. Aufbau in `stimmen.md` unter Geisterbahn.
- **Gerüche sichtbar machen:** grüne Wölkchen (`Dunst`), kräftig und neben dem Gesicht. Zu blass sieht man sie nicht.
- **Version 2:** Szenen 2 bis 4, 6 und 7 neu, weil Bruno in Version 1 alles angesagt hat.
- **Schluss spiegelt den Anfang:** Zuerst schleicht einer hinter Bruno, am Ende steht Bruno hinter dem Nächsten.
- **Licht von unten nur für den, der die Lampe hält.** Steht jemand anderes vorn, bekommt er sonst eine schwarze Stirn: dann `sonne` weiter nach vorn (`[.5, -.5, 3.6]`) und `grund: .7`.
- **Gags im Hintergrund brauchen freie Sicht:** Der Dackel mit dem Gebiss läuft oben auf der Lehne, nicht dahinter.

**Eigener Plan und schönere Bilder: Version 6** (Nutzer: "fokussieren wir uns erstmal darauf, dass die Videos gut aussehen und wir einen guten Plan haben und nicht immer andere Videos klauen müssen").
Zurücknehmen: `git log --grep "Ein Stern. Version 6"`, dann `git revert <Nummer>`. Stimmen ruhen so lange, es bleibt bei der jetzigen.

| Schwach in Version 5 | Neue Regel | So gebaut |
|---|---|---|
| Große leere Flächen: Tisch, Kühlschrank, Flur, Handy | **Jede große Fläche bekommt etwas darauf** | Holzmaserung, Zettel, Bilder, gefüllte Kühlschranktür |
| Das Käsebrot sah wie Pappe aus | **Der wichtigste Gegenstand ist der schönste** | Kruste, Krume, laufender Käse |
| Licht kam von nirgendwo | **Man sieht, woher das Licht kommt** | Mondstrahl, Lampe im Flur, Lichterkette |
| Jede Idee begann mit einem fremden Video | **Ideen kommen aus der eigenen Serie** | `serie-und-plan.md`: "Hausnummer 13" mit acht Folgen |

Verworfen beim Ausprobieren: dicke Lichtstrahlen (alles wurde milchig), Käsetropfen aus einzelnen Stäben (sah aus wie eine Gabel).

**Umbau von "Ein Stern." zu Version 2** (Nutzer: "Wie machen wir das noch besser", dann "Mach das mal"). Version 1 ist gesichert.
Zurücknehmen: `git log --grep "Ein Stern. Version 2"` nennt die Nummer, dann `git revert <Nummer>`. Dieses Heft danach nicht mit zurücksetzen, sondern den Stand ändern.

| Schwach in Version 1 | Neue Regel | So gebaut |
|---|---|---|
| Erstes Bild war ein dunkler Türknauf | **In Bild 1 ist die Gefahr groß zu sehen, und in der ersten halben Sekunde kracht etwas.** (ersetzt durch Version 4: leise schleichen geht auch) Der erste Satz startet nach 0,5 s | Tür fliegt auf, Blitz, Einbrecher springt mit hochgerissenen Armen herein |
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

**Version 4 von "Ein Stern."** (Nutzer: "nicht, dass das Monster reinspringt, sondern schleicht", "macht keinen Sinn, dass er aus dem Schrank ins Wohnzimmer kommt, und der Regen",
"die Farben sind so blass, ich will kräftige nehmen"). Zurücknehmen: `git log --grep "Ein Stern. Version 4"`, dann `git revert <Nummer>`.

| Schwach vorher | Neue Regel | So gebaut |
|---|---|---|
| Einbrecher springt laut herein | **Gruselige Figuren schleichen.** Zehenspitzen, Knie hoch, nach jedem Schritt kurz einfrieren, Kopf dreht sich | `schleich()` in `film.js`, dazu "Psst" zum Zuschauer |
| Haustür sah aus wie ein Schrank, Regen kam aus dem Nichts | **Der Ort muss in einer Sekunde klar sein.** Kommt jemand von draußen, zuerst das Haus von außen zeigen | `garten.js`: Haus im Regen, rote Haustür mit Fenster und Hausnummer, innen Fußmatte, Schirmständer, draußen Laterne |
| Einbrecher stand plötzlich in der Küche | **Jeder Weg ist zu sehen.** Wer in einen Raum kommt, kommt durch eine sichtbare Tür | Küche hat jetzt eine Tür zum Flur, er schleicht hinter Bruno hindurch |
| Farben blass | **Kräftige Farben**, trotzdem geordnet: Blaugrün gegen Rot-Orange, jede Figur mit eigener Knallfarbe | neue Farben in `farben.md` |

Die Regel "in der ersten halben Sekunde kracht etwas" aus Version 2 ist damit ersetzt: Die Gefahr ist sofort groß zu sehen, darf aber leise sein. Geräusche unter einem Satz (Türknarren, Schritte) leise halten, sonst versteht man das Wort nicht.

**Version 5 von "Ein Stern."** (Nutzer schickt drei Vorbilder noch einmal: "die sind auch in der jetzt Perspektive, also gerade bricht einer ein, guck dir genau an, wie die aufgebaut sind, vom Anfang an").
Zurücknehmen: `git log --grep "Ein Stern. Version 5"`, dann `git revert <Nummer>`.

| Schwach vorher | Neue Regel | So gebaut |
|---|---|---|
| "Neulich ist bei uns einer eingebrochen", alles schon vorbei | **Alles passiert gerade jetzt.** Gegenwart, Er-Form | "Zwei Uhr nachts. Bruno macht sich ein Käsebrot. Sonst ist alles ruhig." |
| Erzähler sagte dasselbe wie das Bild | **Ton harmlos, Bild gefährlich** | Beim harmlosen Satz schleicht der Einbrecher ins Haus, bei "ruhig" knarrt die Diele |
| Bruno merkte den Einbrecher erst, als der ihn ansprach | *verworfen, siehe "nicht voraussagen":* Der Held stellt müde fest, was gerade passiert | "Toll. Gerade bricht hier einer ein." |
| Erzähler sprach fünfmal dazwischen | **Der Erzähler redet am Anfang, danach reden die Figuren** | nur noch drei Einsätze |

Alles zum Anfang: `anfang.md`.

## Verworfen
| Was | Warum |
|---|---|
| Flacher 2D-Look der ersten Folge | "ganz schlimm", zu steif |
| Müllmonster und Zahnfee | zu krass, keine normalen Leute |
| Bezahlte Dienste | Nutzer möchte kein Geld ausgeben |
| Blasse, gedämpfte Farben aus Version 3 | "so blass, ich will kräftige". Die Ordnung (kühl gegen warm, blaue Schatten) bleibt |
| Nacherzählen in der Vergangenheit ("Neulich ..."), Ich-Erzähler | Vorbilder spielen im Jetzt |
| Einbrecher springt zur Tür herein (Version 2) | soll schleichen |
