# Sonidos sintetizados: barrido + campanita en cada palabra; en el cierre cohetes de pólvora (silbido, estallido, chispas) y cascabeles navideños.
import numpy as np, sys
SR = 48000; rng = np.random.default_rng(7)
DUR = float(sys.argv[2]); out = np.zeros((int(SR * DUR), 2))
def add(sig, at, pan=0.0, g=1.0):
    i = int(at * SR); n = min(len(sig), len(out) - i)
    if n <= 0: return
    out[i:i+n, 0] += sig[:n] * g * (1 - max(0, pan)); out[i:i+n, 1] += sig[:n] * g * (1 + min(0, pan))
def lp(x, a):  # one-pole lowpass
    y = np.empty_like(x); acc = 0.0
    for i, v in enumerate(x): acc += a * (v - acc); y[i] = acc
    return y
def whistle(d=0.5):
    t = np.arange(int(SR * d)) / SR; f = 900 + 1600 * (t / d) ** 1.5
    ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * 0.25 + rng.normal(0, 0.12, len(t))) * np.minimum(1, t / 0.05) * (1 - t / d) ** 0.3 * 0.5
def boom():
    n = int(SR * 1.6); t = np.arange(n) / SR
    noise = lp(rng.normal(0, 1, n), 0.08) * np.exp(-t * 5)
    thump = np.sin(2 * np.pi * (70 - 30 * t) * t) * np.exp(-t * 9)
    return noise * 1.4 + thump * 0.9
def crackle(d=1.6, dens=90):
    n = int(SR * d); x = np.zeros(n)
    for _ in range(int(dens * d)):
        i = rng.integers(int(0.15 * SR), n - 400); L = rng.integers(60, 300)
        x[i:i+L] += rng.normal(0, 1, L) * np.exp(-np.arange(L) / (L / 4)) * rng.uniform(0.2, 0.7)
    return x * np.exp(-np.arange(n) / SR * 1.6)
def jingle(at, d, pan):
    # cascabel: parciales metálicos inarmónicos, golpes rápidos en ritmo de sacudida
    t0 = 0.0
    while t0 < d:
        n = int(SR * 0.22); t = np.arange(n) / SR; s = np.zeros(n)
        for f in (2650, 4120, 5480, 7300):
            s += np.sin(2 * np.pi * f * rng.uniform(.97, 1.03) * t + rng.uniform(0, 6)) * np.exp(-t * rng.uniform(22, 40))
        s += rng.normal(0, .15, n) * np.exp(-t * 60)
        add(s * 0.07, at + t0, pan + rng.uniform(-.2, .2))
        t0 += rng.choice([0.125, 0.125, 0.0625])
def bell(f, at, g=0.25):
    n = int(SR * 2.5); t = np.arange(n) / SR
    s = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * dec) for k, a, dec in ((1, 1, 1.6), (2.76, .4, 3.5), (5.4, .2, 6), (8.9, .1, 9)))
    add(s * g, at)
FIRE = [(24.9, -.5), (25.7, .5), (26.7, 0), (27.799999999999997, -.6), (28.5, .6)]
for i, (at, pan) in enumerate(FIRE):
    add(whistle(), at - 0.5, pan, 0.55)
    add(boom(), at, pan, 0.5 if i < 3 else 0.35)
    add(crackle(), at + 0.05, -pan, 0.22)
jingle(24.4, 5.6, 0)
def swish(d=0.35):
    n = int(SR * d); t = np.arange(n) / SR; x = rng.normal(0, 1, n)
    return lp(x, 0.18) * np.sin(np.pi * t / d) ** 2 * 1.6
for at in [0.2, 3.84, 6.62, 9.1, 10.4, 12.4, 13.72, 15.24, 18.56, 20.4, 21.66, 23.04]:   # cada palabra: barrido + campanita
    add(swish(), at - 0.12, 0, 0.35); bell(2093.0, at + 0.02, 0.05)
for f, at in ((1046.5, 24.9), (1318.5, 25.2), (1568.0, 25.5), (2093.0, 25.799999999999997)):  # do-mi-sol-do campanita
    bell(f, at, 0.14)
out /= max(np.abs(out).max(), 1e-6); out *= 0.8
out.astype(np.float32).tofile(sys.argv[1]); print('ok')
