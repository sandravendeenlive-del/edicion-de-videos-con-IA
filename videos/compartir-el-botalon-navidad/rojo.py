# Recolorea a rojo los textos amarillos quemados (#FFD84D) en tramos con texto.
import cv2, numpy as np, sys
src, dst = sys.argv[1], sys.argv[2]
RANGES = [(0, 3.4), (38.5, 51.15)]
cap = cv2.VideoCapture(src); fps = cap.get(5)
out = cv2.VideoWriter(dst, cv2.VideoWriter_fourcc(*'MJPG'), fps, (1080, 1920))
k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
i = 0; n_frames = int(51.15 * fps)
while i < n_frames:
    ok, f = cap.read()
    if not ok: break
    t = i / fps
    if any(a <= t <= b for a, b in RANGES):
        band = f[650:1650]
        hsv = cv2.cvtColor(band, cv2.COLOR_BGR2HSV)
        h, s, v = hsv[..., 0].astype(np.int16), hsv[..., 1].astype(np.int16), hsv[..., 2].astype(np.int16)
        core = ((h >= 19) & (h <= 30) & (s >= 120) & (v >= 190)).astype(np.uint8)
        core = cv2.morphologyEx(core, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
        n, lab, st, _ = cv2.connectedComponentsWithStats(core)
        keep = np.zeros_like(core)
        for j in range(1, n):
            if st[j, 4] >= 25: keep[lab == j] = 1
        reg = cv2.dilate(keep, k, iterations=1)
        m = (reg > 0) & (h >= 12) & (h <= 36) & (s >= 50)
        hsv2 = hsv.copy()
        hsv2[..., 0][m] = 178
        hsv2[..., 1][m] = np.clip(s[m] * 1.3, 0, 255).astype(np.uint8)
        hsv2[..., 2][m] = np.clip(v[m] * 0.93, 0, 255).astype(np.uint8)
        f[650:1650] = cv2.cvtColor(hsv2, cv2.COLOR_HSV2BGR)
    out.write(f); i += 1
out.release(); print('frames', i)
