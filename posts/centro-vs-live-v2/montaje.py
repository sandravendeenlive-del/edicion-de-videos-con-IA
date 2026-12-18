import cv2, numpy as np
o=cv2.imread('/home/user/work22/orig.jpg').astype(np.float32)
a=cv2.imread('/home/user/work22/ai.png')
A=np.load('/home/user/work22/A2.npy')
H,W=o.shape[:2]
aw=cv2.warpAffine(a,A,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT).astype(np.float32)
# color transfer (LAB, Reinhard) using static regions
def lab(x): return cv2.cvtColor(np.clip(x,0,255).astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32)
lo,la=lab(o),lab(aw)
R=np.zeros((H,W),bool); R[1050:1300,0:380]=True; R[1050:1300,1050:1450]=True; R[2000:2576,1150:1450]=True
mo,so=lo[R].mean(0),lo[R].std(0); ma,sa=la[R].mean(0),la[R].std(0)
lc=(la-ma)/sa*so+mo
awc=cv2.cvtColor(np.clip(lc,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
# crowd mask: gradient
y=np.arange(H)[:,None].repeat(W,1).astype(np.float32)
cm=np.clip((y-1210)/150,0,1)
# sandra mask from original
sm=cv2.imread('/home/user/work22/mask_orig.png',0)
b=(sm>70).astype(np.uint8)*255
b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31)))
cnts,_=cv2.findContours(b,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
f=np.zeros_like(b); cv2.drawContours(f,[max(cnts,key=cv2.contourArea)],-1,255,-1)
f=cv2.erode(f,np.ones((3,3),np.uint8))
ring=cv2.dilate(f,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(71,71)))
sf=cv2.GaussianBlur(ring,(0,0),9).astype(np.float32)/255
sf*=np.clip((y-1560)/80,0,1)
sf=np.maximum(sf,cv2.GaussianBlur(f,(0,0),1.6).astype(np.float32)/255)
hp=np.zeros((H,W),np.uint8); cv2.ellipse(hp,(445,497+895),(80,62),0,0,360,255,-1)
hp&=(255-cv2.dilate(f,np.ones((9,9),np.uint8)))
awc=cv2.inpaint(np.clip(awc,0,255).astype(np.uint8),hp,12,cv2.INPAINT_TELEA).astype(np.float32)
m=(cm*(1-sf))[...,None]
out=o*(1-m)+awc*m
y0=2430-1933
cv2.imwrite('/home/user/work22/comp.png',np.clip(out[y0:y0+1933,:],0,255).astype(np.uint8))
cv2.imwrite('/home/user/work22/comp_s.jpg',cv2.resize(np.clip(out[y0:y0+1933,:],0,255).astype(np.uint8),(725,966)))
