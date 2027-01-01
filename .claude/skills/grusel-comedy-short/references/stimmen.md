# Stimmen

## Zuerst lesen: kostenlos mit dem eigenen Rechner (`kit3d/stimmen-frei/`)
Der Nutzer will nichts bezahlen. Das freie Programm Qwen3-TTS läuft ohne Konto und ohne Grafikkarte. Ordner in den Arbeitsbereich kopieren, dann:
1. `bash einrichten.sh`, danach `. ve/bin/activate; export HF_HOME=$PWD/hf HF_HUB_OFFLINE=1`
2. **Stimme entwerfen:** in `entwurf.py` pro Figur einen Probesatz und eine englische Beschreibung eintragen, dann `python entwurf.py 4 t d f` (vier Vorschläge, je etwa 1 Minute).
3. **Messen:** `python messalle.py tdf` zeigt Fehler, Tonhöhe und Tempo.
4. **Anhören lassen.** Claude kann nicht hören. Die besten 3 bis 5 mit Nummern als kurzes Video schicken und den Nutzer wählen lassen.
5. Gewählte Stimme als `ref/<figur>.wav` und ihren Text als `ref/<figur>.txt` ablegen. So klingt die Figur in jeder Folge gleich.
6. `python sprechen.py <folge> 4` spricht jeden Satz viermal. `python waehlen.py <folge>` nimmt den besten. In `waehlen.py` vorher `HZ` und `SOLL` für neue Figuren eintragen.
   Mit `TEIL=0/2` und `TEIL=1/2` gleichzeitig geht es doppelt so schnell. Feste Wahl: `python waehlen.py <folge> t5=2`.

**Damit es nicht nach KI klingt:**
- Beschreibung wie für einen Schauspieler: Alter, Laune, "spricht wie mit Freunden, seufzt, nuschelt etwas, kein Ansager, keine Monsterstimme".
- Tonhöhe **nie** nachträglich verstellen, Tempo höchstens 6 Prozent. Beides klang künstlich.
- Alle Sätze einer Figur in ähnlicher Tonlage wählen. Bruno sprang erst zwischen 94 und 206 Hz und klang wie mehrere Leute, jetzt 106 bis 156 Hz.
- 0,2 s Ausklang am Satzende, sonst wirkt das letzte Wort abgehackt. Sehr kurze Sätze ("Was?") öfter versuchen.

**Richtwerte aus "Schuhe aus.":** Bruno 14 Jahre rund 120 bis 155 Hz (Stimmbruch), Einbrecher rund 150 bis 210, Mama rufend rund 385, Erzähler rund 115.

**Wichtig, die Hauptfigur näselt.** Der Nutzer lehnte Brunos erste Stimme ab: Der Junge im Vorbild redet wie mit verstopfter Nase, hell und piepsig.
Gemessen mit `klangfarbe.py` an lauten Stimmstellen (der Erzähler aus denselben Videos dient als Gegenprobe, weil dieselbe Musik darunterliegt):

| | Tonhöhe (Mitte) | 1 bis 2 kHz gegen 300 bis 800 Hz | 2 bis 4 kHz gegen 300 bis 800 Hz | Tempo |
|---|---|---|---|---|
| Junge im Vorbild | 147 bis 281 Hz, springt stark | −7 bis 0 dB | −10 bis −5 dB | meist 2 bis 4 Wörter/s |
| Erzähler im Vorbild | 106 bis 160 Hz | −12 dB | −23 bis −18 dB | |
| Brunos alte Stimme | 141 Hz | −10 dB | −19 dB | oft 1 bis 2 Wörter/s, zu langsam |

