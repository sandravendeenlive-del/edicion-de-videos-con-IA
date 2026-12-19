import onnxruntime as o, numpy as np, cv2, sys, time
s=o.InferenceSession('esrgan.onnx',providers=['CPUExecutionProvider'])
im=cv2.imread(sys.argv[1])[:,:,::-1].astype(np.float32)/255; H,W,_=im.shape
T,P=64,8; S=T-2*P
pad=np.pad(im,((P,P+T),(P,P+T),(0,0)),mode='reflect')
out=np.zeros((H*4,W*4,3),np.float32)
t0=time.time(); batch=[];pos=[]
def run():
    x=np.stack(batch).transpose(0,3,1,2)
    ys=[s.run(None,{'input.1':x[i:i+1]})[0][0] for i in range(len(x))]
    for (yy,xx),y in zip(pos,ys):
        y=y.transpose(1,2,0)[P*4:(P+S)*4,P*4:(P+S)*4]
        h=min(S*4,H*4-yy*4); w=min(S*4,W*4-xx*4); out[yy*4:yy*4+h,xx*4:xx*4+w]=y[:h,:w]
for yy in range(0,H,S):
    for xx in range(0,W,S):
        batch.append(pad[yy:yy+T,xx:xx+T]); pos.append((yy,xx))
        if len(batch)==64: run(); batch=[];pos=[]
if batch: run()
cv2.imwrite(sys.argv[2],(np.clip(out,0,1)*255+.5).astype(np.uint8)[:,:,::-1]); print(out.shape,time.time()-t0)
