// Alle Lerninhalte. zusatz:1 = steht nicht auf den Blättern, wurde ergänzt.

const STATIONEN = [
  { id: 'aufbau', name: 'Aufbau', kurz: 'Dein Text ist wie ein Video', spiel: 'schnitt' },
  { id: 'einleitung', name: 'Einleitung', kurz: 'Köder, Schnur, Haken', spiel: 'fehler' },
  { id: 'hauptteil', name: 'Hauptteil', kurz: 'Sortieren, verbinden, belegen', spiel: 'quellen' },
  { id: 'schluss', name: 'Schluss', kurz: 'Sicher landen', spiel: 'konnektoren' },
  { id: 'konjunktiv', name: 'Konjunktiv I', kurz: 'Fremde Aussagen wiedergeben', spiel: 'konjunktiv' },
  { id: 'diagramm', name: 'Diagramme', kurz: 'Zahlen zum Reden bringen', spiel: 'zahlen' },
];

// Fragen, bei denen das Video kurz anhält: [nach Zeile, Frage, Antworten (erste ist richtig), Erklärung]
const STOPPS = {
  aufbau: [
    [8, 'Du hast drei Schwerpunkte. Wie viele Absätze bekommt der Hauptteil?', ['Drei, einen pro Schwerpunkt', 'Einen langen', 'So viele, wie es Materialien gibt'], 'Pro Schwerpunkt ein Absatz.'],
    [13, 'Wann darf deine Meinung in den Text?', ['Nur wenn die Aufgabe danach fragt', 'Immer in der Einleitung', 'In jedem Absatz einmal'], 'Du informierst. Meinung höchstens kurz am Schluss.']],
  einleitung: [
    [6, 'Was ist ein guter Köder?', ['Eine Frage an die Leser', '„In diesem Text geht es um …“', 'Die Quellenliste'], 'Eine Frage oder eine überraschende Zahl macht neugierig.'],
    [12, 'Du schreibst eine Broschüre für Eltern. Wie sprichst du sie an?', ['Mit „Sie“', 'Mit „ihr“', 'Mit „du“'], 'Die Anrede hängt vom Adressaten ab, und du bleibst dabei.']],
  hauptteil: [
    [5, 'Wie sortierst du den Hauptteil?', ['Nach den Schwerpunkten', 'Nach M1, M2, M3', 'Nach der Länge der Texte'], 'Ein Material nach dem anderen ergibt nur eine Liste.'],
    [10, 'M4 ist Werbung. Was machst du damit?', ['Vorsichtig einordnen oder weglassen', 'Alles als Tatsache übernehmen', 'Komplett abschreiben'], 'Bei Werbung willst du deinen Lesern sagen, dass Vorsicht nötig ist.']],
  schluss: [
    [8, 'Was gehört in den Schluss?', ['Zusammenfassung und Ausblick oder Tipp', 'Eine neue Statistik', 'Noch ein Schwerpunkt'], 'Zusammenfassen, dann Ausblick oder Tipp.'],
    [10, 'Dir fällt am Ende noch eine neue Information ein. Wohin damit?', ['In den Hauptteil', 'In den Schluss', 'In die Überschrift'], 'Im Schluss kommt nichts Neues mehr.']],
  konjunktiv: [
    [6, 'Er kann das. → Sie sagt, er …', ['könne das', 'kann das', 'gekonnt das'], 'können ohne n = könne.'],
    [9, 'Warum schreibst du „sie hätten“ statt „sie haben“?', ['Weil „sie haben“ genauso klingt wie die normale Form', 'Weil es schöner aussieht', 'Weil es Vergangenheit ist'], 'Klingt Konjunktiv I wie die normale Form, nimmst du Konjunktiv II.']],
  diagramm: [
    [5, 'Welcher Satz vergleicht richtig?', ['Während es früher 40 Prozent waren, sind es heute 60 Prozent.', '40 Prozent, 60 Prozent.', 'Es sind viele Prozent.'], 'Mit „während“ verbindest du zwei Werte in einem Satz.'],
    [8, 'Ein Anteil steigt von 30 % auf 45 %. Das sind …', ['15 Prozentpunkte mehr', '15 Prozent mehr', '45 Prozentpunkte mehr'], 'Der Abstand zwischen zwei Prozentwerten heißt Prozentpunkte.']],
};

// ---------- Wissen ----------
const SCHRITTE = [
  ['Aufgabe genau lesen', 'Markiere Adressaten (Wer liest?), Textsorte (Artikel, Broschürenbeitrag …) und die vorgegebenen Schwerpunkte. Notiere, wie viele Materialien du mindestens verwenden musst.'],
  ['Materialien sichten', 'Lies jedes Material einmal orientierend. Worum geht es? Welche Art Material ist es (Sachtext, Grafik, Interview)? Von wem stammt es und wann ist es erschienen?'],
  ['Informationen den Schwerpunkten zuordnen', 'Markiere in jedem Material passende Stellen und schreibe die Nummer des Schwerpunkts an den Rand (S1, S2, S3).'],
  ['Quellen prüfen', 'Wer ist der Autor oder die Herausgeberin? Ist die Information aktuell, belegt und ausgewogen? Zu alte oder einseitige Angaben lieber weglassen oder einordnen.'],
  ['Schreibplan erstellen', 'Lege die Reihenfolge der Abschnitte fest und notiere zu jedem Abschnitt Stichworte und die Materialnummern. Überlege, wie du von einem Abschnitt zum nächsten überleitest.'],
  ['Schreiben', 'Überschrift, Einleitung, Hauptteil in Abschnitten (ein Schwerpunkt pro Abschnitt), Schluss. Gib Informationen in eigenen Worten wieder und verweise auf die Materialien.'],
  ['Überarbeiten', 'Prüfe deinen Text mit der Checkliste: erst inhaltlich, dann sprachlich (Rechtschreibung, Zeichensetzung, Zitate).'],
];

