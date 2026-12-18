# Efectos de sonido (SFX Kit, wyzowl, CC0) para la cápsula "Así empezó todo". Sin música.
import numpy as np, json, subprocess
SR=48000; DUR=14.0; N=int(SR*DUR); K='/home/user/sfxkit'
def load(p):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2).copy()
j=json.load(open(f'{K}/sounds.json')); L=j['sounds'] if isinstance(j,dict) else j; meta={s['id']:s for s in L}
out=np.zeros((N,2),np.float32)
def sfx(name,at,db=0,trim=None):
    s=load(f'{K}/{name}.wav'); md=meta[name]
    if trim: s=s[:int(trim*SR)]; s[-int(0.08*SR):]*=np.linspace(1,0,int(0.08*SR))[:,None]
    g=10**((-15-md['level']['lufs']+db)/20); i=int((at-md['sync']['at'])*SR); out[i:i+len(s)]+=s[:N-i]*g
for e in [('whoosh-medium-soft',0.6,0),('swish-soft',1.65,-2),('pop-medium-bubble',2.5,0),('pop-small-bubble',3.3,-1),
          ('swish-soft',4.35,0),('pop-small-in',4.65,-2),('writing-marker-draw',5.0,-3,0.6),('shimmer-short-soft',6.6,-1)]:
    sfx(*e)
out*=10**(-1.5/20)/max(np.abs(out).max(),1e-6)*min(1,np.abs(out).max()/0.6)
out.astype(np.float32).tofile('/home/user/mg/capsula.f32'); print('peak',np.abs(out).max())
