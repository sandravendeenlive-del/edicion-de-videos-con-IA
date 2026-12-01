# Segmentos (inicio, fin aproximados en s) de las mejores tomas; ajuste fino por energía del audio
import json, subprocess, numpy as np
FPS = 30000 / 1001; SR = 16000; HOP = 0.01
# (inicio, fin, inicio exacto?, fin exacto?): exacto = cortar justo ahí (entre "Ey" y "y", antes del "y sobre todo" repetido)
SEGS = [(0.0, 13.9, 0, 0), (17.80, 20.5, 1, 0), (25.5, 30.5, 0, 0), (41.0, 47.5, 0, 0), (64.0, 78.95, 0, 0), (85.3, 91.75, 0, 0),
        (111.4, 121.05, 0, 1), (124.45, 127.6, 0, 0), (183.45, 189.95, 1, 0), (200.9, 210.35, 0, 0), (274.7, 280.75, 0, 0)]
MAXGAP, KEEP = 0.45, 0.30
raw = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", "v.mov", "-vn", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True).stdout
a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
h = int(SR * HOP); n = len(a) // h
e = 20 * np.log10(np.sqrt((a[: n * h].reshape(n, h) ** 2).mean(1)) + 1e-9)
TH = -42
sil = e < TH
snap = lambda t: round(t * FPS) / FPS
def start_of(t):  # retrocede hasta 120 ms de silencio y deja 100 ms de aire
    i = int(t / HOP)
    while i > 12 and not sil[i - 12:i].all(): i -= 1
    return max(0, i * HOP - 0.1)
def end_of(t):    # avanza hasta 120 ms de silencio y deja 150 ms de cola
    i = int(t / HOP) - 10
    while i < n - 12 and not sil[i:i + 12].all(): i += 1
    return i * HOP + 0.15
out = []
for s0, e0, hs, he in SEGS:
    s = s0 if hs else start_of(s0 + 0.08)
    en = e0 if he else end_of(e0)
    # pausas internas largas
    i, cur = int(s / HOP), s
    while i < int(en / HOP):
        if sil[i]:
            j = i
            while j < int(en / HOP) and sil[j]: j += 1
            if (j - i) * HOP > MAXGAP and i * HOP > cur + 0.2:
                out.append([cur, i * HOP + KEEP / 2]); cur = j * HOP - KEEP / 2
            i = j
        else: i += 1
    out.append([cur, en])
out = [[snap(x), snap(y)] for x, y in out if y - x > 0.08]
json.dump(out, open("segs.json", "w"))
print(len(out), "segmentos, total %.1f s" % sum(y - x for x, y in out))
