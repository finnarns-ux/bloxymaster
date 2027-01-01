# Storytime-Comedy: eine kleine Geschichte, die gerade passiert

Der Nutzer hat diese Form mit einer langen Liste bestellt. Hier steht, wie man jeden Punkt umsetzt.
Gebautes Beispiel: `kit3d/beispiel-stern/` ("Ein Stern.", Version 5 mit 19 Szenen, alles passiert gerade jetzt, kräftige Farben, Schleich-Anfang, Nacht und Tag, Flur und Küche). Was Version 2 bis 5 anders machen, steht im `lernheft.md` unter "Auf Probe".

## Eigene Figuren, auch wenn die Bestellung nach dem Vorbild klingt
Ein kleiner kahler Junge im blauen Hoodie und ein dünner langhaariger Einbrecher im grünen Mantel sind fast genau Figuren aus den
Vorbildern. Also die **Rolle** übernehmen (klein und frech, groß und beleidigt), das Aussehen selbst entwerfen: Bruno trägt hier
blauen Hoodie, dunkle Hose und Turnschuhe, behält aber Haare und Klebeband-Brille. Der Einbrecher hat pflaumenblauen Mantel, Senfschal und Schnurrbart.
Dem Nutzer in einem Satz sagen, was man geändert hat.

## Der Erzähler
- **Gegenwart und Er-Form, sofort rein:** "Zwei Uhr nachts. Bruno macht sich ein Käsebrot. Sonst ist alles ruhig." Kein "Neulich", kein "Hallo", kein "Heute erzähle ich euch". Warum und wie: `anfang.md`. (Ich-Form in der Vergangenheit war Version 1 bis 4, der Nutzer wollte sie nicht. Nur noch, wenn sie ausdrücklich bestellt wird.)
- **Der Witz ist der Widerspruch zum Bild.** Die Sätze klingen harmlos, das Bild zeigt gleichzeitig die Gefahr.
- Er erzählt **untertrieben**, das Bild zeigt das Drama: "Das tut ihm weh." und dazu eine einzelne Träne.
- Höchstens 3 bis 4 Einsätze des Erzählers in 45 Sekunden, der größte ganz am Anfang. Den Rest spielen die Figuren selbst, sonst ist es ein Hörbuch.
- Er erklärt nie, was man sieht. Er sagt, was er **darüber denkt**.
- Eigene Stimme, etwas tiefer und ruhiger als die Figur (143 zu rund 200 Hz). Der Erzähler ist eine eigene Person, nicht Bruno.

## Bau in 45 Sekunden
| Teil | Zeit | Beispiel |
|---|---|---|
| Harmloser Satz, Gefahr im Bild | 0 bis 5 s | "Sonst ist alles ruhig.", dazu schleicht einer ins Haus |
| Held meckert müde über eine Spur, verrät aber nichts (siehe `anfang.md`) | bis 9 s | "Boah. Wer riecht hier so nach Döner?" |
| Treffen | bis 16 s | "Keine Bewegung!" "Ich kaue nur." |
| Suche geht schief | bis 25 s | nur Plastik, dann ein Senfglas |
| Beleidigung trifft | bis 32 s | Wischmopp, Träne |
| Großer Abgang | bis 36 s | Quietscheball, Salto aus der Tür |
| Danach | bis 41 s | am Morgen eine Bewertung mit einem Stern |
| Letzte Pointe | Ende | "Habt ihr zufällig meine Haare gesehen?" "Nö. Wieso?" Der Dackel trägt sie |

**Die Pointe vorher verstecken:** Im ersten Bild starrt der Dackel auf die Haare. In der Mitte fällt das Wort "Wischmopp". Beim Salto fehlt
noch jede Erklärung. Erst das letzte Bild löst alles auf, und **keiner sagt es laut**.

## Kamera: sieben Einstellungen, jede mindestens einmal
| Einstellung | Wofür | Szene im Beispiel |
|---|---|---|
| Gegenstand ganz nah | Anfang, Beweis | Türknauf, Senfglas, Handy |
| Hinter einer Figur | etwas kommt auf sie zu | Dackel von hinten, Bruno an der Tür |
| Blick **aus** etwas heraus | Überraschung | aus dem Kühlschrank |
| Augen einer Figur | jemand beugt sich über einen | "Ihr seid ja ärmer als ich!" |
| Seite, ganzer Raum | laufen, fallen, Salto | Flur |
| Zwei hintereinander | Bedrohung hinter dem Gelangweilten | "Keine Bewegung!" |
| Gesicht nah | jede Antwort, jede Reaktion | "Ich kaue nur." |

Nach jeder Beleidigung ein Bild vom **Getroffenen**. Beim Schreck kurze Bilder, bei Spannung langsam fahren.

