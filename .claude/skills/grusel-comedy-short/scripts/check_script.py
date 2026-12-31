#!/usr/bin/env python3
"""Prüft Folgen-Skripte: Länge, Anteil und Zeilenlänge der Hauptfigur, Pflichtangaben.

Aufruf: python3 check_script.py <datei.md> [--figur Bruno] [--folge "Teil des Titels"]
Die Hinweise sind Richtwerte aus den acht Vorbildern, keine Gesetze.
"""
import argparse, re, statistics, sys

SAY = re.compile(r"\*\*([^*:|]+):\*\*\s*(.*?)(?=\s*\*\*[^*:|]+:\*\*|$)")
FIELDS = ["Heilige Sache", "Uhr", "Hinweis im ersten Bild", "Schluss"]

def words(t):
    t = re.sub(r"\*\([^)]*\)\*|\([^)]*\)", " ", t)
    return len(re.findall(r"[^\W_]+(?:['’-][^\W_]+)*", t))

def check(title, body, hero):
    lines = []
    for row in body.splitlines():
        cells = [c.strip() for c in row.strip().strip("|").split("|")]
        if row.lstrip().startswith("|") and len(cells) >= 2:
            lines += [(s.strip(), words(t)) for s, t in SAY.findall(cells[1]) if words(t)]
    print(f"\n== {title}")
    if not lines:
        print("  FEHLER: keine Sprechzeilen gefunden (Format: | Bild | **Name:** Satz | Gesicht |)")
        return False
    total = sum(n for _, n in lines)
    h = [n for s, n in lines if s == hero]
    print(f"  {total} Wörter, geschätzt {total/2.5:.0f} s (dicht) bis {total/1.5:.0f} s (luftig)")
    warn = []
    if h:
        print(f"  {hero}: {len(h)} Zeilen, {sum(h)/total:.0%} des Textes, Mitte {statistics.median(h):g} Wörter, längste {max(h)}")
        if statistics.median(h) > 6: warn.append(f"{hero} redet zu lang, Ziel 2 bis 5 Wörter")
        if sum(h)/total > .65: warn.append(f"{hero} redet fast allein, Monster und Erzähler brauchen Platz")
    else: warn.append(f"keine Zeile von {hero}")
    speakers = [s for s, _ in lines]
    if hero not in speakers[:3]: warn.append(f"{hero} spricht erst spät, der erste Spruch gehört in die ersten 10 s")
    if total/2.5 > 120: warn.append("länger als alle Vorbilder, kürzen")
    if total/1.5 < 30: warn.append("sehr kurz, reicht das für drei Steigerungen?")
    for f in FIELDS:
        if f"**{f}:**" not in body: warn.append(f"Angabe fehlt: {f}")
    for w in warn: print("  HINWEIS:", w)
    if not warn: print("  Alles im Rahmen")
    return True

def main():
    a = argparse.ArgumentParser()
    a.add_argument("datei"); a.add_argument("--figur", default="Bruno"); a.add_argument("--folge", default="")
    a = a.parse_args()
    parts = re.split(r"^## +(Folge.*)$", open(a.datei, encoding="utf-8").read(), flags=re.M)
    eps = [(t, re.split(r"^## ", b, flags=re.M)[0]) for t, b in zip(parts[1::2], parts[2::2]) if a.folge.lower() in t.lower()]
    if not eps: sys.exit("Keine Folge gefunden (Überschrift muss mit '## Folge' beginnen)")
    sys.exit(0 if all([check(t, b, a.figur) for t, b in eps]) else 1)

if __name__ == "__main__": main()
