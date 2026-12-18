import cv2, numpy as np, sys
o=cv2.imread('/home/user/work22/orig.jpg')
X0,Y0,X1,Y1=700,1170,900,1410
src=o[Y0:Y1,X0:X1]
for name,out in [('/home/user/work22/s1.png','/home/user/work22/fix1.png'),('/home/user/work22/ai.png','/home/user/work22/fix2.png')]:
    a=cv2.imread(name)
    best=None
    for s in np.arange(0.50,0.85,0.005):
        t=cv2.resize(src,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
        m=cv2.matchTemplate(a,t,cv2.TM_CCOEFF_NORMED); _,mv,_,ml=cv2.minMaxLoc(m)
        if not best or mv>best[0]: best=(mv,s,ml)
    mv,s,(x,y)=best; print(name,round(mv,3),round(s,3),x,y)
    t=cv2.resize(src,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
    h,w=t.shape[:2]
    # máscara: elipse de cabeza + cuello
    mk=np.zeros((h,w),np.uint8)
    cv2.ellipse(mk,(int(w*0.5),int(h*0.38)),(int(w*0.40),int(h*0.40)),0,0,360,255,-1)
    cv2.rectangle(mk,(int(w*0.36),int(h*0.55)),(int(w*0.64),int(h*0.86)),255,-1)
    sm=cv2.resize(cv2.imread('/home/user/work22/mask_orig.png',0)[Y0:Y1,X0:X1],(w,h))
    sm=cv2.dilate((sm>110).astype(np.uint8)*255,np.ones((3,3),np.uint8))
    mk=cv2.bitwise_and(mk,sm)
    # igualar color de la cara original a la imagen IA (suave, 60%)
    roi=a[y:y+h,x:x+w].astype(np.float32); tf=t.astype(np.float32)
    msk=mk>0
    la=cv2.cvtColor(roi.astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32); lt=cv2.cvtColor(t,cv2.COLOR_BGR2LAB).astype(np.float32)
    ma,sa=la[msk].mean(0),la[msk].std(0); mt,st=lt[msk].mean(0),lt[msk].std(0)
    k=0.6; lt2=lt+(((lt-mt)/st*sa+ma)-lt)*k
    t2=cv2.cvtColor(np.clip(lt2,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
    alpha=cv2.GaussianBlur(mk,(0,0),1.4).astype(np.float32)[...,None]/255
    res=a.copy(); res[y:y+h,x:x+w]=(roi*(1-alpha)+t2.astype(np.float32)*alpha).astype(np.uint8)
    cv2.imwrite(out,res)
    cv2.imwrite(out.replace('.png','_cmp.jpg'),cv2.resize(np.hstack([a[y-20:y+h+20,x-20:x+w+20],res[y-20:y+h+20,x-20:x+w+20]]),None,fx=2,fy=2))
