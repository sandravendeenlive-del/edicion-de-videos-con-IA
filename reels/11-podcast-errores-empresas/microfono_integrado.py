# Solo micrófono (sin repisa), integrado: tono de la escena, desenfoque de profundidad y "light wrap" de la pared
import numpy as np, sys, json
from PIL import Image, ImageFilter, ImageEnhance
W,H=1080,1920
P=json.loads(sys.argv[1]); bg=Image.open('frame.png').convert('RGB')
mi=Image.open('micro_cut.png').convert('RGBA'); mi=mi.crop(mi.getbbox())
mw=P['mw']; mi=mi.resize((mw,round(mi.height*mw/mi.width)),Image.LANCZOS).rotate(P['rot'],resample=Image.BICUBIC,expand=True)
layer=Image.new('RGBA',(W,H),(0,0,0,0)); layer.alpha_composite(mi,(P['mx'],P['my']))
x=np.asarray(layer).astype(np.float32); rgb=x[...,:3]; a=x[...,3:]/255
# tono: negro de la escena (pelo p5≈15,14,18; media≈43,40,45) y leve tinte frío
rgb=rgb*0.92+np.array([10,9,14]); rgb=rgb*np.array([0.98,0.98,1.03])
# luz de la escena: viene de la izquierda/arriba -> realce suave en ese lado
yy,xx=np.mgrid[0:H,0:W]; light=np.clip(1.0+0.18*(1-(xx/600))+0.06*(1-yy/1000),0.9,1.25)[...,None]; rgb*=light
# light wrap: los bordes toman el color de la pared desenfocada
b=np.asarray(bg.filter(ImageFilter.GaussianBlur(18))).astype(np.float32)
am=Image.fromarray((a[...,0]*255).astype(np.uint8)); inner=np.asarray(am.filter(ImageFilter.GaussianBlur(5))).astype(np.float32)[...,None]/255
wrap=np.clip((a-inner*0.98)*2.2,0,1)*P.get("wrap",0.55); rgb=rgb*(1-wrap)+b*wrap
out=Image.fromarray(np.dstack([np.clip(rgb,0,255),a*255]).astype(np.uint8),'RGBA')
# profundidad: el micrófono está más cerca de la cámara que ella
out=out.filter(ImageFilter.GaussianBlur(P.get('blur',1.4)))
out.save(P['out'])
