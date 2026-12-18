# Efectos de sonido (SFX Kit, wyzowl, CC0) para la cápsula "Así empezó todo". Sin música.
import numpy as np, json, subprocess
SR=48000; DUR=26.0; N=int(SR*DUR); K='/home/user/sfxkit'
def load(p):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2).copy()
j=json.load(open(f'{K}/sounds.json')); L=j['sounds'] if isinstance(j,dict) else j; meta={s['id']:s for s in L}
out=np.zeros((N,2),np.float32)
def sfx(name,at,db=0,trim=None):
    s=load(f'{K}/{name}.wav'); md=meta[name]
    if trim: s=s[:int(trim*SR)]; s[-int(0.08*SR):]*=np.linspace(1,0,int(0.08*SR))[:,None]
    g=10**((-15-md['level']['lufs']+db)/20); i=int((at-md['sync']['at'])*SR); out[i:i+len(s)]+=s[:N-i]*g
for e in [('whoosh-medium-soft',0.6,0),('writing-marker-draw',1.6,-3,0.6),('swish-soft',3.15,-1),('pop-small-bubble',4.75,-1),
          ('whoosh-medium-soft',9.55,0),('writing-marker-draw',11.0,-2,0.6),('pop-medium-in',11.75,-2),('swish-soft',13.2,-2),('pop-small-in',13.6,-3),('pop-medium-bubble',14.35,0),
          ('whoosh-medium-soft',17.85,0),('swish-soft',18.85,-1),('pop-medium-in',19.55,0),('pop-small-bubble',21.35,-1),('shimmer-short-soft',23.1,0)]:
    sfx(*e)
out*=10**(-1.5/20)/max(np.abs(out).max(),1e-6)*min(1,np.abs(out).max()/0.6)
out.astype(np.float32).tofile('/home/user/mg/capsula.f32'); print('peak',np.abs(out).max())
