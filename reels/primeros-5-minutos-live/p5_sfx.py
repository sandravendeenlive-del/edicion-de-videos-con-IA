# SFX sintetizados: barrido + pop en cada título numerado.
import numpy as np, sys
SR = 48000; rng = np.random.default_rng(3); DUR = 89.6
out = np.zeros(int(SR * DUR))
def add(s, at, g):
    i = int(at * SR); n = min(len(s), len(out) - i); out[i:i+n] += s[:n] * g
def swish(d=0.32):
    n = int(SR * d); t = np.arange(n) / SR; x = rng.normal(0, 1, n)
    # filtro pasa banda que sube (barrido)
    y = np.zeros(n); lp = 0.0; hp = 0.0
    for i in range(n):
        a = 0.03 + 0.25 * (t[i] / d)
        lp += a * (x[i] - lp); hp = lp - (hp * 0.0)
        y[i] = lp
    env = np.sin(np.pi * np.minimum(1, t / d)) ** 2
    return y * env
def click():
    n = int(SR * 0.03); t = np.arange(n) / SR
    return (rng.normal(0, 1, n) * np.exp(-t * 260) + np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 400) * 0.5)
def pop():
    n = int(SR * 0.12); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (500 + 900 * np.exp(-t * 40)) * t) * np.exp(-t * 30)
for at in [0.15, 3.25, 22.5, 44.75, 60.15, 76.1, 85.9]:
    add(swish(0.38), at - 0.15, 0.55); add(pop(), at + 0.02, 0.3)
out = out / max(np.abs(out).max(), 1e-6) * 0.5
np.stack([out, out], 1).astype(np.float32).tofile(sys.argv[1]); print('ok')
