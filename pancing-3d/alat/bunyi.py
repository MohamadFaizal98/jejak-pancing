"""Membina aset/bunyi/bunyi.wav dan bunyi.json: bunyi langkah, memancing dan drag.
Sumber: pakej npm game-sound-effects 0.2.6 (CC0: Kenney, OpenGameArt). Guna: python3 bunyi.py <folder package/public/sounds>"""
import sys,os,json,subprocess,wave,numpy as np
SR=32000;A=sys.argv[1];K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','aset','bunyi');R=np.random.default_rng(7)
def muat(n,laju=1.):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{A}/{n}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').astype(float)
    return ubah(x,laju)
def ubah(x,l): n=int(len(x)/l);return np.interp(np.arange(n)*l,np.arange(len(x)),x)
def tapis(x,lo=0,hi=1e9,c=.25): # penapis licin dalam domain frekuensi
    n=len(x)+2048;F=np.fft.rfft(x,n);f=np.fft.rfftfreq(n,1/SR)+1e-6;g=1/(1+(lo/f)**6)**.5 if lo else 1;h=1/(1+(f/hi)**6)**.5;return np.fft.irfft(F*g*h,n)[:len(x)]
def desis(d,lo,hi): return norm(tapis(R.standard_normal(int(d*SR)),lo,hi))
def norm(x,p=1.): return x*p/(np.abs(x).max()+1e-9)
def camp(d,*L): # (isyarat, masa mula, kuat)
    o=np.zeros(int(d*SR))
    for x,t,g in L:
        i=int(t*SR);n=min(len(x),len(o)-i)
        if n>0:o[i:i+n]+=x[:n]*g
    return o
def sampul(d,a,r,h=0): # serang, tahan, reda eksponen
    t=np.arange(int(d*SR))/SR;return np.clip(t/a,0,1)*np.where(t<a+h,1,np.exp(-(t-a-h)/r))
def butir(d,n,lo,hi,puncak=.03,lebar=.05,r=(.0015,.006)): # butiran kerikil / daun: banyak letusan kecil
    o=np.zeros(int(d*SR))
    for _ in range(n):
        t=max(0,R.gamma(2.,lebar/2)+puncak-.02);k=R.uniform(*r);L=int(k*6*SR);x=desis(k*6,R.uniform(lo,hi*.6),hi)*np.exp(-np.arange(L)/SR/k)[:int(k*6*SR)];i=int(t*SR)
        if i+len(x)<len(o):o[i:i+len(x)]+=x*R.uniform(.25,1)**1.6
    return norm(o)
def dentum(f0,f1,d,r): t=np.arange(int(d*SR))/SR;f=f1+(f0-f1)*np.exp(-t/.018);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/r)*np.clip(t/.002,0,1)
def ragam(F,d): # gema kayu / logam: (frekuensi, reda, kuat)
    t=np.arange(int(d*SR))/SR;return norm(sum(g*np.sin(2*np.pi*f*t+R.uniform(0,6))*np.exp(-t/r) for f,r,g in F))
def bloop(f0,f1,d): t=np.arange(int(d*SR))/SR;f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*np.clip(t/d,0,1))**.7*np.exp(-t/d*1.2)
B={}
def letak(nama,x,kuat=.2,gelung=False):
    x=tapis(x,70) if not gelung else x;y=tapis(x,350);n=int(.05*SR);e=np.sqrt(np.convolve(y*y,np.ones(n)/n,'same').max());x=x*kuat/(e+1e-9);x=np.tanh(x*1.1)/1.1
    if not gelung: m=int(.012*SR);x[-m:]*=np.linspace(1,0,m);x[:32]*=np.linspace(0,1,32)
    B.setdefault(nama,[]).append((x,gelung))