const HILFEN = [
  { t: 'Überschrift', teil: 'ueb', s: ['[Thema] – was ihr darüber wissen solltet', '[Thema]: Zahlen, Fakten, Hintergründe', 'Wie lesen wir morgen?', 'Was steckt hinter [Thema]?'] },
  { t: 'Einleitung', teil: 'ein', d: 'Thema nennen, Leser ansprechen, Interesse wecken', s: ['[Thema] betrifft mehr Menschen, als viele denken.', 'Habt ihr euch schon einmal gefragt, …? Genau darum geht es in diesem Text.', 'Laut einer aktuellen Studie … (M…). Diese Zahl zeigt, wie wichtig das Thema ist.', 'Über [Thema] wird derzeit viel diskutiert. Doch was steckt eigentlich dahinter?', 'Im folgenden Text erfahrt ihr, was …, warum … und worauf ihr achten solltet.'] },
  { t: 'Informationen wiedergeben', teil: 'haupt', s: ['Aus der Studie … geht hervor, dass … (vgl. M…).', 'Wie die Infografik in M… zeigt, …', 'Laut … (vgl. M…) …', 'Nach Angaben von … (vgl. M…) …', 'Die Expertin … weist darauf hin, dass … (M…).', 'Im Interview erklärt …, dass … (vgl. M…).', 'Untersuchungen haben ergeben, dass …'] },
  { t: 'Diagramme auswerten', teil: 'haupt', s: ['Die Grafik stellt dar, wie viele Jugendliche … (M…).', 'Während im Jahr … noch … Prozent …, waren es im Jahr … bereits … Prozent.', 'Der Anteil der … ist deutlich gestiegen.', 'Der Anteil der … ist leicht gesunken.', 'Der Anteil der … ist nahezu gleich geblieben.', 'Fast die Hälfte …', 'Etwa ein Drittel …', 'Nur jeder Zehnte …', 'Besonders auffällig ist, dass …'] },
  { t: 'Unterschiede und Gemeinsamkeiten', teil: 'haupt', s: ['Im Gegensatz zu … bietet …', 'Während …, ist es bei … dagegen so, dass …', 'Sowohl … als auch …', 'Ein Vorteil besteht darin, dass … Ein Nachteil ist jedoch …', 'Einerseits …, andererseits …'] },
  { t: 'Fachbegriffe erklären', teil: 'haupt', s: ['Unter … versteht man …', 'Mit dem Begriff „…“ bezeichnet man …', 'Damit ist gemeint, dass …', '…, also …', '…, das heißt …'] },
  { t: 'Überleitungen', teil: 'haupt', d: 'führen den Leser von Absatz zu Absatz', s: ['Doch nicht nur …, sondern auch … spielt eine wichtige Rolle.', 'Neben … stellt sich auch die Frage, …', 'Damit eng verbunden ist …', 'Ein weiterer wichtiger Aspekt ist …', 'Wer … nutzt, sollte außerdem wissen, dass …'] },
  { t: 'Quellen kritisch einordnen', teil: 'haupt', s: ['Die Angaben stammen von … und gelten daher als gut belegt.', 'Da es sich um einen Werbetext handelt, ist die Aussage mit Vorsicht zu betrachten.', 'Da es sich um einen Blogbeitrag handelt, ist die Aussage mit Vorsicht zu betrachten.', 'Die Studie ist bereits … Jahre alt, sodass die Zahlen heute anders aussehen könnten.'] },
  { t: 'Schluss', teil: 'schluss', d: 'zusammenfassen, Ausblick, Tipp', s: ['Insgesamt zeigt sich, dass [Thema] …', 'Zusammenfassend lässt sich festhalten, dass …', 'Wie sich [Thema] in Zukunft entwickelt, lässt sich nicht sicher sagen. Fest steht aber, dass …', 'Wer gut informiert ist, kann …', 'Probiert doch einmal aus, …', 'Ein Tipp zum Schluss: …'] },
];

const KONNEKTOREN = [
  ['Aufzählen', ['zunächst', 'außerdem', 'zudem', 'darüber hinaus', 'schließlich']],
  ['Begründen', ['weil', 'da', 'denn', 'deshalb', 'aus diesem Grund']],
  ['Folgen', ['sodass', 'folglich', 'dadurch', 'infolgedessen']],
  ['Gegensätze', ['aber', 'jedoch', 'während', 'im Gegensatz dazu', 'dagegen']],
  ['Einschränken', ['allerdings', 'zwar … aber', 'trotzdem', 'dennoch']],
  ['Beispiele geben', ['zum Beispiel', 'beispielsweise', 'etwa', 'so']],
  ['Zusammenfassen', ['insgesamt', 'zusammenfassend', 'alles in allem']],
];

const BEGRIFFE = [
  ['Adressat', 'die Person oder Gruppe, für die du schreibst (z. B. Mitschüler, Eltern)'],
  ['kontinuierlicher Sachtext', 'Fließtext in Sätzen und Absätzen'],
  ['diskontinuierlicher Sachtext', 'Text, der nicht durchgehend gelesen wird: Diagramm, Tabelle, Infografik, Schaubild'],
  ['Infografik, Diagramm', 'Darstellung von Zahlen und Zusammenhängen als Bild (Balken-, Kreis-, Liniendiagramm)'],
  ['Anteil, Prozent', 'Teil einer Gesamtmenge'],
  ['Prozentpunkte', 'Abstand zwischen zwei Prozentwerten'],
  ['Studie', 'wissenschaftliche Untersuchung'],
  ['Umfrage', 'Befragung einer Gruppe von Menschen'],
  ['repräsentativ', 'das Ergebnis gilt nicht nur für die Befragten, sondern für eine größere Gruppe'],
  ['Expertin, Experte', 'Person mit besonderem Fachwissen, z. B. aus Wissenschaft oder Beratung'],
  ['Quelle, Herausgeber', 'woher eine Information stammt; wer sie veröffentlicht hat'],
  ['Quellenkritik', 'prüfen, wer etwas veröffentlicht hat, wie aktuell, belegt und ausgewogen es ist'],
  ['Fakt', 'überprüfbare Tatsache'],
  ['Meinung', 'persönliche Einschätzung'],
  ['Paraphrase', 'Inhalt in eigenen Worten wiedergeben'],
  ['Zitat', 'wörtlich übernommene Textstelle in Anführungszeichen'],
  ['Leserführung', 'Hinweise im Text, die den Leser durch den Text leiten (Überleitungen, Absätze)'],
];

