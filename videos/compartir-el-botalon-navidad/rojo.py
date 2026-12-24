# Recolorea a rojo los textos amarillos quemados (#FFD84D) en tramos con texto.
import cv2, numpy as np, sys
src, dst = sys.argv[1], sys.argv[2]
# (t0, t1, y0, y1, x0, x1): zona exacta de cada texto
RANGES = [(0, 1.97, 1190, 1545, 80, 1000), (38.5, 43.45, 1290, 1530, 40, 1040), (43.4, 48.6, 1470, 1575, 100, 980), (48.3, 51.15, 700, 1140, 100, 980)]
cap = cv2.VideoCapture(src); fps = cap.get(5)
out = cv2.VideoWriter(dst, cv2.VideoWriter_fourcc(*'MJPG'), fps, (1080, 1920))
k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
i = 0; n_frames = int(51.15 * fps)
while i < n_frames:
    ok, f = cap.read()
    if not ok: break
    t = i / fps
    for a, b, y0, y1, x0, x1 in RANGES:
        if not (a <= t <= b): continue
        band = f[y0:y1, x0:x1]
        hsv = cv2.cvtColor(band, cv2.COLOR_BGR2HSV)
        h, s, v = hsv[..., 0].astype(np.int16), hsv[..., 1].astype(np.int16), hsv[..., 2].astype(np.int16)
        core = ((h >= 17) & (h <= 32) & (s >= 80) & (v >= 105)).astype(np.uint8)
        core = cv2.morphologyEx(core, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
        n, lab, st, _ = cv2.connectedComponentsWithStats(core)
        keep = np.zeros_like(core)
        for j in range(1, n):
            if st[j, 4] >= 25: keep[lab == j] = 1
        reg = cv2.dilate(keep, k, iterations=1)
        m = (reg > 0) & (h >= 10) & (h <= 38) & (s >= 40)
        hsv2 = hsv.copy()
        hsv2[..., 0][m] = 178
        hsv2[..., 1][m] = np.clip(s[m] * 1.3, 0, 255).astype(np.uint8)
        hsv2[..., 2][m] = np.clip(v[m] * 0.93, 0, 255).astype(np.uint8)
        f[y0:y1, x0:x1] = cv2.cvtColor(hsv2, cv2.COLOR_HSV2BGR)
    out.write(f); i += 1
out.release(); print('frames', i)
