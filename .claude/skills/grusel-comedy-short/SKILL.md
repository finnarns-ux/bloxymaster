---
name: grusel-comedy-short
description: Schreibt und plant kurze Hochkant-Cartoons (TikTok, Shorts, Reels), in denen ganz normale Alltagssachen oder etwas Gruseliges passieren und die freche Hauptfigur Bruno nur genervt ist. Enthält Humor-Regeln, Satzmuster, Mimik, passende ElevenLabs-Stimmen, Figurenbau, Stadt, Look, Folgen-Bauplan, genaue Maße zum Nachbauen und einen fertigen Zeichen-Baukasten für MP4-Videos aus der Analyse von acht Vorbildern sowie die eigene Figur Bruno. Immer benutzen, wenn es um Bruno, Nox oder "so Videos wie vorhin" geht, um neue Folgen, Ideen, Sprüche, Skripte, Stimmen, Monster oder Storyboards für gruselig-lustige Cartoons, um eine genervte oder coole Figur gegen Monster, oder wenn jemand weitere solche Videos zum Studieren schickt, auch wenn das Wort Skill nicht fällt.
---

# Grusel-Comedy-Short

Der ganze Humor steht auf einem Satz: **Die Welt meint den Horror ernst, nur die Hauptfigur nicht.**
**Nicht jede Folge ist Grusel.** Der Nutzer will vor allem normale Sachen aus dem Alltag (Schule, Familie, Supermarkt), in denen Bruno frech und entspannt bleibt: zuerst `references/alltag.md` lesen. Was unten über Monster und Gefahr steht, gilt nur für Grusel-Folgen.

Bild, Licht und Musik nehmen die Gefahr ernst. Die Hauptfigur ist wie ein **14-Jähriger in der Pubertät**: völlig entspannt,
genervt, frech, und sie regt sich nur über Kleinkram auf. Sobald sie Angst zeigt, ist der Witz weg.

Mit dem Nutzer auf Deutsch, kurz und einfach reden. Die Sprache des Videos vorher klären, falls sie offen ist.

## Eigene Figur statt Kopie
Die Vorbilder stammen vom Kanal @levrai_nox. Ihre Machart ist frei, ihre Figuren nicht. Deshalb Nox, seine
Mutter, Mr. Nighty und die anderen nicht auftreten lassen, keine Folge nacherzählen und keine Sprüche
übernehmen. Zitate in den Referenzen zeigen nur, wie ein Muster funktioniert.

**Standardfigur Bruno (14), der Nerd:** dicke Wuschelhaare, riesige runde Brille mit Klebeband, müde Augen, blauer Hoodie mit weißem π, rote Kopfhörer um den Hals. Dazu gehören seine Mutter, vor der alle Angst haben, und Dackel Wurst. Will der Nutzer eine andere Figur, braucht sie
dieselben vier Dinge: eine einfache Kopfform, müde Augen, immer gleiche Kleidung, **eine Sache, die ihr heilig ist**.

## Zuerst lesen: die neuesten Regeln
**`references/bruno-sketch.md`** hat der Nutzer selbst so geschrieben: Bruno redet fast nichts und wird nie laut, nur Alltag, keine Monster, 25 bis 45 Sekunden. **Diese Seite gewinnt gegen alles andere hier.** Regeln zu Monstern, Beleidigungen in jedem zweiten Satz und Bademantel sind älter und gelten nur noch, wenn er es ausdrücklich will.

## Zuerst lesen: das Lern-Heft
`references/lernheft.md` sammelt alles, was der Nutzer zum Stil gesagt hat, und was davon gilt, auf Probe ist oder verworfen wurde. **Vor jeder Folge lesen, nach jeder
Rückmeldung ergänzen.** Vor einem Umbau immer die alte Version sichern: Sagt der Nutzer am Ende "nicht gut", kommt alles zurück.

## Zuerst lesen: unsere Serie
`references/serie-und-plan.md`: die eigene Serie "Hausnummer 13", die erste Staffel, der Arbeitsplan (sechs Bilder zeigen, bevor der Film gebaut wird) und die Bild-Regeln.
**Neue Ideen kommen von dort, nicht aus fremden Videos.**