const FEHLER = [
  ['Im Material steht, dass 70 % das machen.', 'Laut der Umfrage in M… tun dies etwa 70 % der Befragten.'],
  ['Ich finde das total wichtig.', 'Ein wichtiger Aspekt ist, dass … (vgl. M…).'],
  ['Die Expertin sagt, dass das gut ist.', 'Die Expertin betont, diese Entwicklung habe auch Vorteile (vgl. M…).'],
  ['Ein Material nach dem anderen zusammenfassen', 'Informationen aus mehreren Materialien zu einem Schwerpunkt verbinden'],
  ['Das ist voll schlecht.', 'Kritiker weisen darauf hin, dass …'],
  ['Ganze Sätze aus dem Material abschreiben', 'Inhalt in eigenen Worten zusammenfassen und die Quelle angeben'],
  ['Text ohne Absätze', 'Pro Schwerpunkt ein Absatz mit Überleitung'],
];

const KONJ = [
  ['sein', 'er ist', 'er sei', 'sie seien'],
  ['haben', 'er hat', 'er habe', 'sie hätten'],
  ['werden', 'er wird', 'er werde', 'sie würden'],
  ['können', 'er kann', 'er könne', 'sie könnten'],
  ['müssen', 'er muss', 'er müsse', 'sie müssten'],
  ['wollen', 'er will', 'er wolle', 'sie wollten'],
  ['geben', 'es gibt', 'es gebe', 'sie gäben'],
  ['lesen', 'er liest', 'er lese', 'sie würden lesen'],
];

const ZITIEREN = [
  ['Wörtlich, ganzer Satz', 'Die Forscherin sagt: „Papier hilft beim Erinnern“ (M3, Z. 8).'],
  ['Wörtlich, nur ein Teil', 'Papier helfe „beim Erinnern“ (M3, Z. 8), so die Forscherin.'],
  ['Etwas ausgelassen', '„Papier hilft […] beim Erinnern“ (M3, Z. 8).'],
  ['In eigenen Worten', 'Gedrucktes bleibt laut der Forscherin besser im Gedächtnis (vgl. M3, Z. 8).'],
];

const CHECK = [
  ['Planung', ['Ich habe Adressaten, Textsorte und alle Schwerpunkte der Aufgabe markiert.', 'Ich habe alle Materialien gesichtet und den Schwerpunkten zugeordnet.', 'Ich habe einen Schreibplan mit Abschnitten und Materialnummern erstellt.']],
  ['Inhalt', ['Alle vorgegebenen Schwerpunkte sind ausführlich bearbeitet.', 'Ich habe mindestens so viele Materialien genutzt, wie die Aufgabe verlangt.', 'Die Informationen sind sachlich richtig übernommen (Zahlen, Namen, Jahre).', 'Ich habe nur Informationen ausgewählt, die zum Thema und zu den Lesern passen.', 'Ich habe Zahlen aus Grafiken in ganzen Sätzen erklärt, nicht nur abgeschrieben.', 'Ich habe Fachbegriffe erklärt, die die Leser vielleicht nicht kennen.', 'Ich habe die Glaubwürdigkeit fragwürdiger Quellen eingeordnet.']],
  ['Aufbau', ['Mein Text hat eine passende, interessante Überschrift.', 'Die Einleitung nennt das Thema und weckt Interesse.', 'Der Hauptteil ist in Absätze gegliedert: ein Schwerpunkt pro Absatz.', 'Überleitungen verbinden die Abschnitte (Leserführung).', 'Der Schluss fasst zusammen oder gibt einen Ausblick bzw. Tipp.']],
  ['Sprache und Stil', ['Ich schreibe sachlich und informierend, ohne persönliche Wertungen im Hauptteil.', 'Ich schreibe im Präsens.', 'Ich formuliere in eigenen Worten und schreibe nicht ganze Sätze aus den Materialien ab.', 'Fremde Aussagen gebe ich im Konjunktiv I wieder oder zitiere sie korrekt.', 'Ich verwende abwechslungsreiche Satzanfänge und Konnektoren.', 'Ich spreche die Leser angemessen an („ihr“ in der Schülerzeitung, „Sie“ in einer Elternbroschüre) und bleibe dabei.', 'Ich verwende Fachbegriffe und Bildungssprache statt Umgangssprache.']],
  ['Materialverweise und Zitate', ['Ich verweise auf die Materialien, z. B. „(vgl. M…)“ oder „(M…, Z. …)“.', 'Wörtliche Zitate stehen in Anführungszeichen, mit Zeilenangabe, und sind kurz.', 'Die Zeichensetzung beim Zitieren stimmt.']],
  ['Form und Rechtschreibung', ['Ich habe Rechtschreibung und Zeichensetzung geprüft (besonders Kommas vor „dass“, „weil“, „während“).', 'Meine Schrift ist lesbar, Streichungen sind sauber mit Lineal gemacht.', 'Der Schreibplan liegt bei.']],
];

// ---------- Spiele: [Frage, [richtige Antwort, falsche …], Erklärung] ----------
const TEILE = { ueb: 'Überschrift', ein: 'Einleitung', haupt: 'Hauptteil', schluss: 'Schluss' };
const SCHNITT = [
  ['Papier oder Bildschirm: Wie lesen wir morgen?', 'ueb'], ['Schlaf: Zahlen, Fakten, Hintergründe', 'ueb'], ['Was steckt hinter Fast Fashion?', 'ueb'],
  ['Habt ihr euch schon einmal gefragt, wie viel Zeit ihr am Handy verbringt?', 'ein'], ['Im folgenden Text erfahrt ihr, was E-Books können und worauf ihr achten solltet.', 'ein'], ['Über künstliche Intelligenz wird derzeit viel diskutiert. Doch was steckt eigentlich dahinter?', 'ein'], ['Plastikmüll betrifft mehr Menschen, als viele denken.', 'ein'],
  ['Wie die Infografik in M2 zeigt, liest fast die Hälfte der Befragten digital.', 'haupt'], ['Unter Mikroplastik versteht man winzige Kunststoffteilchen.', 'haupt'], ['Die Forscherin betont, Pausen seien besonders wichtig (vgl. M3).', 'haupt'], ['Im Gegensatz zum Buch bietet das Tablet eine Suchfunktion.', 'haupt'], ['Da es sich um einen Werbetext handelt, ist die Aussage mit Vorsicht zu betrachten.', 'haupt'], ['Ein weiterer wichtiger Aspekt ist der Stromverbrauch (vgl. M1).', 'haupt'],
  ['Zusammenfassend lässt sich festhalten, dass beide Formen Vorteile haben.', 'schluss'], ['Probiert doch einmal aus, eine Woche lang vor dem Schlafen zu lesen.', 'schluss'], ['Wie sich das entwickelt, lässt sich nicht sicher sagen. Fest steht aber, dass Bücher bleiben.', 'schluss'], ['Ein Tipp zum Schluss: Legt das Handy nachts in ein anderes Zimmer.', 'schluss'],
];

