"""Bina tekstur bumi, kulit kayu dan kad dahan daun daripada imbasan CC0 Poly Haven. Guna: python3 tekstur.py <mentah> <keluar>"""
import sys,os,random,math
from PIL import Image,ImageEnhance,ImageFilter
import numpy as np
IN,OUT=sys.argv[1:3];os.makedirs(OUT,exist_ok=True)
def pack(name,out,px=1024,npx=512,gain=1,sat=1,tint=None):
    d=Image.open(f'{IN}/t/{name}_Diffuse.jpg').convert('RGB').resize((px,px),Image.LANCZOS)
    a=np.asarray(d).astype(float)*gain
    if tint is not None:a*=np.array(tint)
    d=ImageEnhance.Color(Image.fromarray(np.clip(a,0,255).astype('uint8'))).enhance(sat)
    d.save(f'{OUT}/{out}.jpg',quality=82)
    n=np.asarray(Image.open(f'{IN}/t/{name}_nor_gl.jpg').convert('RGB').resize((npx,npx),Image.LANCZOS)).copy()
    rf=f'{IN}/t/{name}_Rough.jpg'
    n[...,2]=np.asarray(Image.open(rf).convert('L').resize((npx,npx))) if os.path.exists(rf) else 200
    Image.fromarray(n).save(f'{OUT}/{out}_n.jpg',quality=88,subsampling=0)
L=[('forest_floor',1.0,1.05,None),('brown_mud_leaves_01',.95,1,None),('brown_mud_03',.9,1,None),('coast_sand_01',1.1,.95,None),('leafy_grass',1.0,1.15,(.95,1.05,.8)),('rock_face_03',.8,.75,(.92,1,.95)),('ganges_river_pebbles',1,1,None),('red_dirt_mud_01',1,1,None)]
for i,(n,g,s,t) in enumerate(L):pack(n,f'b{i}',1024,512,g,s,t)
for n,o in(('asphalt_02','jalan'),('weathered_planks','papan'),('thatch_roof_angled','atap'),('bark_brown_02','kulit'),('palm_tree_bark','kulitpalma')):pack(n,o,512,512)
# --- kad dahan: daun sebenar disusun pada ranting ---
random.seed(7)
def atlas(m,pre,a):
    T=f'{IN}/m/{m}/textures/'
    c=Image.open(T+f'{pre}_diff_1k.jpg').convert('RGB');n=Image.open(T+f'{pre}_nor_gl_1k.jpg').convert('RGB');al=Image.open(T+a).convert('L')
    return c,n,al
def leaves(m,pre,a,min_area=2500,thin=0,xmax=9999):
    from scipy import ndimage as nd
    c,n,al=atlas(m,pre,a);M=np.asarray(al)>100;lab,k=nd.label(nd.binary_dilation(M,iterations=2));o=[]
    for i,s in enumerate(nd.find_objects(lab)):
        y,x=s;w,h=x.stop-x.start,y.stop-y.start
        if w*h<min_area or min(w,h)<thin or x.stop>xmax:continue
        b=(x.start,y.start,x.stop,y.stop);a_=Image.fromarray((np.asarray(al.crop(b))*(lab[s]==i+1)).astype('uint8'));o.append((c.crop(b),n.crop(b),a_))
    return o