## Ablauf
1. **Wunsch klären.** Neue Idee, fertiges Skript oder Video? Fehlt nur Kleinkram, sinnvoll entscheiden und sagen.
2. **Ideen** (wenn gefragt): 10 Stück, je ein Satz mit Widerspruch und Schluss. `references/folgen-analyse.md` lesen,
   damit sie sich im Bau unterscheiden und keine Vorlage nachmachen.
3. **Bauplan** ausfüllen (unten). Zuerst das Ende festlegen, denn der Hinweis darauf muss ins erste Bild.
4. **Skript** schreiben. **Zuerst `references/anfang.md`: Alles passiert gerade jetzt, der Erzähler sagt etwas Harmloses, und das Bild zeigt gleichzeitig die Gefahr. Nie "Neulich ist ... passiert".** Für laute, schnelle Comedy mit Monstern zusätzlich `references/extrem-comedy.md` (neuester Auftrag des Nutzers, dort steht auch der Ton mit echten Aufnahmen). Dann `references/dialog-und-mimik.md` und `references/comedy-timing.md` lesen. Für kleine Geschichten im Haus dazu `references/storytime.md` (Kamera- und Geräuschliste). Neben jede Szene den eigenen kleinen Witz schreiben.
5. **Prüfen:** `python3 scripts/check_script.py <datei.md>` (rechnet aus den Wörtern die Länge, statt sie zu
   raten; stumme Action kommt dazu), dann die Checkliste unten durchgehen.
6. **Video** (wenn gewünscht): `references/nachbau.md` lesen und dem Ablauf in Abschnitt 12 folgen. Der Baukasten in `kit/`
   zeichnet Bruno, Monster, Häuser, Räume, Uhr und Untertitel und macht daraus ein MP4 mit Ton. Für Stimmen
   `references/stimmen.md` lesen, für neue Orte und Figuren `references/welt-und-look.md`. **Zuerst den 3D-Baukasten `kit3d/` nehmen** (`kit3d/LIES-MICH.md`):
   Der Nutzer fand den flachen Look zu steif. `kit/` nur, wenn er ausdrücklich flach möchte. **Vor dem ersten Bild die Farben festlegen: `references/farben.md`** (kräftig, ein kühler und ein warmer Ton je Ort). `references/look-wie-vorbild.md` erklärt, wie das Bild nah an die
   Vorbilder kommt. Stimmen gehen kostenlos mit `kit3d/stimmen-frei/`. Kostet etwas Guthaben, vorher den Preis nennen und fragen.

Schickt der Nutzer neue Videos zum Studieren: `bash scripts/analyse_video.sh <video> <ordner>` macht Bildtafeln,
Schnittliste und Tonspur. Alle Tafeln ansehen, das erste Bild einzeln und groß. Danach neue Erkenntnisse in die
passende Referenz schreiben und dabei falsche alte Regeln berichtigen, statt nur anzuhängen.

## Länge: 25 bis 45 Sekunden
Neuester Wunsch des Nutzers (davor galten 60 bis 90 Sekunden). Rund **50 bis 85 gesprochene Wörter**. Nennt er für eine Folge eine andere Länge, gilt die.

## Comedy zuerst: der entspannte Teenager
Das wünscht sich der Nutzer am meisten. So sind die Vorbilder gebaut:
- **Die Gefahr ist ihm egal, die Kleinigkeit nicht.** Der Einbrecher kommt mit dem Messer, und er meckert über dreckige Schuhe.
- **Er beleidigt frech, aber wegen Kleinkram und nie aus Angst.** Passende Wörter: Vollpfosten, Lauch, Lappen, dummer Verräter, Alter, Boah.
  Eine Beleidigung alle zwei bis drei Sätze, jedes Mal eine andere. Nichts über Herkunft, Aussehen, Behinderung oder Sexualität.
- **Er verrät nichts.** Nie "Hinter mir steht einer" oder "Deine Nase fällt ab". Erst passiert es, dann kurz Stille, dann ein Spruch über
  etwas anderes ("Boah. Wer riecht hier so nach Döner?"). Regeln und Beispiele: `references/anfang.md`, "Der Held verrät nichts".
