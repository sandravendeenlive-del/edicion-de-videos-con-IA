# Envejece el zapato de los primeros 3.3 s: cordones/suela amarillentos con mugre, lona desteñida con polvo y raspones,
# y un roto con hilos en la puntera. Máscara del zapato rotoscopiada a mano (polígonos clave interpolados por SDF)
# y texturas que siguen al zapato con flujo óptico.
import cv2, numpy as np, sys
src, dst, T_END = sys.argv[1], sys.argv[2], float(sys.argv[3])
H, W = 1920, 1080
KEY = {
 0.0: [(850,1040),(1080,1040),(1080,1920),(660,1920),(640,1600),(700,1250)],
 0.3: [(830,980),(1080,980),(1080,1920),(760,1920),(750,1400),(800,1100)],
 0.6: [(900,1040),(1080,1040),(1080,1920),(820,1920),(830,1300)],
 0.9: [(900,1080),(1080,1080),(1080,1920),(820,1920),(820,1350)],
 1.2: [(620,940),(1000,920),(1070,1100),(1000,1500),(880,1680),(600,1680),(560,1500),(600,1200)],
 1.5: [(580,900),(960,900),(1000,1100),(940,1400),(800,1520),(540,1520),(510,1300),(540,1050)],
 1.8: [(520,880),(800,880),(850,1100),(830,1450),(760,1600),(560,1600),(500,1400),(510,1100)],
 2.1: [(420,1030),(760,1030),(800,1250),(760,1550),(640,1700),(400,1700),(350,1500),(380,1200)],
 2.4: [(650,960),(920,960),(980,1100),(940,1400),(860,1620),(620,1620),(590,1400),(620,1150)],
 2.7: [(860,980),(1080,980),(1080,1900),(820,1900),(800,1500),(830,1150)],
 3.0: [(800,960),(1080,960),(1080,1900),(740,1900),(730,1500),(770,1150)],
 3.4: [(800,960),(1080,960),(1080,1900),(740,1900),(730,1500),(770,1150)],
}
def sdf(poly):
    m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.array(poly, np.int32)], 1)
    return cv2.distanceTransform(1 - m, cv2.DIST_L2, 5) - cv2.distanceTransform(m, cv2.DIST_L2, 5)
KT = sorted(KEY); SD = {k: sdf(KEY[k]) for k in KT}
def roto(t):
    for a, b in zip(KT, KT[1:]):
        if a <= t <= b:
            u = (t - a) / (b - a); return (1 - u) * SD[a] + u * SD[b]
    return SD[KT[-1]]