const FRAGEN = {
  fehler: [
    ['Welcher Satz passt in den Hauptteil?', ['Laut der Umfrage in M2 tun dies etwa 70 % der Befragten.', 'Im Material steht, dass 70 % das machen.', 'Voll viele machen das.'], 'Sag genau, welche Quelle du meinst und wer befragt wurde.'],
    ['Welcher Satz informiert sachlich?', ['Ein wichtiger Aspekt ist, dass Pausen helfen (vgl. M1).', 'Ich finde Pausen total wichtig.', 'Pausen sind einfach mega.'], '„Ich finde“ ist Meinung und gehört nicht in den Hauptteil.'],
    ['Welcher Satz gibt die Expertin richtig wieder?', ['Die Expertin betont, diese Entwicklung habe auch Vorteile (vgl. M3).', 'Die Expertin sagt, dass das gut ist.', 'Die Expertin hat recht, das ist gut.'], 'Konjunktiv I plus Quelle.'],
    ['„Das ist voll schlecht.“ Wie klingt es besser?', ['Kritiker weisen darauf hin, dass Risiken bestehen.', 'Das ist echt richtig mies.', 'Ich bin dagegen.'], 'Sag, wer etwas kritisiert, und bleib sachlich.'],
    ['Wie baust du den Hauptteil?', ['Informationen aus mehreren Materialien zu einem Schwerpunkt verbinden', 'M1, M2 und M3 nacheinander zusammenfassen', 'Alles in einen Absatz schreiben'], 'Die Schwerpunkte geben die Ordnung vor.'],
    ['Du findest einen perfekten Satz in M1. Was tust du?', ['Inhalt in eigenen Worten wiedergeben, mit (vgl. M1)', 'Abschreiben und nichts dazusagen', 'Ein Wort austauschen und fertig'], 'Das nennt man Paraphrase.'],
    ['Welche Einleitung macht neugierig?', ['Habt ihr euch schon einmal gefragt, warum wir träumen?', 'In diesem Text geht es um Träume.', 'Ich schreibe jetzt über Träume.'], 'Eine Frage spricht die Leser direkt an.'],
    ['Welche Einleitung passt in eine Broschüre für Eltern?', ['Haben Sie sich schon einmal gefragt, wie Ihr Kind lernt?', 'Hey Leute, habt ihr Kinder?', 'Du fragst dich bestimmt, wie Kinder lernen.'], 'Bei Eltern passt „Sie“, und zwar im ganzen Text.'],
    ['Welche Zeitform nimmst du?', ['Präsens: Die Grafik zeigt …', 'Präteritum: Die Grafik zeigte …', 'Futur: Die Grafik wird zeigen …'], 'Informierende Texte stehen im Präsens. Nur frühere Werte dürfen in der Vergangenheit stehen.'],
    ['Was gehört NICHT in den Schluss?', ['Eine neue Zahl aus M4', 'Eine kurze Zusammenfassung', 'Ein Tipp an die Leser'], 'Neue Informationen gehören in den Hauptteil.'],
    ['Welche Überleitung passt zwischen zwei Absätze?', ['Damit eng verbunden ist die Frage, wie teuer E-Books sind.', 'So, nächstes Thema.', 'Jetzt kommt M3.'], 'Überleitungen führen den Leser weiter.'],
    ['Welcher Satz ist zu umgangssprachlich?', ['Die meisten Leute hängen halt nur am Handy.', 'Die Mehrheit der Befragten nutzt täglich ein Smartphone.', 'Das Smartphone ist weit verbreitet.'], '„hängen halt“ ist Umgangssprache.'],
  ],
  konjunktiv: [
    ['Das Problem ist lösbar. → Sie betont, das Problem … lösbar.', ['sei', 'ist', 'wäre gewesen'], 'sein hat eine Sonderform: sei.'],
    ['Er hat Beweise. → Sie sagt, er … Beweise.', ['habe', 'hat', 'haben'], 'haben ohne n = habe.'],
    ['Lesen kann helfen. → Der Forscher erklärt, Lesen … helfen.', ['könne', 'kann', 'konnte'], 'können ohne n = könne.'],
    ['Es wird teurer. → Der Verlag meint, es … teurer.', ['werde', 'wird', 'worden'], 'werden ohne n = werde.'],
    ['Man muss Pausen machen. → Die Ärztin rät, man … Pausen machen.', ['müsse', 'muss', 'musste'], 'müssen ohne n = müsse.'],
    ['Die Bildschirme sind zu hell. → Sie sagt, die Bildschirme … zu hell.', ['seien', 'sind', 'sei'], 'Mehrzahl von sei: seien.'],
    ['Die Schüler haben Mühe. → Er sagt, die Schüler … Mühe.', ['hätten', 'haben', 'habe'], '„sie haben“ klingt normal, deshalb Konjunktiv II: hätten.'],
    ['Es gibt Vorteile. → Die Expertin weist darauf hin, es … Vorteile.', ['gebe', 'gibt', 'gab'], 'geben ohne n = gebe.'],
    ['Er liest viel. → Mika erzählt, er … viel.', ['lese', 'liest', 'las'], 'lesen ohne n = lese.'],
    ['Was zeigt der Konjunktiv I?', ['Das sind nicht meine Worte.', 'Das ist auf jeden Fall wahr.', 'Das ist lange her.'], 'Du gibst nur wieder, was jemand anderes gesagt hat.'],
    ['Du willst nichts umformen. Was geht auch?', ['Wörtlich zitieren, mit Anführungszeichen und Zeile', 'Den Satz ohne Hinweis abschreiben', 'Den Namen weglassen'], 'Zum Beispiel: „…“ (M3, Z. 12).'],
    ['Welcher Satz ist richtig?', ['Der Arzt erklärt, Schlaf sei wichtig.', 'Der Arzt erklärt, Schlaf ist sei wichtig.', 'Der Arzt erklärt Schlaf, sei wichtig.'], 'Komma nach dem Einleitungssatz, dann Konjunktiv I.'],
  ],
  quellen: [
    ['Eine Umfrage eines Forschungsinstituts, 1000 Befragte, letztes Jahr.', ['Gut nutzbar', 'Mit Vorsicht nutzen'], 'Aktuell, viele Befragte, Herausgeber bekannt.'],
    ['„Unser Super-Tablet macht dich zum Einserschüler!“', ['Mit Vorsicht nutzen', 'Gut nutzbar'], 'Werbung will verkaufen.'],
    ['Ein Blogbeitrag ohne Namen und ohne Quellen.', ['Mit Vorsicht nutzen', 'Gut nutzbar'], 'Niemand weiß, wer das behauptet und woher es kommt.'],
    ['Ein Interview mit einer Professorin, die das Thema erforscht.', ['Gut nutzbar', 'Mit Vorsicht nutzen'], 'Expertin mit Fachwissen. Gib ihre Aussagen im Konjunktiv wieder.'],
    ['Eine Handy-Statistik aus dem Jahr 2008.', ['Mit Vorsicht nutzen', 'Gut nutzbar'], 'Zu alt: Die Zahlen könnten heute ganz anders aussehen.'],
    ['Zahlen vom Statistischen Bundesamt.', ['Gut nutzbar', 'Mit Vorsicht nutzen'], 'Eine Behörde, die Daten sammelt und offenlegt.'],
    ['Eine Umfrage unter 9 Freunden auf dem Schulhof.', ['Mit Vorsicht nutzen', 'Gut nutzbar'], 'Nicht repräsentativ.'],
    ['Ein Lexikonartikel, der einen Fachbegriff erklärt.', ['Gut nutzbar', 'Mit Vorsicht nutzen'], 'Gut für Definitionen.'],
    ['Ein Leserbrief: „Früher war alles besser!“', ['Mit Vorsicht nutzen', 'Gut nutzbar'], 'Das ist eine Meinung, kein Fakt.'],
    ['Ein Zeitungsartikel, der Studien mit Namen und Jahr nennt.', ['Gut nutzbar', 'Mit Vorsicht nutzen'], 'Die Angaben sind belegt und überprüfbar.'],
  ],
  zahlen: [
    ['Wie sagst du 50 % anschaulich?', ['die Hälfte', 'jeder Fünfte', 'ein Drittel'], '50 von 100 ist die Hälfte.'],
    ['Wie sagst du 10 % anschaulich?', ['jeder Zehnte', 'jeder Fünfte', 'fast alle'], '10 von 100 ist jeder Zehnte.'],
    ['Wie sagst du 33 % anschaulich?', ['etwa ein Drittel', 'etwa die Hälfte', 'jeder Zehnte'], '100 geteilt durch 3 ist rund 33.'],
    ['Wie sagst du 25 % anschaulich?', ['ein Viertel', 'ein Drittel', 'jeder Zweite'], '25 von 100 ist ein Viertel.'],
    ['Wie sagst du 48 % anschaulich?', ['fast die Hälfte', 'mehr als die Hälfte', 'ein Viertel'], '48 liegt knapp unter 50.'],
    ['Von 20 % auf 35 %. Das ist ein Anstieg um …', ['15 Prozentpunkte', '15 Prozent', '35 Prozentpunkte'], '35 minus 20 = 15 Prozentpunkte.'],
    ['Von 62 % auf 60 %. Der Anteil ist …', ['nahezu gleich geblieben', 'deutlich gestiegen', 'stark gesunken'], '2 Prozentpunkte sind wenig.'],
    ['Von 15 % auf 60 %. Der Anteil ist …', ['deutlich gestiegen', 'leicht gesunken', 'nahezu gleich geblieben'], 'Er hat sich sogar vervierfacht.'],
    ['Womit beginnst du, wenn du ein Diagramm beschreibst?', ['Sagen, was die Grafik darstellt', 'Mit der kleinsten Zahl', 'Mit deiner Meinung'], '„Die Grafik stellt dar, wie viele …“'],
    ['Welcher Satz ist am besten?', ['Während 2015 noch 23 Prozent digital lasen, waren es 2025 bereits 41 Prozent.', '2015: 23, 2025: 41.', 'Es wurde mehr.'], 'Ganzer Satz, Vergleich, genaue Werte.'],
  ],
  komma: [
    ['Wo steht das Komma?', ['Die Studie zeigt, dass viele digital lesen.', 'Die Studie zeigt dass, viele digital lesen.', 'Die Studie, zeigt dass viele digital lesen.'], 'Das Komma steht vor „dass“.'],
    ['Wo steht das Komma?', ['Viele lesen digital, weil es praktisch ist.', 'Viele lesen, digital weil es praktisch ist.', 'Viele lesen digital weil, es praktisch ist.'], 'Das Komma steht vor „weil“.'],
    ['Wo steht das Komma?', ['Während Papier Ruhe bietet, lenkt das Handy ab.', 'Während, Papier Ruhe bietet lenkt das Handy ab.', 'Während Papier Ruhe bietet lenkt das Handy ab.'], 'Steht der Nebensatz vorn, trennt ein Komma ihn vom Hauptsatz.'],
    ['Die Expertin betont, … Pausen helfen.', ['dass', 'das'], '„dieses“ oder „welches“ passt nicht, also dass.'],
    ['Ein Gerät, … leicht ist, passt in jede Tasche.', ['das', 'dass'], 'Du kannst „welches“ einsetzen, also das.'],
    ['Fest steht, … Lesen wichtig bleibt.', ['dass', 'das'], '„welches“ passt nicht, also dass.'],
    ['Das Buch, … ich gerade lese, ist spannend.', ['das', 'dass'], '„welches ich gerade lese“ passt, also das.'],
    ['Welches Zitat ist richtig gesetzt?', ['Sie sagt: „Papier hilft beim Erinnern“ (M3, Z. 8).', 'Sie sagt „Papier hilft beim Erinnern (M3, Z. 8)“', 'Sie sagt, „Papier hilft beim Erinnern“.'], 'Doppelpunkt, Anführungszeichen, Quelle, Punkt.'],
    ['Wo steht das Komma?', ['Wer viel liest, lernt neue Wörter.', 'Wer viel, liest lernt neue Wörter.', 'Wer viel liest lernt, neue Wörter.'], '„Wer viel liest“ ist ein Nebensatz.'],
  ],
};
// Konnektoren- und Begriffsfragen entstehen aus den Tabellen oben.
FRAGEN.konnektoren = KONNEKTOREN.flatMap(([f, w], i) => w.slice(0, 4).map((x, j) => [`Wozu benutzt du „${x}“?`, [f, KONNEKTOREN[(i + 2 + j) % 7][0], KONNEKTOREN[(i + 4 + (j % 2)) % 7][0]].filter((v, k, a) => a.indexOf(v) === k), `${f}: ${w.join(', ')}.`]));
FRAGEN.begriffe = BEGRIFFE.map(([b, d], i) => [`${d.replace(/ \(.*\)$/, '')}: Wie heißt das?`, [b, BEGRIFFE[(i + 4) % BEGRIFFE.length][0], BEGRIFFE[(i + 9) % BEGRIFFE.length][0]], `${b}: ${d}.`]);