# ---------- langkah: tumit, kemudian hujung kaki
fk=[muat(f'rpg-audio/footstep0{i}') for i in range(10)];fg=[muat(f'impact-sounds/footstep_grass_00{i}') for i in range(5)];fs=[muat(f'impact-sounds/footstep_snow_00{i}') for i in range(5)];fc=[muat(f'impact-sounds/footstep_concrete_00{i}') for i in range(5)];fw=[muat(f'impact-sounds/footstep_wood_00{i}') for i in range(5)];wl=[muat(f'impact-sounds/impactWood_light_00{i}') for i in range(5)];dn=[muat(f'opengameart/leaves-{i}') for i in range(1,6)]
for i in range(6):
    u=R.uniform(.9,1.1);tk=R.uniform(.075,.10)
    letak('tanah',camp(.42,(norm(ubah(fk[i],u)),0,.75),(dentum(150,75,.12,.03),0,.35),(butir(.34,34,1300,6500,.02,.06),0,.5),(butir(.25,20,1800,8000,.02,.05),tk,.38)))
    letak('rumput',camp(.46,(norm(ubah(fg[i%5],u)),0,.6),(desis(.34,900,4200)*sampul(.34,.03,.055),0,.32),(desis(.26,1500,6000)*sampul(.26,.02,.05),tk,.26),(butir(.3,10,2000,7000),0,.2)),.17)
    q=dn[i%5];s=int(R.uniform(0,max(1,len(q)-.42*SR)));q=q[s:s+int(.4*SR)]
    letak('daun',camp(.48,(norm(ubah(fg[(i+2)%5],u)),0,.55),(norm(tapis(q,500,7500))*sampul(len(q)/SR,.015,.09,.05)[:len(q)],0,.42),(butir(.4,26,1600,7500,.03,.09,(.001,.004)),0,.55)),.19)
    letak('pasir',camp(.42,(norm(ubah(fs[i%5],u)),0,.55),(desis(.3,500,3200)*sampul(.3,.035,.05),0,.42),(butir(.3,50,1800,6000,.03,.07,(.001,.003)),0,.3)),.15)
    letak('jalan',camp(.32,(norm(ubah(fc[i%5],u)),0,.6),(norm(ubah(fk[(i+4)%10],1.12*u)),0,.5),(desis(.05,900,5200)*sampul(.05,.0015,.010),0,.55),(desis(.09,1400,5500)*sampul(.09,.012,.022),tk,.26),(butir(.2,9,2000,7000),.02,.2)),.19)
    p=R.uniform(.92,1.1);letak('papan',camp(.42,(norm(ubah(fw[i%5],u)),0,.55),(norm(ubah(wl[i%5],1.15*u)),0,.65),(ragam([(310*p,.045,1),(545*p,.035,.8),(880*p,.025,.55),(1420*p,.014,.4),(2150*p,.008,.25)],.3),0,.55),(norm(ubah(wl[(i+2)%5],1.5*u)),tk,.28),(desis(.04,1200,5000)*sampul(.04,.001,.007),0,.35)),.2)
cr=[tapis(muat(f'rpg-audio/creak{i}'),300,5000) for i in(1,2,3)]
for x in cr: letak('keriut',ubah(x,.72),.09)
sp={i:muat(f'opengameart/splash-{i}') for i in range(1,6)};sw=muat('opengameart/swim-1');bb={i:muat(f'opengameart/bubbles-{i}') for i in(2,3,5)}
for i in range(5):
    u=R.uniform(.85,1.2);letak('kocak',camp(.62,(norm(tapis(ubah(sp[[2,5,1,2,5][i]],u),250,6500))[:int(.5*SR)],0,.5),(bloop(R.uniform(260,340),R.uniform(520,760),.11),.10,.35),(bloop(R.uniform(380,480),R.uniform(800,1000),.07),.21,.22),(dentum(170,90,.12,.04),0,.4)),.17)
