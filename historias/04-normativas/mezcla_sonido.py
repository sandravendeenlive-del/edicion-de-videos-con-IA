import numpy as np, json, subprocess, sys
SR=48000; DUR=30.0; N=int(SR*DUR)
def load(p):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2).copy()
meta={s['id']:s for s in json.load(open('/home/user/sfxkit/sounds.json'))['sounds']} if isinstance(json.load(open('/home/user/sfxkit/sounds.json')),dict) else {s['id']:s for s in json.load(open('/home/user/sfxkit/sounds.json'))}
out=np.zeros((N,2),np.float32)
# music bed
m=load('/home/user/mg/m1.wav')[:N]; m=np.pad(m,((0,N-len(m)),(0,0)))
t=np.arange(N)/SR; env=np.clip(t/0.6,0,1)*np.clip((DUR-t)/2.5,0,1)
music_gain=10**((float(sys.argv[1]) if len(sys.argv)>1 else -21 - (-14.5))/20)
#out+=m*env[:,None]*music_gain
TARGET=-15.0
def sfx(name,at,db=0,trim=None):
    s=load(f'/home/user/sfxkit/{name}.wav'); md=meta[name]
    if trim: s=s[:int(trim*SR)]; s[-int(0.08*SR):]*=np.linspace(1,0,int(0.08*SR))[:,None]
    g=10**((TARGET-md['level']['lufs']+db)/20)
    i=int((at-md['sync']['at'])*SR); out[i:i+len(s)]+=s[:N-i]*g
E=[('whoosh-medium-soft',0.6,0),('writing-marker-draw',2.0,-2,0.7),('swish-soft',3.15,-1),('pop-small-bubble',4.65,0),
 ('whoosh-medium-soft',8.85,0),('pop-medium-in',9.62,-2),('pop-medium-in',13.12,-2),('notification-failure-thud',16.62,0),('boom-hit-soft',16.62,-3),
 ('whoosh-medium-soft',20.85,0),('notification-error-soft',21.62,-1),('notification-success-pluck',23.22,-2),('pop-medium-bubble',25.1,-2),('shimmer-short-soft',25.15,-1)]
for e in E: sfx(*e)
pk=np.abs(out).max(); print('peak',pk)
out.astype(np.float32).tofile('/home/user/mg/mix.f32')