**Am nächsten dran:** Von 93 gemessenen Bibliotheksstimmen liegt "Timmy - Anxious Nerd" (mrQhZWGbb2k9qWJb5qeA) auf Platz 1: Fingerabdruck 0,78, 143 Hz, Nase −2,5 dB und −3,9 dB,
in der eigenen Beschreibung steht "nasal tone". Platz 2 "Goofy - Nasal, Fast-Paced" (0,76, 218 Hz). Der Nutzer hat beide angehört und Timmy als die Stimme erkannt. **Timmy ist deshalb die Wunschstimme für Bruno.** Vom Kanal bestätigt ist das nicht.
Im Gratis-Konto lief Timmy über die Schnittstelle nicht (Fehler 402). Weg über die Webseite: Der Nutzer gibt alle Sätze der Figur auf einmal ein, mit Leerzeile dazwischen, und schickt
eine Datei. `python zerlegen.py datei.mp3 <folge> t` schneidet sie in Sätze (Versuch 9), dann `python waehlen.py <folge> t1=9 t2=9 ...`.

Satzmelodie: beginnt oft höher und fällt zum Ende 3 bis 5 Halbtöne ab. Ganz kurze Sprüche bleiben fast auf einem Ton.
- **Entwurf:** `entwurf-nase.py`. Am besten traf "permanently blocked, stuffy nose, sounds like it comes out of his nose". "Piercing twang" wurde unverständlich.
- **Nasen-Filter danach** steckt in `stimme.py` (`NASE`), je Figur einstellbar. Er hebt 1350 Hz um 5 dB und 2900 Hz um 8,5 dB an.
- **Kostenloser Ersatz für Timmy in "Schuhe aus.":** Beschreibung d in `entwurf-nase.py`, Versuch 1. Nach allen Schritten 171 Hz, Nase −4,4 und −14,5 dB, alle Sätze verständlich.
- **Jule, Herr Krause, das Etwas im Schrank:** Beschreibungen in `entwurf-leute.py`. Gemessen: Jule 182 Hz, Krause 238 Hz, Etwas 119 Hz.
  Den Probesatz immer **ruhig** schreiben. Mit lauter Ausrufezeichen in der Probe wurde aus dem Opa eine schrille Stimme (313 bis 374 Hz).
- **Storytime (`entwurf-storytime.py`):** Erzähler in Ich-Form 143 Hz (Versuch 2), beleidigter Einbrecher 98 Hz (Versuch 1). Immer drei Versuche machen und messen:
  Beim gleichen Text schwankte der Erzähler von 143 bis 227 Hz, und nur einer lag in der Lage eines Mannes.
- **Rechenkerne teilen:** `FAEDEN=2 python sprechen.py ...` zweimal gleichzeitig mit verschiedenen Satz-Kürzeln, danach `TEIL=0/4` bis `3/4` beim Auswählen.
- `verstehen.py` prüft jeden Satz im fertigen Ton mit Musik.
- Eine eigene Stimme entwerfen, nie die Originalstimme als Vorlage zum Klonen nehmen.

**Geisterbahn (auf Probe): jede Figur eine eigene Stimme, alles kostenlos.**

| Figur | So gemacht | Gemessen |
|---|---|---|
| Bruno | feste Stimme `ref/t.wav` mit Nasen-Filter, 5 Versuche je Satz | 122 bis 162 Hz |
| Erzähler | feste Stimme `ref/n.wav`, 5 Versuche je Satz, ohne Hall | 133 und 143 Hz |
| Graf | `geister.py` g, Versuch 2: eitler Laienschauspieler, tief, aber beleidigt | 111 Hz, im zweiten Satz 238 Hz |
| Hexe Gabi | `geister.py` h, Versuch 3: kratzig, hoch, Singsang | 327 Hz |
| Mumie | `geister.py` m, Versuch 2: müdes, wackliges Uuuh | 206 Hz |
| Schrei aller drei | zwei Männer und eine Frau übereinander (`schreie.py`) | |

- **Kleine Rollen nicht klonen, sondern alle Sätze in einem Rutsch entwerfen** (`geister.py`), dann mit `geisterwahl.py` an den Pausen zerschneiden. So spielt die Stimme richtig mit und bleibt trotzdem gleich.
  Alle Sätze einer Figur aus **demselben** Versuch nehmen, sonst klingt sie wie zwei Leute.
