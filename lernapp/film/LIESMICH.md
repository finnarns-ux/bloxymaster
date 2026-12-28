# So entstehen die Videos

1. `scripts.json`: die Texte. Stimmen: Qwen3-TTS (Apache 2.0), mehrere Aufnahmen je Satz.
2. `voice.py` wählt die beste Aufnahme, `timing.py` setzt sie zusammen, `audio.py` macht Musik und Geräusche.
3. `web/` zeichnet die Szenen, `fertig.sh <name>` rechnet das Video (`render.js`) und mischt den Ton.