for u in(.8,.95,1.1): letak('renang',tapis(ubah(sw,u),200,5000),.13)
# ---------- memancing
wh=muat('opengameart/whoosh-4');sl=muat('rpg-audio/metalLatch');lv=[muat(f'opengameart/lever-{i}') for i in(1,2)];kl=muat('rpg-audio/metalClick')
def ayun(d,f,k): # libasan joran: jalur bunyi naik kemudian turun
    n=int(d*SR);t=np.arange(n)/n;o=np.zeros(n);x=R.standard_normal(n)
    for c,w in((f*.55,.35),(f*.8,.7),(f,1),(f*1.35,.7),(f*1.8,.35)): o+=norm(tapis(x,c*.9,c*1.1))*w*np.exp(-((t-.34-.16*(c/f-1))/.13)**2)
    return norm(o)*k
for f in(1150,1300,1000): letak('ayun',camp(.6,(ayun(.42,f,1),0,1),(norm(ubah(wh,1.6)),.03,.25)),.2)
letak('bail',camp(.3,(norm(sl),0,.7),(norm(ubah(lv[0],1.2)),.05,.45)),.16);letak('siapjoran',camp(.6,(norm(muat('rpg-audio/handleSmallLeather2')),0,.7),(norm(ubah(sl,1.1)),.26,.4)),.13)
for u in(1.,1.2,.85): letak('plop',camp(.55,(norm(ubah(sp[4],u)),0,.55),(bloop(330*u,980*u,.075),.035,.8),(bloop(520*u,1250*u,.05),.13,.35),(norm(tapis(ubah(sp[2],1.3*u),900,7000))[:int(.4*SR)],0,.28)),.2)
for i,u in((1,.8),(5,.8),(2,.72)): letak('cebur',camp(.95,(norm(ubah(sp[i],u)),0,.8),(dentum(190,80,.2,.06),.02,.5),(bloop(240,560,.14),.12,.4),(bloop(330,720,.10),.25,.25)),.22)
z=sp[3];letak('jatuhair',camp(1.3,(norm(z[int(1.05*SR):]),0,.9),(dentum(150,60,.28,.09),.04,.7),(norm(ubah(sp[1],.7)),.02,.6)),.25)
for i,u in((1,1.),(5,1.),(2,.95),(1,1.25)): letak('libas',camp(.6,(norm(tapis(ubah(sp[i],u),300,8000)),0,.8),(norm(ubah(sp[4],1.1*u)),.09,.35)),.2)
for f in(420,520,470): letak('cuit',camp(.26,(ragam([(f*1.9,.018,1),(f*3.1,.010,.5),(f*5.3,.006,.35)],.12),0,.6),(bloop(f*.8,f*1.9,.055),.04,.7),(bloop(f,f*2.3,.04),.12,.35)),.15)
for u in(1.,.88): letak('sambar',camp(.8,(norm(ubah(sp[5],u)),0,.75),(bloop(210*u,470*u,.16),.02,.9),(dentum(210,75,.18,.05),.01,.7),(norm(ubah(bb[2],u)),.18,.35)),.24)
for f in(1700,1950):
    t=np.arange(int(.22*SR))/SR;tw=np.sin(2*np.pi*(430*t+38*np.exp(-t/.05)*np.sin(2*np.pi*27*t)))*np.exp(-t/.05);letak('rentap',camp(.4,(ayun(.24,f,1),0,.9),(tw,.09,.35),(ragam([(2900,.008,1),(4600,.005,.6)],.06),.09,.5)),.22)
letak('putus',camp(.7,(norm(muat('opengameart/whip-1')),0,.8),(ragam([(1900,.03,1),(2870,.022,.7),(4300,.012,.6)],.2),.05,.4),(ayun(.3,2300,1),.08,.4)),.28)
sq=[muat(f'opengameart/squish-{i}') for i in(1,3,5)];sla=muat('opengameart/slap-1')
for i in range(3): letak('gelepar',camp(.34,(norm(ubah(sla,[1.,1.18,.9][i])),0,.75),(norm(sq[i]),.03,.4),(dentum(190,95,.1,.03),0,.4)),.17)
letak('siapgulung',camp(.35,(norm(kl[int(.2*SR):]),0,.6),(norm(ubah(lv[1],1.1)),.04,.4)),.13)
# ---------- gelung lancar (dibina bulat supaya tiada sambungan)
def bulat(d,L):
    n=int(d*SR);o=np.zeros(n)
    for x,t,g in L: np.add.at(o,(int(t*SR)+np.arange(len(x)))%n,x*g)
    return o