- Hinter dem letzten Wort hängt oft noch ein Geräusch. Zeiten ansehen und dort abschneiden.
- Fertiges Video prüfen: `hoertest.py film.mp4` versteht jeden Satz an seiner Stelle.
- Nur Stimmen mischen: `stimmton.py`. Figuren im Tunnel bekommen etwas Hall und stehen links oder rechts, der Erzähler ist trocken in der Mitte.

**Folge 10 "Mama" (auf Probe):** Bruno und Erzähler wie immer, Grollo nach der Grafen-Stimme und danach tiefer, Mama und Blobb frei entworfen (`monster.py`). Warum und wie: `extrem-comedy.md`, "Stimmen für Monster".

**ElevenLabs:** Stand heute: Das Gratis-Konto zeigt 10.000 freie Punkte an, das Sprechen wird aber mit "unusual activity" abgelehnt. In der Meldung steht, dass es nur mit einem Bezahl-Abo weitergeht. Ein kostenloses Konto hat 10.000 Punkte im Monat. Kein zweites Gratis-Konto anlegen: Es wurde sofort gesperrt ("unusual activity"), das nicht umgehen.
Eigene Stimmen entwerfen geht über die Schnittstelle nur mit Abo.


Inhalt: Was die Vorbilder machen · Gefundene Stimmen · Besetzung für Bruno · Einstellungen · Selbst suchen

Methode: Sätze jeder Figur aus den Videos geschnitten, in der ElevenLabs-Bibliothek nach ähnlichen Stimmen gesucht und
zusätzlich mit einem Stimm-Fingerabdruck verglichen (1,0 = gleich). Unter den Clips liegt Musik. Welche Stimme der Kanal
wirklich benutzt, ist damit **nicht bewiesen**. "Beste gefundene" heißt genau das.

## Was die Vorbilder machen
| Beobachtung | Wert |
|---|---|
| Nox ist in allen acht Folgen dieselbe Stimme | 0,84 bis 0,96 untereinander |
| Der Erzähler ist in allen acht Folgen dieselbe, andere Stimme | 0,82 bis 0,98 untereinander |
| Nox gegen Erzähler | nur 0,54 bis 0,75, also klar verschieden |
| Busfahrer (1) und Einbrecher (4) sind fast gleich | 0,90, wohl eine Stimme für beide Bösen |
| Der Doppelgänger (6) spricht mit der Stimme von Nox | 0,78 bis 0,93, passend zur Geschichte |
| Falsche Mütter (5) und echte Mama | 0,79 bis 0,84, ähnlich, aber unterscheidbar |
| Falscher Vater (5 und 6) | 0,83 untereinander, eigene Stimme |
| Mr. Nighty (8) | bei keiner anderen Figur über 0,76, eigene Stimme |

Regel daraus: **zwei feste Stimmen** (Hauptfigur, Erzähler) in jeder Folge. Männliche Böse dürfen sich eine tiefe Stimme
teilen. Wichtige Einzelmonster bekommen eine eigene. Eine Kopie spricht wie das Original, nur viel zu fröhlich.

Klang: Nox jung, nasal, flach. Erzähler männlich, tief, etwa 100 bis 140 Hz. Monster entweder tief und ruhig oder hoch
und süß. Fast keins brüllt.

## Gefundene Stimmen in der Bibliothek
"Gratis" heißt: laut ElevenLabs für kostenlose Konten freigegeben. Das gilt für die Webseite, der Weg über die
Schnittstelle ist nicht getestet.

