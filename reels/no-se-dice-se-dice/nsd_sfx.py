# SFX sintetizados: barrido suave por cada bloque, tecleo de "LIVE" y "pop" al enviar.
import numpy as np, sys
SR = 48000; rng = np.random.default_rng(3); DUR = 60.0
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
for at in [1.0, 3.7, 6.2, 10.45, 13.05, 17.2, 20.85, 24.9, 29.6, 33.45, 36.05, 40.2, 44.3, 48.6]:
    add(swish(), at - 0.02, 0.5)
add(swish(0.45), 50.55, 0.35)
add(pop(), 54.72, 0.35)
for k in range(4): add(click(), 55.85 + 0.12 * k, 0.35)
add(pop(), 56.7, 0.5)
out = out / max(np.abs(out).max(), 1e-6) * 0.5
np.stack([out, out], 1).astype(np.float32).tofile(sys.argv[1]); print('ok')