def desisB(d,lo,hi,s=1): # desis berkala
    n=int(d*SR);f=np.fft.rfftfreq(n,1/SR);g=np.exp(-(np.log((f+1)/np.sqrt(lo*hi))/np.log(np.sqrt(hi/lo)))**2);return norm(np.fft.irfft(g*np.exp(2j*np.pi*R.random(len(f))),n))
def tik(p,k=1): # satu ketikan roda gigi drag: klik keras dan gema gelendong
    return camp(.045,(desis(.004,2200,9000)*sampul(.004,.0002,.0009),0,.75),(ragam([(1480*p,.007,.55),(2380*p,.006,.9),(3650*p,.0045,1),(5300*p,.003,.6),(7400*p,.002,.3)],.04),0,.8*k),(norm(ubah(lv[0],1.7))[:int(.03*SR)],0,.18))
N=52;D=[(tik(R.uniform(.97,1.03)*(1+.012*np.sin(i/N*4*np.pi))),(i+R.uniform(-.05,.05))/N,(.8+.2*np.sin(i/N*4*np.pi))*R.uniform(.78,1.05)) for i in range(N)]
letak('drag',bulat(1.,D)+desisB(1.,1800,5200)*.05,.2,True)
for i in range(4): letak('tikdrag',camp(.07,(tik(R.uniform(.95,1.05)),0,1)),.10)
n=int(1.5*SR);t=np.arange(n)/SR;gigi=.55+.45*np.abs(np.sin(2*np.pi*22*t));pus=.72+.28*np.sin(2*np.pi*2*t);G=[(ragam([(1900*q,.004,1),(3100*q,.003,.7)],.02),(i+R.uniform(-.06,.06))*1.5/27,.20*R.uniform(.5,1)) for i,q in((i,R.uniform(.95,1.05)) for i in range(27))]
letak('gulung',(desisB(1.5,700,2600)*.5*gigi+desisB(1.5,2600,5200)*.22*gigi)*pus+bulat(1.5,G),.13,True)
n=int(1.*SR);t=np.arange(n)/SR;letak('talikeluar',desisB(1.,2600,6800)*(.45+.55*np.abs(np.sin(2*np.pi*19*t))**1.5)+desisB(1.,900,2200)*.25,.13,True)
n=int(2.*SR);t=np.arange(n)/SR;letak('tegang',(np.sin(2*np.pi*620*t+2.2*np.sin(2*np.pi*5.5*t))*.5+np.sin(2*np.pi*930*t+3*np.sin(2*np.pi*4*t))*.3)*(.7+.3*np.sin(2*np.pi*3*t))+desisB(2.,1100,2100)*.45,.10,True)
# ---------- tulis
o=[];peta={};i=0;j=np.zeros(int(.03*SR))
for k,L in B.items():
    for x,g in L: peta.setdefault(k,{'g':int(g),'l':[]})['l'].append([i,len(x)]);o+=[x,j];i+=len(x)+len(j)
y=np.concatenate(o);os.makedirs(K,exist_ok=True);w=wave.open(f'{K}/bunyi.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes());w.close();json.dump({'sr':SR,'b':peta},open(f'{K}/bunyi.json','w'),separators=(',',':'))
print(len(y)/SR,'s',os.path.getsize(f'{K}/bunyi.wav')//1024,'KB',{k:len(v['l']) for k,v in peta.items()})
if len(sys.argv)>2: # semakan: tenaga yang sampai di pembesar suara telefon
    for k,L in B.items():
        r=[]
        for x,g in L[:3]:
            S=np.abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/SR);r.append(f"{len(x)/SR:.2f}s puncak {np.abs(x).max():.2f} >400Hz {S[f>400].sum()/S.sum()*100:.0f}% pusat {(S*f).sum()/S.sum():.0f}")
        print(f'{k:11s}',' | '.join(r))
