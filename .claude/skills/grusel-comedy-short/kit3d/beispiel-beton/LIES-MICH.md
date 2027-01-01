# Beispiel: "Der Betonmann" (29 Sekunden, Stimmen, echte Geräusche, echte Musik)

Baut auf `beispiel-mama` auf: `kit3d` einrichten, dann nacheinander `beispiel-stern`, `beispiel-mama` und `beispiel-beton` darüberkopieren (`cp -r beispiel-…/. .`). Weiter wie in `beispiel-mama/LIES-MICH.md`.

| Datei | Inhalt |
|---|---|
| `web/beton.js` | `Beton`: Mann aus Beton im Sakko. Bewegt nur Augen (`blick`), Lider (`zu`, `auf`), Brauen und Mund. `staub` lässt Krümel rieseln. `hand` ist der Punkt, auf dem er etwas halten kann |
| `web/monster.js` | Grollo mit Preisschild 9,99 statt Waschzettel |
| `web/kueche.js` | Kühlschrank mit Preisschild 999 |
| `szenen.js` | 16 Szenen |
| `klang.py` | neue Geräusche: Klopfen auf Stein, Schrei, Kasse, Steinschleifen, Bröseln |

Stimmen: Bruno `ref/t`, Grollo `ref/m` (`grollo.wav`), Betonmann `ref/c` (`betonmann.wav`). `sprechen3.py` schreibt "Cornflakes" nur für die Aufnahme als "Kornflejks", dann ist es deutlicher.
Das Monster am Fenster steht hinter der Rückwand und lehnt sich vor, bis nur das Gesicht durchs Fenster ragt (Szene 16).
