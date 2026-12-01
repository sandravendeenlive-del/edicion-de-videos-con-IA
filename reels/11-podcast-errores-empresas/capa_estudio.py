# Capa fija 1080x1920: repisa en la pared izquierda (perspectiva suave, sombra, brillo de la lámpara) + micrófono en brazo
import numpy as np, sys, json
from PIL import Image, ImageFilter, ImageEnhance, ImageDraw
W,H=1080,1920
P=json.loads(sys.argv[1]) if len(sys.argv)>1 else {}
def grade(im, lift=8, warm=1.02, sat=0.95, bright=1.0):
    r,g,b,a=im.split(); rgb=Image.merge('RGB',(r,g,b))
    rgb=ImageEnhance.Color(rgb).enhance(sat); rgb=ImageEnhance.Brightness(rgb).enhance(bright)
    x=np.asarray(rgb).astype(float); x=x*(1-lift/255)+lift; x[...,0]*=warm; x[...,2]/=warm
    return Image.merge('RGBA',(*Image.fromarray(np.clip(x,0,255).astype('uint8')).split(),a))
layer=Image.new('RGBA',(W,H),(0,0,0,0))
# --- repisa ---
sh=Image.open('repisa_cut.png').convert('RGBA'); sh=sh.crop(sh.getbbox())
sw=P.get('sw',520); sh=sh.resize((sw,round(sh.height*sw/sh.width)),Image.LANCZOS)
sh=grade(sh,lift=10,bright=0.97)
# perspectiva: el extremo derecho (hacia la esquina) un poco más pequeño
k=P.get('persp',0.88); w,h=sh.size
coeffs=None
from PIL import ImageTransform
src=[(0,0),(w,0),(w,h),(0,h)]
dst=[(0,0),(w,h*(1-k)/2),(w,h-h*(1-k)/2),(0,h)]
def find_coeffs(pa, pb):
    A=[];B=[]
    for (x,y),(X,Y) in zip(pa,pb):
        A.append([X,Y,1,0,0,0,-x*X,-x*Y]); A.append([0,0,0,X,Y,1,-y*X,-y*Y]); B+= [x,y]
    return np.linalg.solve(np.array(A,float),np.array(B,float)).tolist()
sh=sh.transform((w,h),Image.PERSPECTIVE,find_coeffs(src,dst),Image.BICUBIC)
sx,sy=P.get('sx',40),P.get('sy',300)
# sombra suave en la pared
sa=sh.split()[3].filter(ImageFilter.GaussianBlur(10)).point(lambda v:int(v*0.35))
shadow=Image.new('RGBA',sh.size,(40,35,30,255)); shadow.putalpha(sa)
layer.alpha_composite(shadow,(sx+6,sy+14))
# brillo cálido de la lámpara sobre la pared
lx,ly=P.get('lx',sx+int(sw*0.41)),P.get('ly',sy+int(h*0.28))
gl=Image.new('L',(W,H),0); ImageDraw.Draw(gl).ellipse([lx-170,ly-150,lx+170,ly+150],fill=110); gl=gl.filter(ImageFilter.GaussianBlur(70))
glow=Image.new('RGBA',(W,H),(255,196,130,255)); glow.putalpha(gl.point(lambda v:int(v*P.get('glow',0.55))))
layer.alpha_composite(glow)
layer.alpha_composite(sh,(sx,sy))
# --- micrófono en brazo ---
mi=Image.open('micro_cut.png').convert('RGBA'); mi=mi.crop(mi.getbbox())
mw=P.get('mw',560); mi=mi.resize((mw,round(mi.height*mw/mi.width)),Image.LANCZOS)
mi=mi.rotate(P.get('rot',-22),resample=Image.BICUBIC,expand=True)
mi=grade(mi,lift=14,bright=1.0).filter(ImageFilter.GaussianBlur(0.5))
layer.alpha_composite(mi,(P.get('mx',-120),P.get('my',420)))
layer.save('layer.png'); print('ok', mi.size)