## Handlung wirklich zeigen
- Vor dem Bauen jeden Satz fragen: **Was tun die Hände?** Knauf drehen, Brot nehmen, Schublade aufreißen, Glas halten, Haare werfen.
- Jede Bewegung hat **Ausholen, Tun, Nachschwingen**. Haare und Schal kommen später an als der Kopf.
- Was fällt, fällt schneller werdend und hüpft oder zerbricht. Danach liegt es auch im nächsten Bild noch da oder das Bild zeigt eine andere Ecke.
- Kleidung, Hut, Schramme bleiben gleich. Fällt ein Becher auf Brunos Kopf, sitzt er in allen Bildern danach noch dort.

## Beleidigung mit Gefühl
Einer bleibt ruhig, der andere wird jedes Mal größer: laut → suchend → stolz → beleidigt → weint fast. Den Vergleich muss man **sehen** können
("nasser Wischmopp" zu langen nassen Haaren). Über Sachen spotten, die man ändern kann, nicht über Körper, Herkunft oder Armut.

## Geräusche: Liste zum Abhaken
- **Raum:** nachts Regen gedämpft hinter dem Fenster, tags fast nichts und kurz Vögel. In einer Stille vor dem Witz auch das ganz leise.
- **Schritte passend zum Boden:** `holz()` dumpf für Dielen, `fliese()` hart und kurz für die Küche.
- **Dinge:** Knauf, Kühlschrank auf, summen, zu, Schublade, Plastik, Glas, Stoff, Ball, Handy, Klingel, Kauen, Hecheln.
- **Aufprall aus zwei Lagen:** ein harter Knall plus ein tiefer Schlag.
- **Zusammenhang:** Ein Geräusch darf früher da sein als das Bild (Klingel, Splitter), nie später.
- Eine Szene ganz ohne Musik direkt vor jeder großen Pointe.

## Tag und Nacht mit denselben Räumen
`h.setz(T, { tag: 1 })` und `ku.setz(T, { tag: 1 })` tauschen Himmel, Fenster und Regen. Dazu bei der Kamera `licht: '#fff4da', mond: 2.2`.
Der Wechsel erzählt allein, dass Zeit vergangen ist. Kein Schriftzug nötig, wenn der Erzähler "Am nächsten Morgen" sagt.

## Fehler, die beim Bau vorkamen
- **Nahaufnahme zu zweit:** Der Große stand hinter Bruno und sein Kopf war abgeschnitten, man sah nur Schal und Hände. Er muss sich vorbeugen (`tief`, `lean`) oder die Kamera weiter weg.
- **Gegenstand vor dem Gesicht:** Das Glas verdeckte beim Jubeln die Augen. Seitlich neben den Kopf halten, Pupillen dorthin.
- **Blick aus dem Kühlschrank:** ein heller Schleier lag über allem, und dahinter war ein schwarzes Loch. Leuchtfläche aus (`glimm: 0`), Schatten aus
  (`ohneSchatten: 1`), und **jeder Raum braucht eine vierte Wand**, sobald die Kamera umdreht.
- **Rückenansicht beim Schimpfen:** Wer etwas über die Schulter wirft, dreht dabei den ganzen Körper zur Kamera.
- **Salto zu schnell durchs Bild:** Erst fast auf der Stelle drehen, in Zeitlupe schweben, dann erst hinausfliegen. Die Kamera zeigt danach die Tür, sonst knallt sie außerhalb des Bildes.
- **Perücke sah aus wie ein Helm mit Zöpfen:** Mittelscheitel mit vielen flachen Strähnen und offene Stirn. Weil sie abnehmbar ist, passt sie kleiner auch dem Dackel.
- **Tür ging durch den Einbrecher durch:** Sie schwingt nach außen. Wer davor wartet, steht mindestens 1,6 m weg und macht erst nach dem Öffnen einen Schritt vor.
- **Schulter im Vordergrund:** höchstens ein Zehntel des Bildes am Rand, sonst verdeckt sie das Gesicht des Sprechers.
- **Vier Antworten, viermal dasselbe Bild:** Jede Antwort von Bruno bekommt eine eigene Kamera (gerade, über die Schulter, von unten, ganz nah).
- **Kurze Sätze klangen tiefer als lange** ("Ich kaue nur." 110 bis 121 Hz, lange Sätze 166 bis 175 Hz). Acht statt vier Versuche machen und den höchsten nehmen (137 Hz).
- **Zu lang (46,8 s):** Pausen um je 0,05 bis 0,15 s gekürzt, vor den Pointen fast nichts. Ergebnis 45,0 s.

- **Gesicht beim Erstarren halb abgeschnitten:** Beim Schleichen lehnt er sich vor, der Kopf ist weiter vorn als die Füße. Kamera auf den Kopf richten, nicht auf die Standstelle.

## Messwerte der fertigen Folge
45,0 s · 19 Szenen (im Schnitt 2,4 s) · 28,2 s Sprache · −14,7 LUFS, Spitze −1,3 dB · alle 17 Sätze mit Musik und Geräuschen verständlich.
