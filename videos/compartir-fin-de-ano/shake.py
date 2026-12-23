import cv2, numpy as np, sys, json
cap=cv2.VideoCapture(sys.argv[1]); fps=cap.get(5); step=3; prev=None; i=0; rows=[]
while True:
    ok,f=cap.read()
    if not ok: break
    if i%step==0:
        g=cv2.cvtColor(cv2.resize(f,(180,320)),cv2.COLOR_BGR2GRAY).astype(np.float32)
        sharp=cv2.Laplacian(g,cv2.CV_32F).var()
        if prev is not None:
            (dx,dy),_=cv2.phaseCorrelate(prev,g); rows.append((i/fps,float(np.hypot(dx,dy)),float(sharp)))
        prev=g
    i+=1
json.dump(rows,open(sys.argv[2],'w'))
