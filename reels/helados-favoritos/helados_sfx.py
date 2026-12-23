# Efectos de sonido (SFX Kit, wyzowl, CC0) para la cápsula "Así empezó todo". Sin música.
import numpy as np, json, subprocess
SR=48000; DUR=35.5; N=int(SR*DUR); K='/home/user/sfxkit'
def load(p):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2).copy()
j=json.load(open(f'{K}/sounds.json')); L=j['sounds'] if isinstance(j,dict) else j; meta={s['id']:s for s in L}
out=np.zeros((N,2),np.float32)
def sfx(name,at,db=0,trim=None):
    s=load(f'{K}/{name}.wav'); md=meta[name]
    if trim: s=s[:int(trim*SR)]; s[-int(0.08*SR):]*=np.linspace(1,0,int(0.08*SR))[:,None]
    g=10**((-15-md['level']['lufs']+db)/20); i=int((at-md['sync']['at'])*SR); out[i:i+len(s)]+=s[:N-i]*g
for e in [('pop-medium-bubble',0.3,-6),('pop-small-bubble',2.3,-6),('pop-medium-bubble',4.65,-5),('pop-medium-bubble',12.45,-5),('pop-medium-bubble',20.7,-5),('shimmer-short-soft',20.95,-8),('pop-medium-bubble',26.9,-5),('pop-small-bubble',28.7,-6),('pop-small-bubble',30.7,-6),('pop-medium-in',31.05,-7)]:
    sfx(*e)

out.astype(np.float32).tofile('/home/user/mg/helados.f32'); print('peak',np.abs(out).max())