| Rolle | Stimme | voice_id | Fingerabdruck | Gratis |
|---|---|---|---|---|
| Nox | **Timmy - Anxious Nerd** | mrQhZWGbb2k9qWJb5qeA | 0,79 (in 7 von 8 Folgen Platz 1 der Suche) | ja |
| Nox, 2. Wahl | Goofy - Nasal, Fast-Paced | BRruTxiLM2nszrcCIpz1 | 0,76 | ja |
| Erzähler | **Hale - Smooth, Confident** | dXtC3XhB9GtPusIpNtQx | 0,82 | ja |
| Erzähler, 2. Wahl | Dallin | alFofuDn3cOwyoz1i44T | 0,77 (in 4 von 8 Folgen Platz 1 der Suche) | ja |
| Busfahrer, Einbrecher | Anton - Quality Narration | Oczd9vtoEpTsh7AuR0Kt | 0,72 und 0,74 | ja |
| Mr. Nighty | Ethereal Husk (rauchige Frauenstimme) | jpUA5miJyO2ygonZPVsO | 0,80, aber nur 3 s Material | ja |
| Mama | Kristen - Friendly and Casual BFF | Awx8TeMHHpDzbm42nIB6 | 0,78 | ja |
| Falsche Schwester | Aery - Warm & Friendly | xkdepimrEiIB4ANN0Rqc | 0,83 | nein |
| Falsche Schwester, gratis | Lola - Soft, Innocent | mHX7OoPk2G45VMAuinIt | 0,76 | ja |

## Besetzung für Bruno
Nur Stimmen aus der Bibliothek nehmen. Die echte Stimme aus den Videos nicht klonen, sie gehört jemand anderem.
Bruno soll nach Bruno klingen: Timmy ist ein guter Start, langsamer und müder eingestellt. Klingt es zu sehr nach Nox,
Goofy probieren. Timmy und Goofy sind nur für Englisch geprüft. Für Deutsch vorher einen kurzen Satz testen, sonst droht
ein Akzent. Hale, Dallin und Anton sind auch für Deutsch geprüft.

## Einstellungen zum Start
Erfahrungswerte, noch nicht an diesen Stimmen getestet. Immer erst einen Satz erzeugen und anhören lassen.
- Hauptfigur: Stabilität hoch (60 bis 75 %), Stil 0, Tempo 0,95. Timmy ist von Natur aus nervös und stottert, hohe
  Stabilität macht ihn flach. Punkte statt Ausrufezeichen schreiben.
- Ausraster: eigener Clip mit niedriger Stabilität (30 %) und Ausrufezeichen.
- Erzähler: Stabilität um 50 %, Tempo 1,0 bis 1,05.
- Jede Zeile einzeln erzeugen, damit die Pausen im Schnitt genau gesetzt werden können.
- Kosten: normal etwa 1 Guthabenpunkt pro Buchstabe. Vor dem Erzeugen Buchstaben zählen, Kontostand prüfen, fragen.

## Selbst suchen
Clip einer Figur (10 bis 30 s) an `POST https://api.elevenlabs.io/v1/similar-voices` schicken (`audio_file`, `top_k`). Beim
Test hat die Suche kein Guthaben verbraucht. Standardstimmen wie Will oder Brian tauchen dort nicht auf, sie lagen aber
bei allen Rollen der Tabelle niedriger. Am nächsten dran war Jessica bei der Mama (0,74 gegen 0,78).

## Deutsch mit kostenlosem Konto (ausprobiert)
Über das Skript gehen beim kostenlosen Konto nur die Standardstimmen. Timmy und andere Bibliotheksstimmen melden Fehler 402.
Diese Besetzung lief in der Folge "Die Zahnfee". Eine Abschrift des fertigen Videos traf fast jedes Wort, nur ein gelispelter Satz kam falsch an:

| Rolle | Stimme | voice_id | Einstellung |
|---|---|---|---|
| Bruno | Will | bIHbv24MWmeRgasZH58o | Stabilität 0,72, Tempo 0,98, 2 Halbtöne höher |
| Erzähler | Brian | nPczCjzI2devNBz1zQrb | Stabilität 0,5, Tempo 1,08 |
| feine, böse Dame | Lily | pFZP5JQG7iQjIQuC4Bku | Stabilität 0,45, für Panik 0,35 |
| tiefes Monster | Callum | N2lVS1w4EtoT3dr4eOWO | 5 Halbtöne tiefer |