isl=leaves('island_tree_02','island_tree_02_leaves','leaves_alpha.png',6000,70);pac=leaves('pachira_aquatica_01','pachira_aquatica_01_leaves','leaves_alpha.png',20000,200,960)
gr=leaves('grass_medium_02','grass_medium_02','Alpha.png',6000)
print(len(isl),len(pac),len(gr),[l[0].size for l in gr])
def put(C,N,A,leaf,x,y,ang,ln,tint,shade):
    c,n,a=leaf;w,h=c.size;s=ln/h;c,n,a=[q.resize((max(2,int(w*s)),max(2,int(h*s))),Image.LANCZOS) for q in(c,n,a)]
    w,h=c.size;D=int(2*math.hypot(w,h))+4
    def rot(q,bg):
        o=Image.new(q.mode,(D,D),bg);o.paste(q,(D//2-w//2,D//2-h));return o.rotate(ang,Image.BICUBIC,fillcolor=bg)
    a=rot(a,0);n=np.asarray(rot(n,(128,128,255))).astype(float)/127.5-1;c=np.asarray(rot(c,(40,60,20))).astype(float)
    r=math.radians(ang);nx=n[...,0]*math.cos(r)-n[...,1]*math.sin(r);ny=n[...,0]*math.sin(r)+n[...,1]*math.cos(r)
    tilt=random.uniform(-.45,.45),random.uniform(-.2,.5)
    n=np.stack([nx+tilt[0],ny+tilt[1],n[...,2]],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-6
    N_=Image.fromarray(((n+1)*127.5).clip(0,255).astype('uint8'));C_=Image.fromarray((c*np.array(tint)*shade).clip(0,255).astype('uint8'))
    p=(int(x-D/2),int(y-D/2));C.paste(C_,p,a);N.paste(N_,p,a);A.paste(255,p,a)
def card(kind,S=1024):
    C=Image.new('RGB',(S,S),(38,58,18));N=Image.new('RGB',(S,S),(128,128,255));A=Image.new('L',(S,S),0)
    from PIL import ImageDraw
    def twig(x,y,x2,y2,w):
        for q,f in((C,(70,55,38)),(A,255)):ImageDraw.Draw(q).line((x,y,x2,y2),fill=f,width=w)
    if kind in(0,1):
        set_,ln,tint=(isl,165,(.62,.98,.5)) if kind==0 else (pac,215,(.95,1.05,.8))
        items=[]
        for b in range(9 if kind==0 else 6):
            a0=-90+(b-(4 if kind==0 else 2.5))*(17 if kind==0 else 25)+random.uniform(-6,6);L_=random.uniform(.5,.7)*S;x0,y0=S/2,S*.93
            px,py=x0,y0
            for k in range(1,9 if kind==0 else 6):
                t=k/(8 if kind==0 else 5);aa=math.radians(a0+t*t*random.uniform(-14,14));x=x0+math.cos(aa)*L_*t;y=y0+math.sin(aa)*L_*t*.95
                twig(px,py,x,y,max(2,int(9*(1-t))));px,py=x,y
                for sd in(-1,1):items.append((t+random.uniform(-.1,.1),x,y,-(math.degrees(aa)+90)+sd*random.uniform(28,75)))
            items.append((1.1,px,py,-(a0+90)))
        items.sort(key=lambda q:q[0]+random.uniform(-.25,.25))
        for i,(t,x,y,an) in enumerate(items):
            sh=.55+.5*i/len(items);v=random.uniform(.85,1.12);yl=random.random()<.06
            put(C,N,A,random.choice(set_),x,y,an,ln*random.uniform(.75,1.15),tuple(np.array(tint)*v*((1.35,1.15,.8) if yl else (1,1,1))),sh)
    else: # pelepah: 2=kelapa (melengkung, halus) 3=nipah/buluh (lebar)
        n=62 if kind==2 else 30
        twig(S/2,S,S/2,S*.02,13)
        for i in range(n):
            t=i/n;y=S*(.97-.93*t);ln=S*(.47 if kind==2 else .45)*(math.sin(min(1,t*1.5+.32)*math.pi/2))*(1-.55*max(0,t-.55)/.45)
            for sd in(-1,1):
                an=sd*(-(68-38*t)+random.uniform(-4,4))
                put(C,N,A,random.choice(gr[:4]),S/2+sd*4,y,an,ln*random.uniform(.88,1.04),(.55,.86,.36) if kind==2 else (.6,.95,.42),.7+.35*random.random())
        twig(S/2,S,S/2,S*.02,9)
    # isi warna ke luar tepi supaya mip tidak gelap
    c=np.asarray(C).astype(float);a=np.asarray(A)[...,None]/255.;b,w=c*a,a.copy()
    from scipy.ndimage import uniform_filter as uf
    for r in(4,12,40):
        bb=np.stack([uf(b[...,k],2*r+1) for k in range(3)],-1);ww=uf(w[...,0],2*r+1)[...,None]
        f=np.where(w>.02,0,1);b=b+f*bb;w=w+f*ww
    c=np.where(a>.5,c,b/np.maximum(w,1e-4));return Image.merge('RGBA',(*Image.fromarray(c.clip(0,255).astype('uint8')).split(),A)),N
O=Image.new('RGBA',(2048,2048));ON=Image.new('RGB',(2048,2048))
for k in range(4):
    c,n=card(k);p=((k%2)*1024,(k//2)*1024);O.paste(c,p);ON.paste(n,p)
O.save(f'{OUT}/daun.webp',quality=84,alpha_quality=85);ON.resize((1024,1024),Image.LANCZOS).save(f'{OUT}/daun_n.webp',quality=82)
