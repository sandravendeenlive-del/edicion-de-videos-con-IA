"""Convierte las máscaras de producto en overlays RGBA: contorno blanco luminoso + barrido de luz + destellos.
uso: python3 glowprod.py masks outdir lista.json"""
import sys, os, glob, json
import numpy as np, cv2

src, out, lst = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
SEGS = [(4.6, 6.4), (16.53, 17.87), (27.03, 27.77), (42.8, 44.67)]
H, W = 1920, 1080
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)

def clean(m):
    m = (m > 127).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    keep = np.zeros_like(m)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > 0.004 * H * W: keep[lab == i] = 1
    return cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))

def star(img, cx, cy, r, a):
    pts = []
    for k in range(8):
        ang = k * np.pi / 4; rr = r if k % 2 == 0 else r * 0.22
        pts.append((cx + rr * np.cos(ang), cy + rr * np.sin(ang)))
    layer = np.zeros((H, W), np.float32)
    cv2.fillPoly(layer, [np.array(pts, np.int32)], 1.0, lineType=cv2.LINE_AA)
    g = cv2.GaussianBlur(layer, (0, 0), r * 0.25)
    return np.maximum(img, np.clip(layer + g * 0.8, 0, 1) * a)

frames = []
for s0, s1 in SEGS:
    f0, f1 = int(round(s0 * 30)), int(round(s1 * 30))
    raw = {}
    for f in range(f0, f1):
        p = f'{src}/m_{f:05d}.png'
        if os.path.exists(p): raw[f] = clean(cv2.imread(p, 0)).astype(np.float32)
    if not raw: continue
    keys = sorted(raw)
    for f in keys:
        # suavizado temporal (vecinos del mismo plano)
        nb = [raw[k] for k in (f - 1, f, f + 1) if k in raw]
        m = (np.mean(nb, 0) > 0.5).astype(np.uint8)
        if m.sum() < 500: continue
        i = f - f0; n = f1 - f0
        env = min(1.0, (i + 1) / 5) * min(1.0, (n - i) / 4)
        dil = cv2.dilate(m, np.ones((9, 9), np.uint8))
        ero = cv2.erode(m, np.ones((3, 3), np.uint8))
        stroke = cv2.GaussianBlur((dil - ero).astype(np.float32), (0, 0), 1.2)
        glow = cv2.GaussianBlur(cv2.dilate(m, np.ones((21, 21), np.uint8)).astype(np.float32) - m, (0, 0), 16) * 1.6
        a = np.clip(np.maximum(stroke * 1.0, glow * 0.85), 0, 1)
        # barrido de luz diagonal dentro del producto
        ys, xs = np.nonzero(m)
        x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
        prog = (i / 30.0) / 0.75  # recorre en 0.75 s
        if prog <= 1.2:
            d = (X - x0) + (Y - y0) * 0.45
            span = (x1 - x0) + (y1 - y0) * 0.45
            pos = -0.15 * span + prog * 1.3 * span
            sheen = np.exp(-((d - pos) / (0.09 * span + 1)) ** 2) * 0.55 * m
            a = np.maximum(a, sheen)
        # destellos en las esquinas
        tw = 0.6 + 0.4 * np.sin(i * 0.7)
        a = star(a, x1 - 10, y0 + 30, 34 * tw, 1.0)
        a = star(a, x0 + 20, y1 - 60, 24 * (1.4 - tw), 0.9)
        a = star(a, (x0 + x1) // 2 + 60, y0 - 25, 18 * tw, 0.85)
        a *= env
        rgba = np.zeros((H, W, 4), np.uint8)
        rgba[..., :3] = 255
        rgba[..., 3] = (a * 255).astype(np.uint8)
        cv2.imwrite(f'{out}/o_{f:05d}.png', rgba[..., [2, 1, 0, 3]])
        frames.append(f)
json.dump(frames, open(lst, 'w'))
print(len(frames))
