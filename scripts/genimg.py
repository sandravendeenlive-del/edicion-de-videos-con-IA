# Genera imágenes verticales con kie.ai (nano-banana) para el reel de lives de venta
import json, os, sys, time, urllib.request, subprocess
H = {"Authorization": "Bearer " + os.environ["KIE_API_KEY"], "Content-Type": "application/json"}
STYLE = ("Cinematic editorial photograph, natural and realistic, shot on a full-frame camera with a 35mm lens, shallow depth of field, "
         "warm moody low-key lighting with soft amber practical lights, deep blacks, subtle film grain, Latin American setting, "
         "modern and premium. Vertical 9:16 composition with calm empty space in the lower third. "
         "Absolutely no text, no letters, no numbers, no logos, no watermarks, no UI text. Scene: ")
S = json.load(open(sys.argv[1]))
OUT = sys.argv[2]
only = sys.argv[3:]
os.makedirs(OUT, exist_ok=True)


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers=H)
    return json.load(urllib.request.urlopen(req))


tasks = {}
for k, v in S.items():
    if only and k not in only:
        continue
    for a in range(5):
        r = call("https://api.kie.ai/api/v1/jobs/createTask", {"model": "google/nano-banana", "input": {"prompt": STYLE + v, "output_format": "png", "image_size": "9:16"}})
        if r.get("data"):
            tasks[k] = r["data"]["taskId"]
            break
        print("reintento", k, r.get("msg"), flush=True)
        time.sleep(3 + a * 3)
    time.sleep(1)
done = {}
for _ in range(100):
    for k, t in tasks.items():
        if k in done:
            continue
        d = call(f"https://api.kie.ai/api/v1/jobs/recordInfo?taskId={t}")["data"]
        if d.get("state") == "success":
            u = json.loads(d["resultJson"])["resultUrls"][0]
            urls = json.load(open(f"{OUT}/urls.json")) if os.path.exists(f"{OUT}/urls.json") else {}
            urls[k] = u
            json.dump(urls, open(f"{OUT}/urls.json", "w"), indent=1)
            rc = subprocess.run(["curl", "-sSL", "-o", f"{OUT}/{k}.png", u]).returncode
            done[k] = "ok" if rc == 0 else "descarga pendiente"
            print(k, done[k], u, flush=True)
        elif d.get("state") == "fail":
            done[k] = "FAIL " + str(d.get("failMsg"))
            print(k, done[k], flush=True)
    if len(done) == len(tasks):
        break
    time.sleep(5)