- **Die anderen schimpfen zurück** und werden immer unsicherer. Gespräch statt Ansage: Mindestens drei Leute reden.
- **Einmal macht er etwas richtig Cooles**, zum Beispiel einen Backflip in Zeitlupe, schaut dabei gelangweilt und sagt danach einen kleinen Satz ("Na also. Geht doch.").
- **Der Lieblingssatz kommt wieder.** "Schuhe aus" steht am Anfang, auf dem Schild, im Kampf und als letzter Satz.
- **Jemand Normales ist schlimmer als die Gefahr**, am besten Mama.
- **Ruhig spielen, absurd erzählen.** Kein Dauergrimassieren, kein Dauerschreien. Pausen, Blicke und Kamera stehen in `references/comedy-timing.md`.
- **Der Erzähler ist ernst und liegt daneben** ("Zum Glück hat Bruno einen Wachhund." Der Hund lässt sich streicheln).

## Gegner: normale Leute und Tiere
Der Nutzer hat Folgen mit krassen Monstern (Müllmann, Zahnfee) abgelehnt. In den acht Vorbildern sind fast alle
Gegner **normale Leute**: Einbrecher, Busfahrer, Mama, Vater, Schwester, dazu Hunde. Nimm zuerst so jemanden. Fertig gebaut sind Uwe (Einbrecher), Mama, Horst (Hausmeister),
Jule (Pizzabotin), Herr Krause (Nachbar) und der beleidigte Einbrecher mit den langen Haaren. **Vor jeder neuen Person `references/leute-bauen.md` lesen**, denn jede braucht einen eigenen Umriss, echte Kleidung und Haare aus Strähnen. Soll es doch ein Monster sein, gibt es zwei Arten: **albern und flauschig** (`references/extrem-comedy.md`, neuester Wunsch) oder **leise unheimlich**, und dafür gilt:
- **Aussehen:** Alltagskleidung oder Uniform, graue oder blasse Haut, zu breites Dauergrinsen, starre Augen mit kleiner Pupille.
  Keine Riesen, keine Reißzähne, keine Krallen, keine Müllberge.
- **Sprache:** höflich, leise, 2 bis 5 Wörter. "Guten Abend, Bruno." statt "ICH FRESSE DICH!"
- **Bewegung:** langsam und wenig. Es steht da, neigt den Kopf, lächelt weiter. Unheimlich wird es, weil es nicht reagiert.
- **Auch beim Verlieren höflich:** "Das ist jetzt aber unhöflich." Kein Kreischen.
- **Stimme:** normale, warme Stimme, höchstens 1 bis 2 Halbtöne tiefer. Nicht verzerren, nicht doppeln, kein großer Hall.
- **Laut werden darf nur die Hauptfigur**, einmal.

## Bauplan einer Folge (Zeiten für 60 bis 115 Sekunden)
| Teil | Zeit | Was passiert |
|---|---|---|
| 1. Widerspruch | 0 bis 5 s | Zwei Dinge, die nicht zusammen wahr sein können. Gefahr schon im Bild |
| 2. Erster Spruch | bis 10 s | Die Figur zeigt, dass sie das kaltlässt |
| 3. Regel und Uhr | bis 20 s | Was will das Monster, wie viel Zeit bleibt? |
| 4. Dreierrunde | bis zur Mitte | Dreimal schlimmer werden. Jede Runde: Grusel, dann Spruch |
| 5. Heilige Sache | etwa Hälfte | Das Monster fasst das Einzige an, was der Figur wichtig ist |
| 6. Umkehr | danach | Jetzt hat das Monster Angst. Die Figur gewinnt mit einer Alltagsregel oder der Schwäche des Monsters |
| 7. Kurze Ruhe | 5 bis 10 s | Es scheint vorbei. Ein warmer oder trockener Moment |
| 8. Letzter Haken | Ende | Ein neuer Widerspruch, dann ein letzter müder Satz |

Der Plan ist ein Gerüst, keine Pflicht: Eine stille Verfolgungsfolge kommt fast ohne Runden aus. Teil 1, 6 und 8
braucht jede Folge.

### Die sechs stärksten Kniffe
1. **Hook als Widerspruch.** "[Normale Sache]. Warum dann [unmögliche Sache]?" Der Zuschauer muss die Antwort wissen.
2. **Die Lösung steckt im ersten Bild.** Klein, aber fair zu sehen. Am Ende wollen die Leute zurückspulen und
   nachschauen, und das bringt zweites Ansehen und Kommentare.