Es sind englische Stimmen, die Deutsch sprechen. Ein leichter Akzent ist möglich. Ob sie passen, entscheidet der Nutzer beim Anhören.

## Bessere Stimmen: Modell eleven_v4_turbo mit Regieanweisung (ausprobiert, bevorzugen)
Läuft im kostenlosen Konto mit Standardstimmen und versteht Anweisungen in eckigen Klammern auf Deutsch: `[genervt]`, `[schreit wütend]`,
`[flüstert]`, `[kleinlaut]`, `[jammert laut]`. Dadurch schwankt die Tonhöhe stark, statt gleich zu bleiben. Der Nutzer fand die Folge "Die Zahnfee"
(ältere Modelle, keine Anweisungen) zu eintönig. **Jede Zeile bekommt eine eigene Anweisung.**

**Diese Besetzung nehmen (Folge "Der Eismann", ruhig):**

| Rolle | Stimme | voice_id | Nachbearbeitung |
|---|---|---|---|
| Bruno | Liam | TX3LPaxmHKxFdv7VOQHJ | 4,5 Halbtöne höher, Tempo 1,19 |
| Höfliches Monster | George | JBFqnCBsd6RMkjVDRZzb | 1,2 tiefer, Tempo 1,05, ganz wenig Hall |
| Erzähler | Bill | pqHfZKP75CvOlQylNhV4 | Tempo 1,2 |
| Kind | Will | bIHbv24MWmeRgasZH58o | 7 höher |

Anweisungen fürs Monster: `[freundlich, leise]`, `[sanft]`, `[höflich]`, `[verlegen]`. Ein Skript für 45 Sekunden hat rund 840 Zeichen
mit Anweisungen und kostet etwa 420 Punkte.

**Abgelehnt, "viel zu krass":** Harry 5 Halbtöne tiefer plus zweite Schicht 12 tiefer, rau und mit Hall, dazu `[brüllt]`.

Sehr kurze Sätze ("Pfand.") werden undeutlich. Lieber "Du bist Pfand." Höchstens zwei Anfragen gleichzeitig.

## VoiceStudio (Tipp vom Nutzer, ausprobiert)
Offenes, kostenloses Programm zum Stimmenbauen: github.com/debpalash/VoiceStudio. Läuft auf dem eigenen Gerät ohne Konto, auch als Handy-App (Vorschau).
Ohne Oberfläche reicht das Modell dahinter (`k2-fsa/OmniVoice`, 3,3 GB). Mit 4 Prozessorkernen, ohne Grafikkarte, `num_step=16` gemessen:

| Art | Ton | Rechenzeit | Verständlich |
|---|---|---|---|
| Stimme aus Stichworten | 4,9 s | 14 bis 19 s | alle Wörter |
| Brunos eigene Stimme als Vorlage | 6,8 s | 72 s | alle Wörter, 138 Hz, Tonlage bleibt |

- Stichworte nur aus einer festen Liste: `male`/`female`, `child`, `teenager`, `young adult`, `middle-aged`, `elderly`, Tonhöhe `very low` bis `very high pitch`, `whisper`. Kein "genervt" oder "näselnd" möglich. Dafür bleibt Qwen3-TTS VoiceDesign besser.
- `male, teenager, high pitch` klang mit 109 Hz eher tief, `male, child, high pitch` mit 388 Hz sehr hoch. Mit Vorlage trifft man die Tonlage sicherer.
- Braucht `transformers>=5.25`, also eine eigene Umgebung neben Qwen. Download mit `HF_HUB_DISABLE_XET=1`, falls er hängt.
- **Rechte:** Das Programm ist frei (AGPL-3.0), die Standard-Stimmdaten laut Anleitung aber **nicht für Geldverdienen** (CC-BY-NC). Sobald mit den Videos Geld verdient wird: Qwen3-TTS (Apache-2.0) nehmen.
- Nur eigene oder selbst erfundene Stimmen als Vorlage, nie die aus fremden Videos.

Stand: auf Probe, der Nutzer hat noch nicht gewählt.
