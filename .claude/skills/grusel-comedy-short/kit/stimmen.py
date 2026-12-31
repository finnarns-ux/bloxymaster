#!/usr/bin/env python3
"""Erzeugt pro Zeile eine Stimme mit ElevenLabs, samt Zeit für jeden Buchstaben (für den Mund).
Aufruf: python3 stimmen.py <zeilen.json> <ordner>          zeigt nur Kosten und Guthaben
        python3 stimmen.py <zeilen.json> <ordner> --los    erzeugt wirklich und kostet Guthaben
zeilen.json: {"besetzung":{"Bruno":{"voice_id":"...","stabilitaet":0.7,"tempo":0.95,"halbtoene":2}}, "zeilen":[{"id":"b1","wer":"Bruno","text":"..."}]}
Schlüssel: Umgebungsvariable ELEVENLABS_API_KEY. In Umgebungen, die ihn selbst einsetzen, reicht ein Platzhalter."""
import base64, json, os, subprocess, sys, urllib.error, urllib.request
API = "https://api.elevenlabs.io/v1"
def ruf(pfad, daten=None):
    r = urllib.request.Request(API + pfad, json.dumps(daten).encode() if daten else None, {"xi-api-key": os.environ.get("ELEVENLABS_API_KEY", "platzhalter"), "content-type": "application/json"})
    try: return json.load(urllib.request.urlopen(r, timeout=90))
    except urllib.error.HTTPError as e: sys.exit(f"ElevenLabs meldet {e.code}: {e.read().decode()[:400]}")
def zeiten(antwort): return [round(x, 3) for x in antwort["alignment"]["character_start_times_seconds"]]
def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    P = json.load(open(sys.argv[1], encoding="utf-8")); ordner = sys.argv[2]; os.makedirs(ordner, exist_ok=True)
    fertig = os.path.join(ordner, "zeiten.json"); alt = json.load(open(fertig, encoding="utf-8")) if os.path.exists(fertig) else {}
    offen = [z for z in P["zeilen"] if alt.get(z["id"], {}).get("text") != z["text"]]; n = sum(len(z["text"]) for z in offen)
    for z in offen:
        if z["wer"] not in P["besetzung"]: sys.exit(f"Keine Stimme für {z['wer']} in der Besetzung")
    k = ruf("/user/subscription"); rest = k["character_limit"] - k["character_count"]
    print(f"{len(offen)} neue Zeilen, {n} Buchstaben, höchstens etwa {n} Punkte. Übrig: {rest}")
    if n > rest: sys.exit("Das Guthaben reicht nicht.")
    if "--los" not in sys.argv: return print("Nichts erzeugt. Mit --los starten, wenn der Nutzer zugestimmt hat.")
    sprache = P.get("sprache", "de"); vorher = {z["id"]: P["zeilen"][i - 1]["text"] if i else "" for i, z in enumerate(P["zeilen"])}
    for z in offen:
        b = P["besetzung"][z["wer"]]; modell = b.get("modell", "eleven_multilingual_v2")
        extra = {"language_code": sprache} if "v2_5" in modell else {"previous_text": vorher[z["id"]]}  # hilft bei sehr kurzen Sätzen, die Sprache zu treffen
        a = ruf(f"/text-to-speech/{b['voice_id']}/with-timestamps?output_format=mp3_44100_128", {"text": z["text"], "model_id": modell, **extra, "voice_settings": {"stability": z.get("stabilitaet", b.get("stabilitaet", .5)), "similarity_boost": .75, "style": 0, "speed": b.get("tempo", 1)}})
        mp3, wav = (os.path.join(ordner, z["id"] + e) for e in (".mp3", ".wav")); open(mp3, "wb").write(base64.b64decode(a["audio_base64"]))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-ac", "1", "-ar", "44100", *(["-af", f"rubberband=pitch={2 ** (b['halbtoene'] / 12):.4f}"] if b.get("halbtoene") else []), wav], check=True)
        alt[z["id"]] = {"text": z["text"], "dauer": round(a["alignment"]["character_end_times_seconds"][-1], 3), "zeiten": zeiten(a)}
        json.dump(alt, open(fertig, "w", encoding="utf-8"), ensure_ascii=False, indent=1); print("fertig:", z["id"], alt[z["id"]]["dauer"], "s")
if __name__ == "__main__": main()