const SPIELE = [
  ['schnitt', 'Schnittpult', 'In welchen Teil gehört der Satz?', '#ff8a5c'],
  ['fehler', 'Fehlerjagd', 'So nicht! Finde den besseren Satz.', '#ff9ac2'],
  ['konjunktiv', 'Konjunktor', 'Aus „ist“ wird „sei“.', '#7ff0d4'],
  ['quellen', 'Quellen-Detektiv', 'Glauben oder lieber vorsichtig sein?', '#b9a3ff'],
  ['konnektoren', 'Konnektoren-Blitz', 'Wozu dient das Verknüpfungswort?', '#ffd02e'],
  ['zahlen', 'Zahlen-Flüsterer', 'Prozent, Prozentpunkte und Vergleiche.', '#7fd0ff'],
  ['begriffe', 'Begriffe-Quiz', 'Kennst du alle Fachwörter?', '#ffb08a'],
  ['komma', 'Komma und dass', 'Kommas, das oder dass, Zitate.', '#c9ef8f'],
];

// ---------- Übungsaufgaben ----------
const AUFGABEN = [
  {
    id: 'lesen', titel: 'Wie lesen wir morgen?',
    situation: 'Eure Schule plant einen Projekttag zum Thema Lesen. Für die Schülerzeitung schreibst du einen informierenden Artikel mit dem Thema „Wie lesen wir morgen?“.',
    adressat: 'Mitschülerinnen und Mitschüler (Anrede: ihr)', mind: 3,
    s: ['Erkläre, was digitales Lesen ist und wie verbreitet es ist.', 'Stelle Unterschiede zwischen dem Lesen auf Papier und am Bildschirm dar.', 'Gib Tipps, wie man gut liest und behält, was man gelesen hat.'],
    m: [
      { n: 'M1', art: 'Sachtext', titel: 'Was heißt digitales Lesen?', z: ['Digitales Lesen bedeutet, Texte auf einem elektronischen Gerät zu lesen,', 'zum Beispiel auf dem Smartphone, dem Tablet oder einem E-Reader.', 'Digitale Texte lassen sich durchsuchen, vergrößern und verlinken.', 'Viele Leserinnen und Leser überfliegen am Bildschirm allerdings eher,', 'statt Zeile für Zeile zu lesen. Auf dem Smartphone kommt hinzu,', 'dass Nachrichten und Benachrichtigungen ständig ablenken.'], q: 'Aus einem Jugendlexikon, 2024' },
      { n: 'M2', art: 'Umfrage', titel: 'Womit lesen Jugendliche längere Texte?', chart: { jahre: ['2015', '2025'], w: [['nur Papier', 62, 38], ['nur Bildschirm', 23, 41], ['beides', 15, 21]] }, q: '500 Befragte zwischen 12 und 18 Jahren' },
      { n: 'M3', art: 'Interview', titel: 'Fragen an die Leseforscherin Dr. Ayla Brandt', z: ['Frage: Lernt man auf Papier besser?', 'Brandt: Bei langen Sachtexten hilft Papier vielen beim Erinnern.', 'Man weiß oft noch, wo auf der Seite etwas stand.', 'Frage: Ist der Bildschirm also schlecht?', 'Brandt: Nein. Er ist praktisch, wenn man schnell etwas sucht.', 'Wichtig ist, langsam zu lesen und sich Notizen zu machen.'], q: 'Aus einer Schulzeitschrift, 2025' },
      { n: 'M4', art: 'Werbetext', titel: 'LeseBlitz X: Nie wieder langsam lesen!', z: ['Mit unserer App liest du zehnmal schneller als alle anderen!', 'Bücher aus Papier braucht heute kein Mensch mehr.', 'Hol dir LeseBlitz X und schreib nur noch Einsen!'], q: 'Anzeige des App-Anbieters, ohne Datum' }],
    plan: ['Köder: Frage. Thema: Lesen auf Papier und am Bildschirm.', 'Begriff digitales Lesen (M1), Zahlen 2015 und 2025 (M2).', 'Bildschirm: suchen, praktisch, aber Ablenkung (M1, M3). Papier: Erinnern (M3).', 'Langsam lesen, Notizen (M3), Benachrichtigungen aus (M1). Werbung M4 einordnen.', 'Zusammenfassen, Ausblick.'],
    muster: [
      ['ueb', 'Papier oder Bildschirm: Wie lesen wir morgen?'],
      ['ein', 'Habt ihr euch schon einmal gefragt, ob gedruckte Bücher bald aussterben? Über das Lesen am Bildschirm wird viel diskutiert. Im folgenden Text erfahrt ihr, was digitales Lesen ist, worin es sich vom Lesen auf Papier unterscheidet und wie ihr euch Gelesenes besser merken könnt.'],
      ['haupt', 'Unter digitalem Lesen versteht man das Lesen auf elektronischen Geräten wie Smartphone, Tablet oder E-Reader (vgl. M1). Wie verbreitet es ist, zeigt die Umfrage in M2: Während 2015 noch 23 Prozent der befragten Jugendlichen längere Texte nur am Bildschirm lasen, waren es 2025 bereits 41 Prozent. Der Anteil derjenigen, die nur auf Papier lesen, ist dagegen um 24 Prozentpunkte auf 38 Prozent gesunken.'],
      ['haupt', 'Damit eng verbunden ist die Frage, worin sich beide Formen unterscheiden. Digitale Texte lassen sich durchsuchen und vergrößern (vgl. M1). Allerdings lenken Nachrichten auf dem Smartphone häufig ab. Papier hat einen anderen Vorteil: Die Leseforscherin Dr. Ayla Brandt erklärt, es helfe vielen bei langen Sachtexten „beim Erinnern“ (M3, Z. 2). Der Bildschirm sei jedoch praktisch, wenn man schnell etwas suche (vgl. M3).'],
      ['haupt', 'Wer viel liest, sollte außerdem wissen, wie man Texte besser behält. Brandt empfiehlt, langsam zu lesen und sich Notizen zu machen (vgl. M3). Zudem ist es sinnvoll, Benachrichtigungen auszuschalten. Apps wie LeseBlitz X versprechen zwar, man lese damit zehnmal schneller (vgl. M4). Da es sich um einen Werbetext ohne Belege handelt, ist diese Aussage aber mit Vorsicht zu betrachten.'],
      ['schluss', 'Insgesamt zeigt sich, dass sowohl Papier als auch Bildschirm Stärken haben. Wie sich das Lesen in Zukunft entwickelt, lässt sich nicht sicher sagen. Fest steht aber, dass es sich lohnt, beides zu können. Probiert doch einmal aus, womit ihr euch einen Text besser merkt!']],
  },
  {
    id: 'schlaf', titel: 'Warum Schlaf so wichtig ist',
    situation: 'Zum Gesundheitstag erscheint an deiner Schule eine Infobroschüre für Eltern. Du schreibst dafür einen informierenden Beitrag über Schlaf bei Jugendlichen.',
    adressat: 'Eltern (Anrede: Sie)', mind: 3,
    s: ['Erkläre, warum der Körper Schlaf braucht.', 'Stelle dar, wie viel Jugendliche schlafen und wie viel empfohlen wird.', 'Nenne Tipps für besseren Schlaf.'],
    m: [
      { n: 'M1', art: 'Sachtext', titel: 'Was im Schlaf passiert', z: ['Im Schlaf erholt sich der Körper und das Gehirn ordnet Erlebtes.', 'Neues Wissen wird dabei gefestigt. Fachleute empfehlen', 'Jugendlichen zwischen 14 und 17 Jahren acht bis zehn Stunden.', 'In der Pubertät verschiebt sich außerdem die innere Uhr:', 'Viele werden abends später müde.'], q: 'Aus einem Gesundheitsmagazin, 2024' },
      { n: 'M2', art: 'Umfrage', titel: 'So lange schlafen Jugendliche an Schultagen', chart: { jahre: ['2025'], w: [['unter 7 Stunden', 35], ['7 bis unter 8 Stunden', 45], ['8 Stunden und mehr', 20]] }, q: '400 Befragte zwischen 14 und 17 Jahren' },
      { n: 'M3', art: 'Interview', titel: 'Fragen an den Schlafmediziner Dr. Jonas Weil', z: ['Frage: Was stört den Schlaf am meisten?', 'Weil: Das Handy im Bett ist ein großes Problem.', 'Man ist aufgeregt und schläft später ein.', 'Frage: Was raten Sie Familien?', 'Weil: Feste Zeiten helfen, auch am Wochenende.', 'Das Handy sollte nachts nicht im Schlafzimmer liegen.'], q: 'Aus einer Elternzeitschrift, 2025' },
      { n: 'M4', art: 'Blogbeitrag', titel: 'Ich brauche nur vier Stunden!', z: ['Schlaf ist Zeitverschwendung. Ich schlafe seit Jahren', 'nur vier Stunden und bin topfit. Das kann jeder lernen!'], q: 'Anonymer Blog, ohne Belege' }],
    plan: ['Köder: Zahl aus M2. Anrede Sie.', 'Erholung, Gehirn ordnet, Wissen festigen (M1).', 'Empfehlung 8 bis 10 Stunden (M1), nur 20 % schaffen das (M2), innere Uhr (M1).', 'Feste Zeiten, Handy raus (M3). Blog M4 einordnen.', 'Zusammenfassen, Tipp an die Eltern.'],
  },
];

