import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
S=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/';SR=44100;tl=json.load(open(S+'r/tl.json'));N=int((tl['total']+.5)*SR);R=np.random.default_rng(3)
sh={s['n']:s for s in tl['shots']};st=lambda n:sh[n]['t'];en=lambda n:sh[n]['t']+sh[n]['d']
mu=np.zeros((N,2));fx=np.zeros((N,2));vo=np.zeros(N)
def put(b,x,t,g=1,pan=0):
    i=int(t*SR)
    if i>=N or i<0:return
    x=x[:N-i];b[i:i+len(x),0]+=x*g*np.cos((pan+1)*np.pi/4)*1.2;b[i:i+len(x),1]+=x*g*np.sin((pan+1)*np.pi/4)*1.2
def flt(x,f,k): return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
T=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def gong(f=62,d=7):
    t=T(d);return sum(a*np.exp(-t/dd)*np.sin(2*np.pi*f*r*t+p+.6*np.sin(2*np.pi*2.3*t)*(r==1)) for r,a,dd,p in((1,1,2.6,0),(1.51,.45,1.9,1),(2.02,.5,1.6,2),(2.74,.25,1.1,0),(3.4,.16,.8,1),(4.6,.1,.5,2)))*np.minimum(1,t/.012)*.5
_p={}
def pluck(m,d=1.7):
    if (m,d) in _p:return _p[m,d]
    f=hz(m);t=T(d);x=np.zeros_like(t)
    for k in range(1,15):   # dawai: harmonik dengan pereputan berbeza
        fk=f*k*np.sqrt(1+.00012*k*k)
        if fk<9000:x+=np.sin(2*np.pi*fk*t)*abs(np.sin(k*np.pi*.19))/k**.9*np.exp(-t*(1.7+.75*k))
    x+=.18*flt(R.standard_normal(len(t)),[900,3500],'band')*np.exp(-t*90);x*=np.minimum(1,t/.002);x/=abs(x).max();_p[m,d]=x;return x
def bell(m,d=2.6):
    f=hz(m);t=T(d);return (np.sin(2*np.pi*f*t)*np.exp(-t/.9)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t/.35)+.25*np.sin(2*np.pi*f*1.006*t)*np.exp(-t/1.1))*np.minimum(1,t/.003)*.5
def dung(d=.6,f=72):
    t=T(d);return np.sin(2*np.pi*(f*t+38*(1-np.exp(-t*32))/32))*np.exp(-t*8)+.25*flt(R.standard_normal(len(t)),700,'low')*np.exp(-t*60)
def tak(d=.2):
    t=T(d);return flt(R.standard_normal(len(t)),[900,4200],'band')*np.exp(-t*42)*1.5+.4*np.sin(2*np.pi*330*t)*np.exp(-t*38)