def fbm(scale, octaves, seed):
    r = np.random.default_rng(seed); acc = np.zeros((H, W), np.float32); amp = 1.0; tot = 0
    for o in range(octaves):
        s = max(2, int(scale / (2 ** o)))
        small = r.random((H // s + 3, W // s + 3)).astype(np.float32)
        acc += amp * cv2.resize(small, ((W // s + 3) * s, (H // s + 3) * s), interpolation=cv2.INTER_CUBIC)[s:s + H, s:s + W]
        tot += amp; amp *= 0.55
    acc /= tot; return (acc - acc.min()) / (acc.max() - acc.min())
grime0 = np.clip((fbm(80, 5, 1) - 0.42) * 2.6, 0, 1)
dust0 = fbm(12, 3, 2)
spots0 = np.clip((fbm(26, 3, 3) - 0.70) * 5, 0, 1)
scr0 = np.zeros((H, W), np.float32); r = np.random.default_rng(7)   # raspones finos
for _ in range(140):
    x, y = r.uniform(300, 1080), r.uniform(850, 1920); a = r.uniform(0, np.pi); L = r.uniform(15, 70)
    cv2.line(scr0, (int(x), int(y)), (int(x + L * np.cos(a)), int(y + L * np.sin(a))), float(r.uniform(.4, 1)), 2, cv2.LINE_AA)
scr0 = cv2.GaussianBlur(scr0, (0, 0), 0.8)
cap = cv2.VideoCapture(src); fps = cap.get(5); N = int(T_END * fps)
out = cv2.VideoWriter(dst, cv2.VideoWriter_fourcc(*'MJPG'), fps, (W, H))
prev_g = None; prev_m = None; Hacc = np.eye(3)
for i in range(N):
    ok, f = cap.read()
    if not ok: break
    t = i / fps
    # GrabCut a media resolución sembrado con el polígono: adentro = probable zapato, afuera +60 px = fondo seguro
    sd = roto(t); fs = cv2.resize(f, (W // 2, H // 2)); sdh = cv2.resize(sd, (W // 2, H // 2)) / 2
    gc = np.full(sdh.shape, cv2.GC_BGD, np.uint8)
    gc[sdh < 30] = cv2.GC_PR_BGD; gc[sdh < -10] = cv2.GC_PR_FGD; gc[sdh < -45] = cv2.GC_FGD
    bg, fg = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(fs, gc, None, bg, fg, 3, cv2.GC_INIT_WITH_MASK)
    m = ((gc == cv2.GC_FGD) | (gc == cv2.GC_PR_FGD)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    m = cv2.GaussianBlur(cv2.resize(m.astype(np.float32), (W, H)), (0, 0), 3)
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
    if prev_g is not None:
        p0 = cv2.goodFeaturesToTrack(prev_g, 400, 0.01, 6, mask=((prev_m > .5) * 255).astype(np.uint8))
        if p0 is not None and len(p0) > 12:
            p1, st, _ = cv2.calcOpticalFlowPyrLK(prev_g, g, p0, None, winSize=(25, 25), maxLevel=3)
            ok2 = st.ravel() == 1
            if ok2.sum() > 10:
                A, _ = cv2.estimateAffinePartial2D(p0[ok2], p1[ok2], method=cv2.RANSAC, ransacReprojThreshold=4)
                if A is not None and 0.8 < np.hypot(A[0, 0], A[1, 0]) < 1.25: Hacc = np.vstack([A, [0, 0, 1]]) @ Hacc
    prev_g, prev_m = g, m
    wp = lambda tex: cv2.warpAffine(tex, Hacc[:2], (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    grime, dust, spots, scr = wp(grime0), wp(dust0), wp(spots0), wp(scr0)
    hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV); h, s, v = [hsv[..., k].astype(np.float32) for k in range(3)]
    skin = (h < 25) & (s > 45) & (v > 60)
    canv = ((v <= 135) & ~skin).astype(np.uint8)
    white = cv2.GaussianBlur(((s < 60) & (v > 135)).astype(np.float32), (0, 0), 1.2) * m
    canvas = cv2.GaussianBlur(canv.astype(np.float32), (0, 0), 1.2) * m
    img = f.astype(np.float32) / 255
    # blancos: amarillentos, grises, con mugre café y raspones oscuros
    d = img * np.array([0.90, 0.95, 0.98], np.float32) * (0.97 - 0.16 * dust[..., None] ** 2)
    gm = np.clip(grime ** 1.5 * (0.3 + 1.0 * dust), 0, 1)[..., None] * 0.85
    d = d * (1 - gm * (1 - np.array([0.62, 0.72, 0.82], np.float32)))   # manchas café multiplicadas (conservan el volumen)
    d = d * (1 - 0.22 * scr[..., None])
    img = img * (1 - white[..., None]) + d * white[..., None]
    # lona: desteñida y empolvada, con raspones claros
    gray = img.mean(2, keepdims=True)
    c = img * 0.6 + gray * 0.4
    c = c * 0.9 + 0.05 + 0.07 * dust[..., None] + 0.16 * spots[..., None] * np.array([0.80, 0.86, 0.92], np.float32) + 0.12 * scr[..., None]
    c = c * (1 - 0.12 * grime[..., None])
    img = img * (1 - canvas[..., None]) + c * canvas[..., None]
    out.write(np.clip(np.nan_to_num(img) * 255, 0, 255).astype(np.uint8))
out.release(); print('frames', i + 1)
