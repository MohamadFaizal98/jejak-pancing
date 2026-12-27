# warna semula tekstur Female_Adult_06 (Rocketbox, MIT) kepada busana hitam
import numpy as np;from PIL import Image,ImageFilter
D='raw/av/'
def lum(a):return a@np.array([.3,.59,.11])
def kain(L,asas,kontras,tinta):
    m=np.median(L);r=np.clip((L-m)/max(m,1e-3),-1,1);v=asas*(1+kontras*r);return np.clip(v[...,None]*np.array(tinta),0,1)
b=np.asarray(Image.open(D+'f202_body_color.tga').convert('RGB').resize((1024,1024),Image.LANCZOS)).astype(float)/255
R,G,B=b[...,0],b[...,1],b[...,2];Y,X=np.mgrid[0:1024,0:1024]/1024*600
zaitun=((R-B)>.045)&(np.abs(R-G)<.085)&~((Y<165)&((X<190)|(X>405)))
m=Image.fromarray((zaitun*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1));m=np.asarray(m)/255.
kulit_kasut=(Y<165)&((X<190)|(X>405));m=np.where(kulit_kasut,0,1.)*np.where(b.sum(2)<.02,0,1)
L=lum(b);seluar=(Y>368)&((X<195)|(X>404));k=kain(L,.105,2.2,(1,1,1.05));s=kain(np.where(seluar,L,np.median(L[seluar])),.060,1.5,(1,1,1.08));k=np.where(seluar[...,None],s,k)
# garis emas asal di tepi: samakan dengan kain
emas=(L>np.asarray(Image.fromarray((L*255).astype('uint8')).filter(ImageFilter.GaussianBlur(14)))/255.+.07)&~kulit_kasut;k[emas]=.10
# pergelangan berjalur
for x0,x1 in((30,62),(538,570)):
    q=(X>x0)&(X<x1)&(Y>222)&(Y<368);rb=.5+.5*np.cos(Y*2*np.pi/3.1);k=np.where(q[...,None],(.05+.10*rb)[...,None]*np.array([1,1,1.05]),k)
o=b*(1-m[...,None])+k*m[...,None];Image.fromarray((np.clip(o,0,1)*255).astype('uint8')).save(D+'p3_body_color.webp',quality=92)
h=np.asarray(Image.open(D+'f202_head_color.tga').convert('RGB').resize((1024,1024),Image.LANCZOS)).astype(float)/255
sat=h.max(2)-h.min(2);L=lum(h);kn=(sat<.10)&(L>.28);mata=((X-157)**2+(Y-559)**2<42**2);mulut=(X<66)&(Y>400)|(X<125)&(Y>400)&((sat>.06)|(L<.5));kn&=~mata&~mulut&~((X>200)&(X<405)&(Y>120)&(Y<270))
kn=np.asarray(Image.fromarray((kn*255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(.8)))/255.
w=np.clip((L-.45)/.5,0,1);t=(.028+.20*w**2.1)[...,None]*np.array([1,1,1.06])
kulit=h.copy();muka=(kn<.5)&~mata&~mulut&(Y>60)&(Y<375)
lembut=np.asarray(Image.fromarray((h*255).astype('uint8')).filter(ImageFilter.GaussianBlur(3.2))).astype(float)/255
# haluskan kulit sahaja; mata, kening, bibir dan lubang hidung kekal tajam
tj=((Y>140)&(Y<185)&(X>235)&(X<365))|((Y>228)&(Y<260)&(X>265)&(X<340))|((Y>205)&(Y<222)&(X>280)&(X<320));tj=np.asarray(Image.fromarray((tj*255).astype('uint8')).filter(ImageFilter.GaussianBlur(5)))/255.
a=(muka*.8*(1-tj))[...,None];kulit=h*(1-a)+lembut*a;kulit=np.where(muka[...,None],np.clip(kulit*np.array([1.06,1.05,1.06])+.015,0,1),kulit)
def bulat(x,y,rx,ry):return np.clip(1.6-1.6*np.sqrt(((X-x)/rx)**2+((Y-y)/ry)**2),0,1)
pipi=np.maximum(bulat(262,205,24,17),bulat(337,205,24,17))[...,None]*.16;kulit=kulit*(1-pipi)+np.array([.93,.50,.45])*pipi
bibir=(np.clip((kulit[...,0]-kulit[...,1]-.19)*9,0,1)*bulat(300,244,38,18)*1.0)[...,None]*.55;kulit=kulit*(1-bibir)+kulit*np.array([.98,.70,.74])*bibir
# kening dan celak lebih jelas
kg=((Y>136)&(Y<158)&(X>228)&(X<372));mt=np.maximum(bulat(259,169,26,15),bulat(341,169,26,15))>0
gl=np.clip((.52-lum(kulit))*3.2,0,1)*(kg|mt)*((kulit[...,0]-kulit[...,1])<.24);kulit=kulit*(1-gl[...,None]*.62)
o=kulit*(1-kn[...,None])+t*kn[...,None];Image.fromarray((np.clip(o,0,1)*255).astype('uint8')).save(D+'p3_head_color.webp',quality=93)
for n in('body','head'):Image.open(D+f'f202_{n}_normal.tga').convert('RGB').resize((512,512),Image.LANCZOS).save(D+f'p3_{n}_normal.webp',quality=88)
q=Image.open(D+'f202_opacity_color.tga').convert('RGBA');a=np.asarray(q).copy();yy,xx=np.mgrid[0:a.shape[0],0:a.shape[1]];a[...,3]=np.where((xx>1300)&(yy<228),a[...,3],0);Image.fromarray(a).resize((1024,256),Image.LANCZOS).save(D+'p3_opacity_color.webp',quality=90)
