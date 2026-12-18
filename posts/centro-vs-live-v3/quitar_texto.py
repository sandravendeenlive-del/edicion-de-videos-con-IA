import cv2, numpy as np
a=cv2.imread('/home/user/work22/fix2.png').astype(np.float32)
o=cv2.imread('/home/user/work22/orig.jpg')
A=np.load('/home/user/work22/A2.npy'); Ai=cv2.invertAffineTransform(A)
H,W=a.shape[:2]
ow=cv2.warpAffine(o,Ai,(W,H),flags=cv2.INTER_AREA).astype(np.float32)
def lab(x): return cv2.cvtColor(np.clip(x,0,255).astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32)
la,lo=lab(a),lab(ow)
R=np.zeros((H,W),bool); R[0:560,0:190]=True; R[0:560,910:W]=True; R[500:560,:]=True
ma,sa=la[R].mean(0),la[R].std(0); mo,so=lo[R].mean(0),lo[R].std(0)
lc=(lo-mo)/so*sa+ma
owc=cv2.cvtColor(np.clip(lc,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
y=np.arange(H)[:,None].repeat(W,1).astype(np.float32)
val=cv2.warpAffine(np.full(o.shape[:2],255,np.uint8),Ai,(W,H),flags=cv2.INTER_NEAREST)
val=cv2.erode(val,np.ones((41,41),np.uint8))
val=cv2.GaussianBlur(val,(0,0),12).astype(np.float32)/255
m=(np.clip((535-y)/45,0,1)*val)[...,None]
out=a*(1-m)+owc*m
cv2.imwrite('/home/user/work22/fix2_notext.png',np.clip(out,0,255).astype(np.uint8))
cv2.imwrite('/home/user/work22/nt.jpg',cv2.resize(np.clip(out,0,255).astype(np.uint8)[0:800],None,fx=0.6,fy=0.6))