// ---------- Links (über die Suche gefunden) ----------
const yt = i => 'https://www.youtube.com/watch?v=' + i;
const LINKS = [
  ['Aufbau und Überblick', [
    ['Aufbau eines Infotextes: materialgestütztes, informierendes Schreiben', yt('abUR1QmKni8')],
    ['Aufgabentyp 2: So geht informierendes Schreiben, mit Beispiel', yt('4RUqOzryBso')],
    ['Informierendes Schreiben (Aufgabentyp 2, ZP 10): So geht’s', yt('qN-ebZ5oy5g')]]],
  ['Einleitung', [
    ['Beispiele für eine adressatengerechte Einleitung', yt('b-vtYpMtvbM')]]],
  ['Hauptteil', [
    ['Informierender Text: Hauptteil schreiben', yt('rAtakjH-qgM')],
    ['So nutzt du die Materialien richtig', yt('4lAKgNcnQvE')]]],
  ['Schluss', [
    ['Informierender Text: Schlussteil schreiben', yt('UH-Fsu_09Us')],
    ['3 effektive Tipps für den Schluss (ZP 10)', yt('mL_t22_b_RI')]]],
  ['Konjunktiv und Zitieren', [
    ['Konjunktiv einfach erklärt (musstewissen Deutsch)', yt('N_faVcrB5zw')],
    ['Richtig zitieren in der Schule: direkt und indirekt', yt('FxDmFTKtBZI')]]],
  ['Diagramme', [
    ['Diagramme auswerten: Wir zeigen dir wie!', yt('hY_XiaT-3PI')],
    ['Sachtexte und Diagramme: erschließen und auswerten', yt('IGf0Ybjb02Q')]]],
];
const APPS = [
  ['ANTON', 'Kostenlose Übungen bis Klasse 13. Suche dort nach Deutsch, Klasse 9: Sachtexte, indirekte Rede, Zeichensetzung.', [['ANTON öffnen', 'https://anton.app/de/']]],
  ['Knowunity', 'Lernzettel von anderen Schülern. Gut zum Vergleichen, aber nicht jeder Zettel ist fehlerfrei.', [
    ['Einen informierenden Text schreiben', 'https://knowunity.de/knows/deutsch-einen-informierenden-text-schreiben-56c61334-3e06-42d5-8af1-50d0c7d76bd8'],
    ['Leitfaden für Aufgabentyp 2', 'https://knowunity.de/knows/deutsch-leitfaden-aufgabentyp-2-19b67230-76b2-4804-a116-8fdf0c355a31'],
    ['Formulierungshilfen und Übungen', 'https://knowunity.de/knows/deutsch-materialgestuetzes-schreiben-eines-informierenden-textes-d93f8207-99ed-4bd0-b255-94690ba127ea']]],
  ['Studyflix', 'Kurze Texte und Videos mit Beispielen.', [
    ['Informierender Text', 'https://studyflix.de/deutsch/informierender-text-3811'],
    ['Materialgestütztes Schreiben', 'https://studyflix.de/deutsch/materialgestutztes-schreiben-3837'],
    ['Direkte in indirekte Rede umformen', 'https://studyflix.de/deutsch/indirekte-rede-3619/wie-formt-man-direkte-rede-in-indirekte-rede-um']]],
  ['sofatutor', 'Videos mit Übungen. Vieles braucht ein Abo.', [['Schritt für Schritt Texte verfassen', 'https://www.sofatutor.com/deutsch/videos/schritt-fuer-schritt-texte-verfassen']]],
];

