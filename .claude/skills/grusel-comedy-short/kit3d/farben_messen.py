# Farben vergleichen: python3 farben_messen.py video1.mp4 [video2.mp4 ...]
# Zeigt je Video Helligkeit, Sättigung, Farbe der dunklen und hellen Stellen und welche Farbtöne vorkommen. Braucht ffmpeg und numpy.
import subprocess, sys, numpy as np
def lab(r):
    r = r / 255; r = np.where(r > .04045, ((r + .055) / 1.055) ** 2.4, r / 12.92)
    x = r @ np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]]).T / np.array([.9505, 1, 1.089])
    f = np.where(x > .008856, np.cbrt(x), 7.787 * x + 16 / 116); return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
TON = [('rot', 350, 40), ('orange', 40, 70), ('gelb', 70, 105), ('gruen', 105, 170), ('tuerkis', 170, 230), ('blau', 230, 295), ('lila', 295, 330), ('pink', 330, 350)]
for v in sys.argv[1:]:
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v]))
    b = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', v, '-vf', f'fps={40 / d},scale=108:192', '-frames:v', '40', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'])
    a = np.frombuffer(b, np.uint8).reshape(-1, 192, 108, 3).astype(float); L = lab(a); l = L[..., 0]; C = np.hypot(L[..., 1], L[..., 2]); h = np.degrees(np.arctan2(L[..., 2], L[..., 1])) % 360
    s = (a.max(-1) - a.min(-1)) / np.maximum(a.max(-1), 1); w = C * (C > 8); du, he = l < np.percentile(l, 25), l > np.percentile(l, 85)
    print(v.split('/')[-1]); print(f'  Helligkeit Mitte {np.median(l):.0f}, dunkelste {np.percentile(l, 5):.0f}, hellste {np.percentile(l, 95):.0f} (0 bis 100)   Sättigung {s.mean():.2f}')
    print(f'  dunkle Stellen: rot {L[..., 1][du].mean():+.0f}, gelb {L[..., 2][du].mean():+.0f} (gelb negativ = blau)   helle Stellen: rot {L[..., 1][he].mean():+.0f}, gelb {L[..., 2][he].mean():+.0f}')
    print('  Farbtöne:', ', '.join(f'{n} {100 * (w * (((h >= x) & (h < y)) if x < y else ((h >= x) | (h < y)))).sum() / w.sum():.0f} %' for n, x, y in TON))
