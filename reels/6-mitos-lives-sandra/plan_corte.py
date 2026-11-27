# Calcula segmentos de corte por clip a partir de rangos de palabras, usando energía real del audio.
import json, subprocess, numpy as np
FPS = 30000 / 1001
SR = 16000
HOP = 0.01
# (clip, primera palabra, última palabra) en orden de montaje
PLAN = [
    ("2863", 0, 47),     # gancho + mito 1
    ("2865", 9, 74),     # mito 2 (toma limpia)
    ("2866", 1, 64),     # mito 3
    ("2866", 65, 79),    # pregunta mito 4
    ("2866", 106, 144),  # respuesta mito 4 (versión limpia)
    ("2866", 179, 243),  # mito 5 (segunda toma)
    ("2867", 0, 14),     # cierre
]
MAXGAP = 0.45   # pausas internas más largas que esto se recortan
KEEPGAP = 0.32  # duración que queda de una pausa recortada


def energy(clip):
    raw = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", f"v/{clip}.mov", "-vn", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True).stdout
    a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    h = int(SR * HOP)
    n = len(a) // h
    e = 20 * np.log10(np.sqrt((a[: n * h].reshape(n, h) ** 2).mean(1)) + 1e-9)
    return e, len(a) / SR


def speech_end(e, t, limit):
    """primer instante después de t donde hay 120 ms seguidos de silencio (< -42 dB)"""
    i = int(t / HOP)
    while i < int(limit / HOP) - 12:
        if (e[i:i + 12] < -42).all():
            return i * HOP
        i += 1
    return limit


def speech_start(e, t, limit):
    """último instante antes de t con 120 ms de silencio previo"""
    i = int(t / HOP)
    while i > int(limit / HOP) + 12:
        if (e[i - 12:i] < -42).all():
            return i * HOP
        i -= 1
    return limit


def quietest(e, a, b):
    ia, ib = int(a / HOP), max(int(a / HOP) + 1, int(b / HOP))
    return (ia + int(np.argmin(e[ia:ib]))) * HOP


snap = lambda t: round(t * FPS) / FPS
out = {}
cache = {}
for clip, i0, i1 in PLAN:
    if clip not in cache:
        cache[clip] = energy(clip)
    e, dur = cache[clip]
    W = json.load(open(f"t/{clip}.json"))
    s = lambda k: W[k]["start"] / 1000
    en = lambda k: W[k]["end"] / 1000
    # borde inicial
    prev_end = en(i0 - 1) if i0 > 0 else 0.0
    st = speech_start(e, s(i0) + 0.08, prev_end)
    a = max(prev_end, st - 0.12)
    a = quietest(e, max(prev_end, a - 0.06), a + 0.02) if a > prev_end else a
    # borde final
    nxt = s(i1 + 1) if i1 + 1 < len(W) else dur
    se = speech_end(e, en(i1) - 0.1, nxt)
    b = min(nxt, se + 0.18, dur)
    segs = []
    cur = a
    # recortar pausas internas largas
    for k in range(i0, i1):
        g0 = speech_end(e, en(k) - 0.1, s(k + 1))
        g1 = speech_start(e, s(k + 1) + 0.08, g0)
        if g1 - g0 > MAXGAP:
            mid_a = g0 + KEEPGAP / 2
            mid_b = g1 - KEEPGAP / 2
            segs.append([cur, mid_a])
            cur = mid_b
    segs.append([cur, b])
    segs = [[snap(x), snap(y)] for x, y in segs if y - x > 0.05]
    out.setdefault(clip, []).append({"words": [i0, i1], "segs": segs})
    print(clip, i0, i1, f"{a:.2f}-{b:.2f}", "cortes internos:", len(segs) - 1, "dur %.2f" % sum(y - x for x, y in segs))
json.dump(out, open("plan.json", "w"), indent=1)
print("total %.1f s" % sum(y - x for c in out.values() for blk in c for x, y in blk["segs"]))