// ---------- Frag Klecks: häufige Fragen mit fertigen Antworten [Orte, Frage, Antwort] ----------
const FAQ = [
  ['hauptteil aufbau schreiben', 'Schreibt man im Hauptteil über beide Seiten?', 'Ja, wenn deine Aufgabe danach fragt, zum Beispiel nach Unterschieden oder nach Chancen und Risiken. Dann beschreibst du beide Seiten sachlich und etwa gleich ausführlich. Du sagst aber nicht, welche Seite besser ist, denn du informierst nur. Beispiel: „Das E-Book ist leicht und praktisch. Gedruckte Bücher helfen dagegen vielen beim Erinnern (vgl. M3).“'],
  ['hauptteil aufbau', 'Wie lang ist der Hauptteil?', 'Er ist der längste Teil. Pro Schwerpunkt aus der Aufgabe schreibst du einen eigenen Absatz. Bei drei Schwerpunkten sind das also drei Absätze. Einleitung und Schluss sind viel kürzer, oft reichen dort drei bis fünf Sätze.'],
  ['hauptteil schreiben', 'Muss ich alle Materialien benutzen?', 'Schau in die Aufgabe, dort steht oft eine Mindestzahl. Nimm nur, was zu deinen Schwerpunkten passt. Bei Werbung oder sehr alten Quellen bist du vorsichtig und schreibst das auch dazu.'],
  ['hauptteil konjunktiv schreiben', 'Wie gebe ich die Quelle an?', 'Zum Beispiel so: „Laut der Umfrage in M2 …“ oder am Satzende „(vgl. M2)“. Bei einem wörtlichen Zitat kommen Anführungszeichen und die Zeile dazu: (M3, Z. 5).'],
  ['einleitung aufbau', 'Womit fange ich die Einleitung an?', 'Mit etwas, das neugierig macht: einer Frage an die Leser oder einer überraschenden Zahl aus dem Material. Danach nennst du das Thema und sagst kurz, was im Text kommt.'],
  ['einleitung', 'Schreibe ich „ihr“ oder „Sie“?', 'Das hängt davon ab, wer den Text liest. In der Schülerzeitung passt „ihr“, bei Eltern oder Lehrkräften „Sie“. Wichtig ist, dass du im ganzen Text dabei bleibst.'],
  ['einleitung', 'Darf in die Einleitung schon eine Zahl?', 'Ja, eine überraschende Zahl ist ein guter Einstieg. Nenn auch hier die Quelle. Die genaue Erklärung kommt erst im Hauptteil.'],
  ['schluss aufbau', 'Darf ich meine Meinung schreiben?', 'Nur wenn die Aufgabe danach fragt. Dann kommt sie kurz und klar erkennbar in den Schluss. In der Einleitung und im Hauptteil bleibst du sachlich.'],
  ['schluss', 'Was mache ich, wenn mir am Ende noch etwas einfällt?', 'Neue Informationen gehören in den Hauptteil, nicht in den Schluss. Lass deshalb beim Schreiben unter jedem Absatz ein paar Zeilen frei. Dann kannst du dort noch etwas ergänzen.'],
  ['schluss', 'Brauche ich Ausblick und Tipp?', 'Eins davon reicht. Zuerst fasst du das Wichtigste zusammen. Danach schreibst du entweder einen Ausblick in die Zukunft oder einen Tipp für die Leser.'],
  ['konjunktiv', 'Wann brauche ich den Konjunktiv?', 'Immer wenn du wiedergibst, was jemand anderes sagt: „Die Forscherin betont, Pausen seien wichtig.“ Damit zeigst du, dass es nicht deine eigene Aussage ist.'],
  ['konjunktiv', 'Wann nehme ich Konjunktiv II?', 'Wenn der Konjunktiv I genauso klingt wie die normale Form. Aus „sie haben“ wird dann „sie hätten“, aus „sie können“ wird „sie könnten“.'],
  ['diagramm', 'Was sind Prozentpunkte?', 'So nennt man den Abstand zwischen zwei Prozentwerten. Von 40 Prozent auf 60 Prozent sind es 20 Prozentpunkte mehr.'],
  ['diagramm', 'Muss ich alle Zahlen nennen?', 'Nein. Nimm den höchsten Wert, den niedrigsten oder eine große Veränderung, je nachdem, was zu deinem Schwerpunkt passt. Sag auch, was die Zahl bedeutet.'],
  ['aufbau start wissen', 'Was ist eine Überleitung?', 'Ein Satz oder Satzanfang, der zwei Absätze verbindet. Beispiele: „Ein weiterer wichtiger Aspekt ist …“ oder „Damit eng verbunden ist …“.'],
  ['start wissen schreiben', 'Was ist der Unterschied zwischen Informieren und Argumentieren?', 'Beim Informieren erklärst du ein Thema sachlich. Beim Argumentieren willst du jemanden von deiner Meinung überzeugen. In dieser Arbeit informierst du nur.'],
  ['start wissen schreiben', 'Welche Zeitform nehme ich?', 'Das Präsens: „Die Grafik zeigt …“. Nur wenn du über früher schreibst, nimmst du die Vergangenheit: „2015 waren es noch 62 Prozent.“'],
  ['start spiele', 'Wie teile ich mir die Zeit ein?', 'Etwa ein Drittel fürs Lesen und Planen, dann schreiben, am Ende zehn bis fünfzehn Minuten zum Überarbeiten. Den genauen Plan für deine Minuten findest du unter „Wissen“.'],
];