def flute(notes,t0,g,pan=.15):
    tot=sum(n[1] for n in notes)+.4;t=T(tot);f=np.zeros(len(t));a=np.zeros(len(t));p=0
    for m,d in notes:
        i,j=int(p*SR),int((p+d)*SR)
        if m: f[i:j]=hz(m);u=np.arange(j-i)/SR;a[i:j]=np.minimum(1,u/.07)*np.minimum(1,(d-u)/.12+.0)
        p+=d
    f[f==0]=440;k=int(.035*SR);f=np.convolve(np.pad(f,(k,k),'edge'),np.ones(k)/k,'same')[k:-k];a=np.convolve(a,np.ones(k//2)/(k//2),'same')
    vib=1+.007*np.sin(2*np.pi*5.1*t)*np.minimum(1,t);ph=2*np.pi*np.cumsum(f*vib)/SR
    x=(np.sin(ph)+.28*np.sin(2*ph)+.1*np.sin(3*ph)+.07*flt(R.standard_normal(len(t)),[1500,5000],'band'))*a;put(mu,x,t0,g,pan)
def pad(ms,t0,d,g,lo=900):
    t=T(d);x=np.zeros((len(t),2))
    for m in ms:
        for c in(0,1):
            for dt in(-.06,.05):
                f=hz(m+dt*(1 if c else -1.3));ph=R.random()*6
                x[:,c]+=sum(np.sin(2*np.pi*f*k*t+ph*k)/k**1.4*np.exp(-(f*k/lo)**2*.5) for k in range(1,9))
    e=np.minimum(1,t/1.3)*np.minimum(1,(d-t)/1.3);e=e*e*(3-2*e);i=int(max(0,t0)*SR);x=(x*e[:,None])[:N-i];mu[i:i+len(x)]+=x*g/len(ms)
def rhythm(t0,t1,bpm,pat,g):
    s=60/bpm/2;i=0;t=t0
    while t<t1-.1:
        c=pat[i%len(pat)];v=g*(.85+.3*R.random())
        if c=='D':put(mu,dung(),t,v*1.0,-.1)
        if c=='B':put(mu,dung(.9,52),t,v*1.5,0)
        if c=='t':put(mu,tak(),t,v*.35,.3)
        if c=='T':put(mu,tak(),t,v*.6,.25)
        i+=1;t+=s
def arp(t0,t1,bpm,ph,g):
    s=60/bpm/2;i=0;t=t0
    while t<t1-.05:
        m=ph[i%len(ph)]
        if m:put(mu,pluck(m),t+R.normal()*.004,g*(1 if i%4==0 else .75),-.3+.2*np.sin(i))
        i+=1;t+=s
# --- skala: D E F A Bb (nuansa Nusantara)
gA=[50,57,62,65,64,62,57,58,50,57,62,69,65,64,62,57];gB=[46,53,58,62,65,62,58,57,45,52,57,61,64,61,57,56]
put(mu,gong(),.25,.9);pad([38,50,57,62],0,7.5,.20);flute([(0,1.3),(69,.9),(70,.3),(69,.5),(65,.45),(64,.35),(62,1.4)],0,.10)
a,b=st('harbour'),en('friends');put(mu,gong(),a,.6);arp(a+.2,b,92,gA+gB,.17);rhythm(a+.2,b,92,'D.tTD.T.',.22);pad([38,50,57,65],a,8,.13);pad([46,53,58,65],a+7,8,.13);pad([38,50,57,62],a+14,b-a-13,.13)
a,b=st('pirates'),en('pirates');put(mu,gong(55),a,.8);rhythm(a,b-.1,152,'BtTtDtTT',.42);pad([38,45,50],a-.5,6.3,.2);arp(a,b,152,[38,50,38,51,38,50,53,51],.16)
a,b=st('court'),en('court');put(mu,gong(),a,.7);arp(a+.3,b,80,[57,62,65,69,65,64,62,64],.17);pad([50,57,62,65],a-.4,b-a+1,.16)
for i,m in enumerate([74,77,76,81]):put(mu,bell(m),a+.5+i*.75,.09,.4)
a,b=st('gate'),en('gate');put(mu,gong(58),a,.8);rhythm(a+.2,a+2.6,120,'B...B.D.',.4);rhythm(a+2.6,b-1.2,144,'BtDtTtDT',.4);pad([38,45,50,51],a-.3,b-a+.4,.2)
a,b=st('keris'),en('keris');put(mu,gong(),a,.9);pad([50,57,62,66,69],a-.2,b-a+1.0,.26,1400)
for i,m in enumerate([74,78,81,86,85,81,78,81,86,90,86,81,78,74]):put(mu,bell(m),a+.2+i*.38,.10,(-1)**i*.5)
a,b=st('map'),en('map');put(mu,gong(),a,.5);arp(a+.1,b,112,[50,57,62,66,69,66,62,57,55,59,62,67,71,67,62,59],.19);rhythm(a+.1,b,112,'D.TtD.Dt',.28);pad([38,50,57,66],a,5,.13);pad([43,50,59,67],a+4.3,b-a-3.9,.13)
a,b=st('fitnah'),en('fitnah');put(mu,gong(46,8),a,.9);pad([38,39,45,50],a-.5,b-a+1,.24,600)
for i in range(9):put(mu,dung(.5,50),a+.4+i*.9,.42);put(mu,dung(.5,46),a+.66+i*.9,.28)
put(mu,gong(50),sh['fitnah']['t']+4.0,.8)
a,b=st('hidden'),en('hidden');pad([38,50,53,57],a-.4,b-a+1.2,.15);flute([(0,.2),(65,.7),(64,.35),(62,.7),(57,.5),(58,.4),(57,1.1)],a,.085)
a,b=st('amok'),en('amok');put(mu,gong(44,8),a,1.1);rhythm(a+.3,a+4.8,100,'B..tB.DD',.5);rhythm(a+4.8,b-.1,150,'BtDTBtDD',.52);pad([38,44,50,51],a-.3,b-a+.8,.27,1000)
a=st('duel');e=a+sh['duel']['c'][2][0];put(mu,gong(50),a,.7);pad([38,45,50,53],a,6,.2);
for i in range(9+int(sh['duel']['sh']/.55)):put(mu,dung(.5,50),a+.3+i*.55,.3+.02*min(i,12))
rhythm(a+5.1+sh['duel']['sh'],e-.35,164,'BtDTBTDT',.5);pad([38,44,50,51],a+5+sh['duel']['sh'],4.8,.27,1200);put(mu,gong(40,9),e-.25,1.2);pad([38,50,53,57,62],e+.4,6.2,.2);flute([(0,.3),(69,.8),(70,.4),(69,.55),(65,.5),(64,.5),(62,.6),(61,.4),(62,1.2)],e+1.0,.10)
a,b=st('choice'),en('choice');put(mu,gong(),a,.6);pad([38,50,57,60],a,b-a+.5,.2)
for i,m in enumerate([62,65,69,None,61,64,69,None,62,65,70,69]):
    if m:put(mu,pluck(m,2.4),a+.6+i*.62,.17,(-1)**i*.3)
a,b=st('ending'),en('credits');put(mu,gong(),a,.7);arp(a+.2,a+9.6,88,gA,.18);rhythm(a+.2,a+9.5,88,'D.tTD.T.',.22);pad([46,53,58,65],a,3.4,.18);pad([48,55,60,64],a+2.8,3.0,.18);pad([38,50,57,62,66],a+5.0,11,.26,1300);put(mu,gong(),a+5.1,1.0)
flute([(0,7.4),(69,.7),(70,.3),(69,.6),(74,1.0),(72,.4),(70,.4),(69,1.0),(65,.4),(64,.4),(62,2.0)],a,.085);put(mu,gong(),st('credits')+.1,.7)
for i,m in enumerate([62,66,69,74,78]):put(mu,bell(m+12),st('credits')+3.2+i*.32,.08,.2)
def boom(t0,g,m=26):
    d=4.5;t=T(d);x=np.zeros(len(t))
    for k in range(1,14):x+=np.sin(2*np.pi*hz(m)*k*t*(1+.0025*np.sin(t*3+k)))/k**.8*np.exp(-((k-1)/(1.5+7*np.exp(-t*1.6)))**2)
    x*=np.minimum(1,t/.05)*np.exp(-t*.85);x+=2.2*np.sin(2*np.pi*(36*t+30*(1-np.exp(-t*14))/14))*np.exp(-t*1.7)
    put(mu,np.tanh(x*.7),t0,g)
def rise(t1,d,g):
    t=T(d);put(mu,flt(nz(d)[:len(t)],[500,6000],'band')*(t/d)**3,t1-d,g)
nz=lambda d:R.standard_normal(int(round(d*SR)))
s2=[q for q in tl['subs'] if q['f']=='s2_1.wav'][0]['t']
for t0,g_,m_ in((.45,.55,26),(s2-.1,.55,26),(st('gate'),.4,24),(st('keris')+.1,.6,26),(st('fitnah')+.1,.4,22),(st('amok'),.65,24),(e-.2,.75,21),(st('ending')+sh['ending']['c'][1][0]-.15,.7,26)):boom(t0,g_,m_);rise(t0,1.4,.10) if t0>2 else None
for t0,d_ in((sh['ending']['t']+sh['ending']['c'][1][0]-.2,7),(s2-.1,6)):
    for m_ in(62,66 if d_==7 else 65,69,74):   # koir
        t=T(d_);f=hz(m_)*(1+.004*np.sin(2*np.pi*4.8*t+m_));ph=2*np.pi*np.cumsum(f)/SR
        x=sum(np.sin(k*ph)*(np.exp(-((k*hz(m_)-700)/260)**2)+.6*np.exp(-((k*hz(m_)-1150)/300)**2)+.15/k) for k in range(1,9))*np.minimum(1,t/1.1)*np.minimum(1,(d_-t)/2);put(mu,x,t0,.075,(m_-68)/9)
# --- kesan bunyi
nz=lambda d:R.standard_normal(int(d*SR))
def bed(t0,t1,band,g,mod=None):
    d=t1-t0+.8;t=T(d);e=np.clip(np.minimum(t/.5,(d-t)/.5),0,1);m=mod(t) if mod else 1
    i=int(max(0,t0-.4)*SR)
    for c in(0,1):
        x=flt(nz(d)[:len(t)],band,'band')*e*m*g;k=min(len(x),N-i);fx[i:i+k,c]+=x[:k]
sw=lambda t:.45+.55*np.sin(2*np.pi*t/4.6)**2
bed(0,en('harbour'),[180,1400],.11,sw);bed(st('pirates'),en('pirates'),[120,2200],.24,sw);bed(st('pirates'),en('pirates'),[3000,9000],.03);bed(st('map'),en('map'),[180,1200],.05,sw);bed(st('ending'),en('ending'),[180,1400],.10,sw)
fire=lambda t:.7+.3*np.sin(t*3.1)*np.sin(t*1.7)
for n in('amok','duel'):
    bed(st(n),en(n),[90,700],.17,fire)
    for i in range(int(sh[n]['d']*16)):
        x=flt(nz(.03),2500,'high')*np.exp(-T(.03)*180);put(fx,x,st(n)+R.random()*sh[n]['d'],.05+.22*R.random()**3,R.uniform(-.8,.8))
def clang():
    t=T(1.3);return sum(a*np.sin(2*np.pi*f*t+f)*np.exp(-t*k) for f,a,k in((2130,.5,6),(3310,.45,8),(4720,.35,11),(6240,.25,15),(7900,.15,20)))*np.minimum(1,t/.001)+.6*flt(nz(1.3),3000,'high')*np.exp(-t*70)
for n,h in(('gate',[2.7,3.7,4.6,5.35]),('duel',[v+sh['duel']['sh'] for v in(5.55,6.15,6.75,7.5,8.2,8.95)]),('pirates',[2.5,3.25,4.0])):
    for i,k in enumerate(h):put(fx,clang(),st(n)+k,.20 if n!='pirates' else .11,(-1)**i*.25)
for k in(1.25,3.55):
    t=T(2.6);x=flt(nz(2.6),260,'low')*(np.exp(-t*1.5)*np.minimum(1,t/.03))*3;put(fx,x,st('pirates')+k+.12,.42)
t=T(.5);put(fx,dung(.8,42),e+.75+.6,.8)
for i in range(16):  # cengkerik
    t=T(.16);put(fx,np.sin(2*np.pi*4300*t)*np.sin(np.pi*t/.16)*(np.sin(2*np.pi*38*t)>0),st('hidden')-.1+i*.28,.012,.5*(-1)**i)
t=T(1.6);put(fx,flt(nz(1.6),[1500,7000],'band')*np.sin(np.pi*t/1.6)**3,st('keris')-.7,.10)
# --- gema
def rev(x,d,wet):
    t=T(d);o=np.empty_like(x)
    for c in(0,1):
        ir=flt(nz(d)[:len(t)],[200,5200],'band')*np.exp(-t*6.9/d);ir/=np.sqrt((ir**2).sum());o[:,c]=x[:,c]+wet*fftconvolve(x[:,c],ir)[:N]
    return o
mu=rev(mu,2.6,.33);fx=rev(fx,1.6,.22)
for s in tl['subs']:
    x,sr=sf.read(S+'best/'+s['f']);x=resample_poly(x,147,160)
    x=flt(x,60,'high');x=x+.55*flt(x,[70,190],'band')-.18*flt(x,[320,620],'band')+.20*flt(x,[2600,6500],'band')
    r=np.sqrt((x[abs(x)>.02]**2).mean());x=x/r*.15
    ev=np.sqrt(np.convolve(x**2,np.ones(1323)/1323,'same'));x=x*np.minimum(1,(np.maximum(ev,1e-4)/.13)**-.45)*1.12;x=np.tanh(x*1.35)/1.35
    i=int(s['t']*SR);vo[i:i+len(x)]+=x[:N-i]
v2=np.stack([vo,vo],1);v=rev(v2,2.4,.13)
# gaung pada kata kunci di hujung ayat
for f_,dl,gg in(('s2_1.wav',.46,.20),('s8_0.wav',.46,.10),('s10_1.wav',.5,.26)):
    s=[q for q in tl['subs'] if q['f']==f_][0];i0=int((s['t']+s['d']-.75)*SR);i1=int((s['t']+s['d']+.1)*SR);w=vo[i0:i1]*np.minimum(1,np.arange(i1-i0)/(.2*SR))
    for k_ in(1,2,3):
        z=flt(w,[250,2600],'band')*gg**k_*1.6;p=i0+int(k_*dl*SR);z=z[:max(0,N-p)];v[p:p+len(z),k_%2]+=z;v[p:p+len(z),1-k_%2]+=z*.45
en_=np.convolve((abs(vo)>.008).astype(float),np.ones(int(.35*SR))/int(.35*SR),'same') if 0 else None
g=np.zeros(N)
for s in tl['subs']:g[int((s['t']-.15)*SR):int((s['t']+s['d']+.15)*SR)]=1
k=int(.3*SR);cs=np.cumsum(np.pad(g,(k//2+1,k-k//2)));g=(cs[k:]-cs[:-k])[:N]/k
mu*=.62/np.sqrt((mu**2).mean())*.13;duck=1-.60*g
bo=np.ones(N)
for n_,q_ in(('harbour',1.25),('friends',1.6),('map',1.35),('hidden',1.4),('choice',1.15)):bo[int(st(n_)*SR):int(en(n_)*SR)]=q_
k2=int(.8*SR);cs2=np.cumsum(np.pad(bo,(k2//2+1,k2-k2//2),'edge'));mu*=((cs2[k2:]-cs2[:-k2])[:N]/k2)[:,None]
mix=v+mu*duck[:,None]+fx*(1-.4*g)[:,None]*.8
f=np.ones(N);j=int((tl['total']-2)*SR);f[j:]=np.clip(1-np.arange(N-j)/(1.9*SR),0,1);mix*=f[:,None]
mix=np.tanh(mix*1.1);print('peak',abs(mix).max())
db=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1)
for s in tl['shots']:
    q=slice(int(s['t']*SR),int((s['t']+s['d'])*SR));w=vo[q];print(s['n'],'vo',db(w[abs(w)>.01]) if s['c'] else '-','muzik',db((mu*duck[:,None])[q]),'fx',db((fx*.8)[q]),'mix',db(mix[q]))
sf.write(S+'output/mix.wav',mix[:int(tl['total']*SR)],SR)
