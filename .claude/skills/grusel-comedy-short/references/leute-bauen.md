# Leute bauen: der Nerd und die normalen Menschen

Fertige Besetzung in `kit3d/web/leute.js`, der Bausatz dazu in `kit3d/web/mensch.js` (`Mensch(szene, F)`).
Ansehen: in `kit3d/web/index.html` kurz `vorstellung.js` statt `film.js` eintragen, dann
`bash tafel.sh v 7x1 0,1,2,3,4,5,6 480` (0 Gruppe, 1 bis 6 nah, 7 bis 12 ganzer Körper, ab ,5 von schräg).

## Warum die ersten Figuren billig aussahen
Alle hatten denselben Eierkopf, einen Schlauch als Körper, glatten Stoff, eine Haarkappe und eine Kugelnase. In den Vorbildern ist
es umgekehrt: Man erkennt jeden **schon am schwarzen Umriss**. Deshalb zuerst die Form, dann Kleidung, dann Haare, dann Falten.

## Die Besetzung
| Figur | Umriss | Kleidung | Merkmal | Haltung |
|---|---|---|---|---|
| **Der Nerd** (14, Bruno) | klein, großer Kopf, spitzes Kinn | grüner Bademantel, Hasenschuhe, Kopfhörer | riesige runde Brille mit Klebeband, Wuschelhaare, Stifte in der Tasche | völlig entspannt, Tasse in der Hand |
| **Uwe**, Einbrecher | breit, kantiger Kiefer, kaum Hals | Trainingsjacke mit Streifen, Reißverschluss | rote Strickmütze mit Bommel, Bartstoppeln | tut gefährlich, wird schnell unsicher |
| **Mama** | Dreieck: schmale Taille, weites Nachthemd | Blümchen, Rüschen, Knopfleiste | Dutt, Schlafbrille auf der Stirn, gelbe Gummihandschuhe | Hände in den Hüften |
| **Horst**, Hausmeister | Kugel, runder breiter Kopf | Latzhose über Karohemd, Flecken | Schnauzer, Schlüsselbund, Bleistift am Ohr | müde, misstrauisch |
| **Jule**, Pizzabotin | dünn und lang | rotes Polohemd, Namensschild | Kappe, Pony über einem Auge, Ohrringe | null Bock, Mund schief |
| **Herr Krause**, Nachbar | riesig, sehr langes Gesicht | Weste, Fliege, Uhrkette | Goldbrille, große Ohren, drei Haare | Hände vor dem Bauch, beugt sich vor |

Die Vorbilder haben auch Einbrecher, Oma, Busfahrer und Mutter. **Deren Aussehen nicht nachbauen**, nur die Regeln übernehmen.

## Regeln
1. **Umriss-Test:** Stell alle nebeneinander. Haben zwei dieselbe Kopfform, Breite oder Größe, ändere eine davon.
2. **Kopfform** über `rx`, `ry` (halbe Breite, halbe Höhe) und `eck: [oben, unten]`: 2 ist rund, 2,6 kräftig, 3,6 ein Kastenkiefer. `kinn` positiv = spitz,
   negativ = breit. `form: q => ...` macht Dellen und Backen (q von −1 Kinn bis 1 Scheitel).
3. **Körper** über `prof` (Breite in jeder Höhe): Bauch, Taille, Rock. Dazu `breite`, `tief`, `schulter`, `armR`, `hand`, `huefte` (Beinlänge). Bei Kleidern `rock: 1`,
   sonst stechen die Knie durch den Stoff.
4. **Kleidung wird gezeichnet:** `kleid: c => { ... }` malt auf die Vorderseite, Maße in Metern, x = 0 ist die Mitte. Helfer: `flaeche`, `strich`, `knopf`, `falte`.
   Jede Person braucht **Kragen, Verschluss, Tasche oder Schild, Naht und zwei bis vier Falten**. Ärmel und Hosen bekommen Falten von selbst.
5. **Etwas steht ab:** Kragen, Fliege, Rüschen, Schlüssel oder Träger als echte Form (`anbau`). Nur aufgemalt wirkt es platt.
6. **Haare aus dicken Strähnen** (`locke`), nie nur eine Kappe. Große Strähnen, die in eine Richtung liegen. Stehen sie senkrecht ab, sieht es nach Igel aus. Spitz für junge Leute,
   mit runder Spitze (`ru` = 1) für Büschel bei alten, sonst werden es Elfenohren.
7. **Nase mit Rücken, Kuppe und Flügeln** (`nasen(länge, breite, vor, höhe)`), jede Person eine andere.
8. **Alter über Linien:** Stirnfalten, Krähenfüße, Tränensäcke, Falten vom Nasenflügel zum Mund. Kinder und Mama wenig, Herr Krause viel. Zu viele Falten machen Mama zur Oma.
9. **Augen zuklappen:** Offenheit 0,5 bis 0,75. Ganz runde Augen (über 0,85) nur bei Schreck, sonst starren alle.
10. **Normale Hautfarbe.** Eine grüne Gesichtsmaske sah aus wie ein Zombie und lenkte ab.

## Der Nerd
- Nerd heißt hier **nicht** ängstlich oder peinlich. Komisch ist der Gegensatz: Er sieht aus wie ein Opfer und ist der Coolste im Raum.
- Die Brille macht die Augen groß, also müssen Lider und Brauen darüber oder darin gut zu sehen sein. Glas fast unsichtbar, nur zwei helle Streifen. Klebeband am Steg.
- Klugscheißern passt gut: genaue Zahlen, verbessert den Einbrecher, denkt an die Mathearbeit.
- Name im Moment **Bruno**. Zur Wahl stehen Norbert, Justus, Emil und Timo.

## Eine neue Person in fünf Schritten
1. Drei Wörter festlegen: Form, Beruf, Laune ("Kugel, Hausmeister, müde").
2. Eine ähnliche Funktion in `leute.js` kopieren, `rx`, `ry`, `eck`, `prof` ändern und **nur den Umriss** ansehen.
3. Kleidung zeichnen, ein Teil steht ab. 4. Haare, Nase, Falten. 5. Von vorn, von schräg, ganzer Körper und in der Szene prüfen: Mütze im Bild? Knie im Kleid? Haare durch die Kappe?
