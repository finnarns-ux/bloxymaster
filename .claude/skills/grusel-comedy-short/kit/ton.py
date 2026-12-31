#!/usr/bin/env python3
"""Musik und Geräusche selbst erzeugen und mit Stimmen mischen. Braucht nur numpy.
Aufruf: python3 ton.py <plan.json> <ton.wav>
plan.json: {"dauer":25.7, "musik":{"tempo":116,"stopp":[[11.2,15.8]]}, "geraeusche":[[1.2,"klingel"],...], "stimmen":[["bruno1.wav",4.15],...]}
Stimmen: WAV, 44100 Hz (ffmpeg -i x.mp3 -ac 1 -ar 44100 x.wav). Musik liegt rund 14 dB unter der Stimme."""
import json, sys, wave, os
import numpy as np
SR = 44100; rng = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
def tief(x, f):  # sanfter Tiefpass im Frequenzbereich
    X = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / (1 + (q / f) ** 4), len(x))
def hoch(x, f): return x - tief(x, f)
def ab(d, k): return np.exp(-T(d) * k)
rausch = lambda d: rng.standard_normal(int(d * SR))
def gleit(f0, f1, d): t = T(d); return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (t / d)) / SR)
def klingel(): t = T(1.0); return .5 * (np.sin(2*np.pi*1150*t) + .7*np.sin(2*np.pi*1420*t)) * (.55 + .45*np.sign(np.sin(2*np.pi*22*t))) * np.minimum(1, (1.0 - t) * 12)
def wusch(): d = .45; e = np.sin(np.pi * T(d) / d) ** 2; return tief(hoch(rausch(d), 500), 3800) * e * 1.6
def schlag(): return gleit(130, 38, .7) * ab(.7, 6) + .3 * tief(rausch(.7), 900) * ab(.7, 30)
def stufe(): return gleit(95, 48, .35) * ab(.35, 13) + .5 * knarz(.35)
def knarz(d=.8): t = T(d); f = 70 + 45 * np.sin(2 * np.pi * 1.3 * t) + 14 * np.sin(2 * np.pi * 7 * t); p = np.cumsum(f) / SR; x = (np.mod(p, 1) < .06).astype(float); return hoch(tief(x, 1900), 280) * np.sin(np.pi * t / d) * 1.5
def knirsch(): x = np.zeros(int(.4 * SR)); [x.__setitem__(slice(i, i + 700), x[i:i+700] + rng.standard_normal(700) * np.exp(-np.arange(700) / 130) * rng.uniform(.3, 1)) for i in rng.integers(0, len(x) - 800, 11)]; return hoch(x, 1500) * .6
def rieseln(): x = np.zeros(int(1.1 * SR)); [x.__setitem__(slice(i, i + 260), x[i:i+260] + rng.standard_normal(260) * np.exp(-np.arange(260) / 50) * rng.uniform(.2, .8)) for i in rng.integers(0, len(x) - 300, 90)]; return hoch(x, 2500) * .6
def klick(): return hoch(rausch(.06), 1200) * ab(.06, 90) * 1.2
def aus(): return gleit(420, 45, .6) * ab(.6, 4) * .7
def plopp(): return gleit(300, 820, .13) * ab(.13, 18)
def ping(): t = T(.9); return (np.sin(2*np.pi*1318*t) + .5*np.sin(2*np.pi*1976*t)) * ab(.9, 6) * .5
def steigen(): d = 1.4; e = (T(d) / d) ** 2.4; return (.6 * gleit(80, 460, d) + .5 * tief(rausch(d), 2400)) * e
def dampf(): d = .9; return hoch(rausch(d), 2600) * ab(d, 3.4) * .7
def riss(): x = np.zeros(int(.6 * SR)); [x.__setitem__(slice(i, i + 1400), x[i:i+1400] + rng.standard_normal(1400) * np.exp(-np.arange(1400) / 170)) for i in (rng.random(9) ** 2 * (len(x) - 1500)).astype(int)]; return hoch(x, 900) * .8
def wind(): d = 1.8; t = T(d); return tief(rausch(d), 700 + 0) * np.sin(np.pi * t / d) * (.6 + .4 * np.sin(2*np.pi*2.2*t))
def kasse(): x = np.zeros(int(1.1 * SR)); k = klick(); x[:len(k)] += k; p = ping(); x[4400:4400+len(p)] += p * 1.4; return x
def angst(): t = T(1.2); return (np.sin(2*np.pi*(233 + 5*np.sin(2*np.pi*6*t))*t) + np.sin(2*np.pi*247*t)) * np.minimum(1, t * 9) * ab(1.2, 2.4) * .5
def musik(d, tempo, stopp):
    x = np.zeros(int((d + 2) * SR)); b = 60 / tempo; N = [38, 38, 41, 37]  # Bass: D D F Cis, dadurch leicht schief
    def leg(y, t0, g): i = int(t0 * SR); y = y[:max(0, len(x) - i)]; x[i:i+len(y)] += y * g
    for n in range(int(d / b) + 1):
        f = 440 * 2 ** ((N[(n // 4) % 4] - 69) / 12); tt = T(.42)
        if n % 2 == 0: leg(np.sign(np.sin(2*np.pi*f*tt)) * .3 * ab(.42, 9) + np.sin(2*np.pi*f*tt) * ab(.42, 6), n * b, .5)
        else: [leg(tief(np.sign(np.sin(2*np.pi*f*2**(k/12)*4*tt[:int(.13*SR)])), 2200) * ab(.13, 26)[:int(.13*SR)], n * b, .13) for k in (0, 3, 6)]
        leg(hoch(rausch(.05), 6000) * ab(.05, 90), (n + .5) * b, .05)
        if n % 8 in (3, 6): m = 440 * 2 ** (([74, 77, 73, 80][(n // 8) % 4] - 69) / 12); leg(np.sin(2*np.pi*m*T(.5)) * ab(.5, 8), n * b, .12)
    x = tief(x, 5200)[:int(d * SR)]; h = np.ones(len(x)); t = np.arange(len(x)) / SR
    for a, e in stopp: h *= 1 - np.clip((t - a) / .05, 0, 1) * np.clip((e - t) / .2, 0, 1)
    brumm = (np.sin(2*np.pi*55*t) + .6*np.sin(2*np.pi*58.3*t)) * .10 * (1 - h); return x * h + brumm
def rms(x): a = x[np.abs(x) > .01 * (np.abs(x).max() + 1e-9)]; return np.sqrt(np.mean(a ** 2)) if len(a) else 1e-9
def main():
    if len(sys.argv) != 3: sys.exit(__doc__)
    ordner = os.path.dirname(os.path.abspath(sys.argv[1])); P = json.load(open(sys.argv[1])); d = P["dauer"]; n = int(d * SR); st = np.zeros(n); g = np.zeros(n)
    for e in P.get("stimmen", []):
        f, a, laut = e[0], e[1], (e[2] if len(e) > 2 else 1)
        with wave.open(os.path.join(ordner, f)) as w:
            if w.getframerate() != SR or w.getsampwidth() != 2: sys.exit(f"{f}: bitte als 16-Bit-WAV mit 44100 Hz speichern")
            y = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).mean(1) / 32768
        y = y * .14 * laut / rms(y); i = int(a * SR); y = y[:max(0, n - i)]; st[i:i+len(y)] += y
    m = P.get("musik"); mu = musik(d, m.get("tempo", 116), m.get("stopp", [])) if m else np.zeros(n); mu = mu * (.14 * 10 ** (-14 / 20)) / rms(mu) if m else mu
    for e in P.get("geraeusche", []):
        a, name, laut = e[0], e[1], (e[2] if len(e) > 2 else 1); y = globals()[name](); y = y / np.abs(y).max() * .34 * laut; i = int(a * SR); y = y[:max(0, n - i)]; g[i:i+len(y)] += y
    x = st + mu + g; x = x / max(1e-9, np.abs(x).max()) * .89 if np.abs(x).max() > .89 else x
    with wave.open(sys.argv[2], "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
    print(f"{sys.argv[2]}: {d:.1f} s, Spitze {np.abs(x).max():.2f}, Musik {20*np.log10(rms(mu)):.0f} dB" + (f", Stimme {20*np.log10(rms(st)):.0f} dB" if st.any() else ", ohne Stimmen"))
if __name__ == "__main__": main()
