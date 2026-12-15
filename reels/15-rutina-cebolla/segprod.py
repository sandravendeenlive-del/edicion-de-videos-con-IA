"""Segmenta los productos (frascos) en un rango de tiempo del video: CLIPSeg (texto) -> puntos -> SlimSAM.
uso: python3 segprod.py video.mp4 t0 t1 outdir "a bottle;a jar"
Guarda máscaras PNG (1080x1920, L) por frame: outdir/m_<frame>.png  (frame = índice global a 30 fps)"""
import sys, os, json
import numpy as np, cv2, onnxruntime as ort
from tokenizers import Tokenizer

M = '/home/user/work16/models/'
video, t0, t1, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
prompts = sys.argv[5].split(';') if len(sys.argv) > 5 else ['a bottle', 'a jar']
os.makedirs(out, exist_ok=True)
so = ort.SessionOptions(); so.intra_op_num_threads = os.cpu_count()
clip = ort.InferenceSession(M + 'clipseg_model_quantized.onnx', so, providers=['CPUExecutionProvider'])
enc = ort.InferenceSession(M + 'slimsam_vision_encoder_quantized.onnx', so, providers=['CPUExecutionProvider'])
dec = ort.InferenceSession(M + 'slimsam_prompt_encoder_mask_decoder_quantized.onnx', so, providers=['CPUExecutionProvider'])
tok = Tokenizer.from_file(M + 'clipseg_tokenizer.json')
encs = [tok.encode(p).ids for p in prompts]
L = max(len(e) for e in encs)
ids = np.array([e + [49407] * (L - len(e)) for e in encs], dtype=np.int64)
am = np.array([[1] * len(e) + [0] * (L - len(e)) for e in encs], dtype=np.int64)

def clipseg(rgb):
    x = cv2.resize(rgb, (352, 352), interpolation=cv2.INTER_CUBIC).astype(np.float32) / 255
    x = (x - [0.48145466, 0.4578275, 0.40821073]) / [0.26862954, 0.26130258, 0.27577711]
    x = x.transpose(2, 0, 1)[None].astype(np.float32)
    x = np.repeat(x, len(prompts), 0)
    lg = clip.run(None, {'input_ids': ids, 'pixel_values': x, 'attention_mask': am})[0]
    return 1 / (1 + np.exp(-lg.max(0)))  # 352x352

def sam(rgb, pts, comps):
    h, w = rgb.shape[:2]; s = 1024 / max(h, w)
    nh, nw = int(round(h * s)), int(round(w * s))
    x = cv2.resize(rgb, (nw, nh)).astype(np.float32)
    x = (x - [123.675, 116.28, 103.53]) / [58.395, 57.12, 57.375]
    pad = np.zeros((1024, 1024, 3), np.float32); pad[:nh, :nw] = x
    emb, pos = enc.run(None, {'pixel_values': pad.transpose(2, 0, 1)[None].astype(np.float32)})
    masks = []
    for group, comp in zip(pts, comps):  # cada producto: lista de puntos (x,y) en coords originales
        p = np.array([[[[px * s, py * s] for px, py in group]]], np.float32)
        lab = np.ones((1, 1, len(group)), np.int64)
        iou, pm = dec.run(None, {'input_points': p, 'input_labels': lab, 'image_embeddings': emb, 'image_positional_embeddings': pos})
        best, bm = -1, None
        for j in range(3):
            m = cv2.resize(cv2.resize(pm[0, 0, j], (1024, 1024))[:nh, :nw], (w, h)) > 0
            inter = (m & comp).sum(); uni = (m | comp).sum() + 1
            sc = inter / uni
            if sc > best: best, bm = sc, m
        # recorta a la zona del componente (con margen) para no tomar fondo
        ys, xs = np.nonzero(comp); mg = 60
        box = np.zeros_like(bm); box[max(0, ys.min() - mg):ys.max() + mg, max(0, xs.min() - mg):xs.max() + mg] = True
        masks.append((bm & box).astype(np.float32) * (1 if best > 0.35 else 0))
    return masks

f0, f1 = int(round(t0 * 30)), int(round(t1 * 30))
cap = cv2.VideoCapture(video); cap.set(cv2.CAP_PROP_POS_FRAMES, f0)
for fi in range(f0, f1):
    ok, bgr = cap.read()
    if not ok: break
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB); h, w = rgb.shape[:2]
    prob = cv2.resize(clipseg(rgb), (w, h))
    bin_ = (prob > 0.35).astype(np.uint8)
    n, lab, st, cen = cv2.connectedComponentsWithStats(bin_)
    groups = []; comps = []
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] < 0.006 * w * h: continue
        comp = (lab == i).astype(np.uint8)
        dt = cv2.distanceTransform(comp, cv2.DIST_L2, 5)
        y, x = np.unravel_index(np.argmax(dt), dt.shape)
        pts = [(x, y)]
        # dos puntos más, arriba y abajo del eje principal del componente
        ys, xs = np.nonzero(comp)
        for q in (0.25, 0.75):
            yy = int(np.quantile(ys, q)); row = np.nonzero(comp[yy])[0]
            if len(row): pts.append((int(row.mean()), yy))
        groups.append(pts); comps.append(comp.astype(bool))
    full = np.zeros((h, w), np.float32)
    if groups:
        for m in sam(rgb, groups, comps):
            full = np.maximum(full, m)
    cv2.imwrite(f'{out}/m_{fi:05d}.png', ((full > 0) * 255).astype(np.uint8))
    print(fi, len(groups), flush=True)