3. **Uhr im Bild.** Oben links eine kleine Anzeige, die herunterzählt oder Punkte zählt. Sie hält die Spannung,
   auch wenn gerade geredet wird. Sie wechselt mit der Geschichte den Text und kann selbst ein Witz sein.
4. **Ein einziger Ausraster.** Die Figur bleibt ruhig, bis die heilige Sache kaputtgeht. Weil sie vorher nie
   laut war, wirkt es. Zweimal ausrasten macht es kaputt.
5. **Mit den Regeln des Monsters gewinnen.** Es spielt Verstecken? Dann ist jetzt die Figur dran mit Zählen. Das
   ist lustiger als Kämpfen und braucht keine Waffen.
6. **Echt erkennt man am Fehler.** Doppelgänger sind zu nett und zu perfekt. Das gibt der Folge etwas Herz.

### Schluss: eine Form wählen
- **Schleife:** Das letzte Bild oder der letzte Satz ist wieder der Anfang.
- **Frage an die Zuschauer:** Zwei Antworten als Knöpfe ("Mama oder er?"). Beide müssen möglich sein, sonst schreibt keiner.
- **Größeres Monster:** Das besiegte war nur das kleine.

Danach spricht immer die Hauptfigur zuletzt, kurz und müde.

## Skript-Format
So schreiben, damit das Prüfskript es lesen kann:

```markdown
## Folge: Titel
**Heilige Sache:** … · **Uhr:** … · **Hinweis im ersten Bild:** … · **Schluss:** …

| Bild | Text | Brunos Gesicht |
|---|---|---|
| Zimmer, 3:00 Uhr, … | **Erzähler:** Satz. | kaut, schaut geradeaus |
| Nah auf Bruno | **Bruno:** Spruch. | Lider halb zu |
```

Zu jedem Spruch gehört das Gesicht, denn die Pause und der Blick sind der halbe Witz. Neue Folgen in
`docs/neue-folgen.md` des Projekts anhängen, falls es die Datei gibt.

## Grenzen
Die Hauptfigur wirkt wie ein Kind und viele Zuschauer sind jung. Darum gewinnt sie mit Köpfchen, Haushalt und
Frechheit, nicht mit Schusswaffen. Grusel über Andeutung (Augen im Dunkeln, etwas bewegt sich in der
Brotdose), nicht über Blut. Ein Tritt darf wehtun wie im Zeichentrick (Stern, wegfliegen, sitzen bleiben), aber keiner wird verletzt.
Freche Schimpfwörter sind erwünscht, siehe oben.

## Checkliste
- 25 bis 45 Sekunden, Bruno höchstens zwei kurze Sätze pro Szene, klare Pointe?
- Hat jede Szene ihren eigenen kleinen Witz? Kommt vor der Pointe eine Pause und danach Stille?
- Gibt es Gegensätze, also mindestens einen Gelangweilten und einen Nervösen?
- Ist der Gegner ein normaler Mensch oder ein Tier? Reden mindestens drei Figuren?
- Erkennt man jede Person schon am schwarzen Umriss?
- Regt sich Bruno nur über Kleinkram auf und bleibt sonst ganz entspannt?
- Gibt es eine richtig coole Aktion und mindestens drei verschiedene freche Beleidigungen?
- Versteht man in 5 Sekunden, was nicht stimmt?
- Kommen alle sieben Kameraeinstellungen vor, und hat jede Handlung ihr Geräusch (Schritte passend zum Boden)?
- Sieht jede Figur in jeder Szene gleich aus, auch nach dem Umziehen des Bildes in einen anderen Raum?
- Ist die Auflösung im ersten Bild versteckt?
- Würde der Grusel auch ohne Witze funktionieren?
- Hat jeder Spruch einen anderen Bau? Dreimal dasselbe Muster ist langweilig.
- Rastet die Figur höchstens einmal aus, und nur wegen der heiligen Sache?
- Gewinnt sie durch etwas, das vorher schon zu sehen war?
- Sitzt der letzte Satz, und will man danach zurück zum Anfang?
