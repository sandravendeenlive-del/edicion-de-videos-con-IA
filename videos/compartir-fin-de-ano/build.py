import subprocess, json
P='/home/user/comp/palabras.mov'; M='/home/user/comp/momentos.mov'
# (audio_src, a_in, dur, [(video_src, v_in, v_dur), ...], mode)  mode: speech|amb
S=[(M,52.0,1.3,[(M,52.0,1.3)],'amb2'),
   (M,108.6,1.3,[(M,108.6,1.3)],'amb2'),
   (M,137.6,1.3,[(M,137.6,1.3)],'amb2'),
   (M,169.0,1.3,[(M,169.0,1.3)],'amb2'),
   (M,213.1,1.3,[(M,213.1,1.3)],'amb2'),
   (M,101.0,1.3,[(M,101.0,1.3)],'amb2'),
   (P,41.95,6.3,[(M,15.0,2.6),(M,186.2,3.7)],'speech'),
   (P,9.05,8.1,[(M,44.8,4.0),(M,138.9,4.1)],'speech'),
   (P,136.45,9.2,[(M,170.5,3.0),(M,110.0,3.1),(M,196.0,3.1)],'speech'),
   (P,206.40,5.65,[(M,55.5,2.8),(M,209.0,2.85)],'speech'),
   (P,286.30,6.8,[(P,286.30,6.8)],'speech'),
   (P,395.90,3.15,[(P,395.90,3.15)],'speech'),
   (M,64.9,5.9,[(M,64.9,5.9)],'speech'),
   (M,75.2,4.05,[(M,75.2,4.05)],'speech'),
   (P,190.75,6.9,[(M,174.0,2.3),(M,190.5,2.3),(M,123.0,2.3)],'speech'),
   (M,23.0,3.2,[(M,217.0,3.2)],'speech')]
files=[]; t=0; marks=[]
for k,(A,ai,d,V,mode) in enumerate(S):
    out=f'/home/user/comp/clips/c{k:02d}.mp4'
    ins=[]; fc=[]
    for j,(vs,vi,vd) in enumerate(V):
        ins+=['-ss',str(vi),'-t',str(vd),'-i',vs]
        fc.append(f'[{j}:v]scale=1080:1920,fps=30,setsar=1,trim=duration={vd},setpts=PTS-STARTPTS[v{j}]')
    nv=len(V); ins+=['-ss',str(ai),'-t',str(d),'-i',A]
    fc.append(''.join(f'[v{j}]' for j in range(nv))+f'concat=n={nv}:v=1:a=0[v]')
    af={'speech':'highpass=f=90,loudnorm=I=-16:TP=-2','amb2':'highpass=f=80,loudnorm=I=-19:TP=-2'}.get(mode,'loudnorm=I=-24:TP=-3')
    fc.append(f'[{nv}:a]aresample=48000,aformat=channel_layouts=stereo,{af},afade=t=in:d=0.04,afade=t=out:st={d-0.06:.3f}:d=0.06,apad,atrim=duration={d}[a]')
    subprocess.run(['ffmpeg','-loglevel','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[v]','-map','[a]','-t',str(d),'-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','-c:a','pcm_s16le','-ar','48000',out.replace('.mp4','.mov')],check=True)
    files.append(out.replace('.mp4','.mov')); marks.append((round(t,2),round(d,2))); t+=d
open('/home/user/comp/clips/list.txt','w').write(''.join(f"file '{f}'\n" for f in files))
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i','/home/user/comp/clips/list.txt','-c','copy','/home/user/comp/cut.mov'],check=True)
json.dump(marks,open('/home/user/comp/marks.json','w')); print(marks, t)
