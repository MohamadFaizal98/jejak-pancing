"""Menggubah lapan lagu asli untuk radio kereta: MIDI -> FluidSynth (FluidR3_GM) -> MP3.
Guna: pip install mido; apt install fluidsynth fluid-soundfont-gm ffmpeg; python3 lagu.py [nama ...]"""
import mido,random,re,subprocess,sys,os
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';KELUAR=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','aset','radio');KERJA=os.environ.get('KERJA','/tmp')
N={'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11};K={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'M7':(0,4,7,11),'M9':(0,4,7,11,14),'m9':(0,3,7,10,14),'13':(0,4,10,14,21),'5':(0,7,12)}
def pc(s): return N[s[0].lower()]+s.count('#')-(1 if len(s)>1 and s[1]=='b' else 0)
def nada(s): m=re.match(r'([a-g][#b]?)(\d)',s);return pc(m[1])+12*(int(m[2])+1)
def kord(s): m=re.match(r'([A-G][#b]?)(.*)',s);return pc(m[1]),K[m[2]]
def susun(k,lo): # susunan kord rapat bermula sekitar lo
    r,iv=kord(k);o=sorted({lo+(r+i-lo)%12 for i in iv});return o
def bass(k,lo=33): r,_=kord(k);return lo+(r-lo)%12
class Lagu:
    def __init__(s,bpm,benih=1): s.bpm=bpm;s.e=[];s.r=random.Random(benih);s.n=0
    def alat(s,ch,prog,vol=90,pan=64,gema=40,koir=0):
        for c,v in((7,vol),(10,pan),(91,gema),(93,koir),(11,110)): s.e.append((0,0,mido.Message('control_change',channel=ch,control=c,value=v)))
        if ch!=9: s.e.append((0,0,mido.Message('program_change',channel=ch,program=prog)))
    def not_(s,ch,t,d,p,v=80,j=.008):
        t=max(0,t+s.r.uniform(-j,j));v=max(1,min(127,int(v+s.r.uniform(-6,6))));s.e.append((t,2,mido.Message('note_on',channel=ch,note=int(p),velocity=v)));s.e.append((t+max(.03,d),1,mido.Message('note_off',channel=ch,note=int(p),velocity=0)));s.n=max(s.n,t+d)
    def lengkok(s,ch,t,dari=-1.,lama=.12): # gelincir nada
        for i in range(7): s.e.append((max(0,t+lama*i/6-.004),1.5,mido.Message('pitchwheel',channel=ch,pitch=int(8191*max(-1,min(1,dari*(1-i/6)/2))))))
    def getar(s,ch,t,d,dl=.22,laju=5.6): # vibrato pada not panjang
        import math
        t0=t+min(.35*d,.45);x=t0
        while x<t+d-.03: s.e.append((x,1.5,mido.Message('pitchwheel',channel=ch,pitch=int(8191*dl/2*min(1,(x-t0)*3)*math.sin((x-t0)*s.bpm and (x-t0)*60/s.bpm*laju*6.283)))));x+=.03
        s.e.append((t+d,1.5,mido.Message('pitchwheel',channel=ch,pitch=0)))
    def melodi(s,ch,t,teks,u=1.,v=90,tr=0,hias=0.,gelincir=0.,getar=0.,ikat=.96):
        for tk in teks.split():
            if tk=='|': continue
            n,d=tk.split('/');d=float(d)*u
            if n!='r':
                p=nada(n)+tr
                if hias and d>=.6 and s.r.random()<hias: s.not_(ch,t-.09,.09,p+s.r.choice([1,2]),v-14,.002)
                if gelincir and d>=.45 and s.r.random()<gelincir: s.lengkok(ch,t,-1 if s.r.random()<.7 else -2)
                s.not_(ch,t,d*ikat,p,v+(6 if d>1 else 0),.006)
                if getar and d*60/s.bpm>.5: s.getar(ch,t,d*ikat,getar)
            t+=d
        return t
    def dram(s,t,corak,u=.25,v=90): # {'36':'x..x'} huruf besar = kuat
        for k,c in corak.items():
            for i,h in enumerate(c):
                if h in'xXo': s.not_(9,t+i*u,.1,int(k),v*({'X':1.2,'x':.9,'o':.5}[h]),.006)
    def tulis(s,f):
        m=mido.MidiFile(ticks_per_beat=480);tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(s.bpm)));T=0
        for t,_,g in sorted(s.e,key=lambda q:(q[0],q[1])): x=int(t*480);tr.append(g.copy(time=max(0,x-T)));T=max(T,x)
        m.save(f)

def joget():
    L=Lagu(116,3);L.alat(0,40,122,54,50);L.alat(1,21,94,78,40);L.alat(2,32,88,64,20);L.alat(3,24,70,40,35);L.alat(9,0,104,64,35);L.alat(4,47,96,64,60);u=1/3
    A='d5/1 b4/1 d5/1 g5/2 f#5/1 e5/1 d5/1 b4/1 d5/3 c5/1 a4/1 c5/1 f#5/2 e5/1 d5/1 c5/1 a4/1 c5/3 a4/1 b4/1 c5/1 d5/2 e5/1 f#5/1 e5/1 d5/1 c5/2 a4/1 b4/1 c5/1 d5/1 g5/2 d5/1 b4/2 a4/1 g4/3'
    B='e5/2 g5/2 e5/2 c5/1 d5/1 e5/1 g5/3 d5/2 g5/2 d5/2 b4/1 c5/1 d5/1 b4/3 a4/2 c5/2 e5/2 d5/1 c5/1 b4/1 a4/2 f#4/1 g4/1 b4/1 d5/1 g5/2 b4/1 g4/3 r/3'
    kA='G G D D D D G G'.split();kB='C C G G D D G G'.split();t=0
    def iring(t,ks,penuh=1):
        for i,k in enumerate(ks):
            b=t+i*2;q=bass(k,36);L.not_(2,b,.6,q,96);L.not_(2,b+1,.3,q+7 if i%2 else q,80);L.not_(2,b+1+2*u,.3,q+7,84)
            for x in(0,2,3,5): 
                for p in susun(k,55): L.not_(3,b+x*u,.22,p,58 if x%3 else 72)
            L.dram(b,{'64':'X..x.x','63':'..x.x.','60':'.xo.xo' if penuh else '......','54':'x.xx.x' if penuh else 'x..x..'},u,84)
            if i%4==0: L.not_(4,b,2.5,31,100)
    iring(t,['G','G','D','G']);L.melodi(1,t,'g4/1 a4/1 b4/1 d5/3 g5/1 f#5/1 e5/1 d5/3 c5/1 b4/1 a4/1 f#4/2 a4/1 g4/3 r/3',u,84);t+=8
    for br in('AABB','AAB','A'):
        for n,h in enumerate(br):
            mel,ks=(A,kA) if h=='A' else(B,kB);iring(t,ks);utama=0 if br!='AAB' else 1
            L.melodi(utama,t,mel,u,100,0,.35,.15 if utama==0 else 0,.18 if utama==0 else 0)
            if h=='B' or br=='A': L.melodi(1-utama,t,mel,u,66,-12 if utama else 0,0)
            else:
                for i,k in enumerate(ks):
                    if i%2:
                        for p in susun(k,60): L.not_(1-utama,t+i*2+1,.8,p,46)
            t+=16
    iring(t,['C','D','G']);L.melodi(0,t,'e5/2 g5/2 e5/2 d5/1 c5/1 a4/1 f#4/3 g4/6',u,104);return L

def dangdut():
    L=Lagu(104,5);L.alat(0,73,108,58,55);L.alat(1,48,62,64,60);L.alat(2,33,108,64,15);L.alat(3,27,74,88,35,30);L.alat(9,0,108,64,30);L.alat(5,107,66,40,40);u=.5
    A='e5/2 a5/1 g#5/1 a5/2 e5/2 c5/1 d5/1 e5/4 r/2 f5/2 e5/1 d5/1 f5/2 a5/2 e5/6 r/2 d5/1 e5/1 f5/2 e5/1 d5/1 c5/1 b4/1 c5/2 b4/1 a4/1 c5/2 e5/2 g#4/1 a4/1 b4/2 d5/2 c5/1 b4/1 a4/6 r/2';kA='Am Am Dm Am E7 Am E7 Am'.split()
    B='a5/3 g5/1 f5/2 a5/2 g5/3 e5/1 c5/4 d5/1 e5/1 f5/2 g5/2 f5/1 d5/1 e5/6 r/2 d5/1 e5/1 f5/2 a5/2 f5/2 e5/2 c5/1 d5/1 e5/4 b4/1 c5/1 d5/1 e5/1 f5/1 e5/1 d5/1 b4/1 a4/6 r/2';kB='F C G Am Dm Am E7 Am'.split();t=0
    def iring(t,ks):
        for i,k in enumerate(ks):
            b=t+i*4;q=bass(k,33);L.not_(2,b,.9,q,104);L.not_(2,b+1.5,.4,q+7,84);L.not_(2,b+2.5,.4,q+12,88);L.lengkok(2,b+3,-2,.18);L.not_(2,b+3,.9,q,106)
            for x in(.5,1.5,2.5,3.5):
                for p in susun(k,57): L.not_(3,b+x,.18,p,70)
            for p in susun(k,55): L.not_(1,b,3.9,p,58)
            L.dram(b,{'36':'x.......x.....x.','64':'....x.x.....X.X.','62':'x.x...x.x.x.....','60':'..o.o..o..o.o..o','54':'x.o.x.o.x.o.x.o.','42':'..x...x...x...x.'},.25,86)
            if i%4==3: L.dram(b+3,{'61':'xxXx','64':'..xX'},.25,92)
    iring(t,['Am','Dm','E7','Am']);L.melodi(0,t,'a5/1 b5/1 c6/2 b5/1 a5/1 g#5/2 f5/1 a5/1 d6/2 c6/1 b5/1 a5/2 g#5/1 b5/1 e5/2 f5/1 e5/1 d5/1 b4/1 a4/6 r/2',u,98,0,.3,.5,.3);t+=16
    for h in'ABA':
        ks=kA if h=='A' else kB;iring(t,ks);L.melodi(0,t,A if h=='A' else B,u,102,0,.5,.55,.32)
        for i in range(0,8,2): L.melodi(5,t+i*4+6,'e5/1 a5/1 c6/1 b5/1' if ks[i+1] in('Am','C') else 'd5/1 f5/1 a5/1 g#5/1',.5,60)
        t+=32
    iring(t,['Dm','E7','Am']);L.melodi(0,t,'f5/1 a5/1 d6/2 c6/1 b5/1 a5/2 g#5/2 b5/2 e5/4 a5/8',u,104,0,.3,.5,.35);return L

def keroncong():
    L=Lagu(84,7);L.alat(0,40,121,50,65);L.alat(1,73,92,80,65);L.alat(2,24,74,34,40);L.alat(3,25,60,94,40);L.alat(4,45,110,64,40);L.alat(5,32,84,64,20)
    A='c5/1.5 a4/.5 c5/1 f5/1 e5/.5 f5/.5 e5/.5 d5/.5 c5/2 bb4/1.5 g4/.5 bb4/1 e5/1 d5/.5 e5/.5 d5/.5 c5/.5 bb4/2 d5/1.5 f5/.5 bb5/1 a5/1 g5/1 e5/.5 g5/.5 bb5/1 g5/1 a5/1 f5/.5 g5/.5 a5/2 f5/3 r/1';kA='F F C7 C7 Bb C7 F F'.split()
    B='d5/1 f5/1 a5/1.5 g5/.5 e5/1 c5/1 e5/2 d5/1 f5/.5 d5/.5 bb4/1 d5/1 c5/3 r/1 d5/1 b4/1 d5/1 f5/1 e5/1.5 f5/.5 g5/2 bb5/.5 a5/.5 g5/.5 f5/.5 e5/1 d5/.5 e5/.5 f5/3 r/1';kB='Dm Am Bb F G7 C7 C7 F'.split();t=0
    def iring(t,ks):
        for i,k in enumerate(ks):
            b=t+i*4;c=susun(k,65);q=bass(k,36);n=[q,q+7,q+4 if 'm' not in k else q+3,q+7]
            for x in range(4):
                L.not_(5,b+x,.9,q if x%2==0 else q+7,78) if x%2==0 else None
                for y,(o,v) in enumerate(((0,84),(.5,62),(.75,70))): L.not_(4,b+x+o,.25,n[(x+y)%4]+(12 if y else 0),v+8)
                for y in range(4): L.not_(3,b+x+y*.25,.16,c[(y+x)%len(c)]+12*(y==2),50 if y%2 else 40)
                for p in c: L.not_(2,b+x+.5,.16,p,62)
                L.not_(2,b+x,.2,c[0],44)
    iring(t,['Bb','C7','F','F']);L.melodi(1,t,'f5/.5 g5/.5 a5/.5 bb5/.5 d6/1 bb5/1 g5/.5 a5/.5 bb5/.5 c6/.5 e6/1 c6/1 a5/.5 c6/.5 f6/1 e6/.5 d6/.5 c6/1 a5/3 r/1',1,82,0,.3,0,.15);t+=16
    isi=['r/2 a5/.25 bb5/.25 c6/.25 d6/.25 f6/1','r/2 g5/.25 a5/.25 bb5/.25 c6/.25 e6/1','r/2 c6/.25 bb5/.25 a5/.25 g5/.25 f5/1']
    for h in'ABA':
        ks,m=(kA,A) if h=='A' else(kB,B);iring(t,ks);L.melodi(0,t,m,1,98,0,.4,.3,.24)
        for i in(1,3,7): L.melodi(1,t+i*4,isi[0 if ks[i]=='F' and i<7 else 1 if ks[i]=='C7' else 2] if ks[i]!='Am' else 'r/2 e5/.25 g5/.25 a5/.25 c6/.25 e6/1',1,66)
        t+=32
    iring(t,['Bb','C7','F']);L.melodi(0,t,'d5/1 f5/1 bb5/1 a5/1 g5/1 bb5/1 e5/1 g5/1 f5/4',1,98,0,.3,.3,.26);return L

def gamelan():
    L=Lagu(92,11);L.alat(0,11,96,50,70);L.alat(1,12,84,84,55);L.alat(2,9,54,30,70);L.alat(3,77,100,64,80);L.alat(4,14,92,64,90);L.alat(5,46,64,100,70);L.alat(9,0,84,64,50);L.alat(6,89,44,64,90)
    P=[n+12*o for o in range(3,8) for n in(2,4,6,9,11)] # d e f# a b
    dk=lambda p,k:P[P.index(p)+k]
    bal=['d4 e4 f#4 a4','b4 a4 f#4 e4','d4 b3 a3 b3','d4 e4 d4 d4'];bal2=['a4 b4 d5 b4','a4 f#4 a4 b4','f#4 e4 d4 e4','f#4 a4 e4 d4'];t=0
    A='a5/2 b5/1 a5/1 f#5/3 e5/1 d5/1 e5/1 f#5/1 a5/1 e5/4 b5/2 d6/1 b5/1 a5/3 f#5/1 e5/1 f#5/1 e5/1 d5/1 d5/4'
    def putar(t,bl,sul=None,kuat=1):
        for r in range(2):
            for i,b in enumerate(bl):
                for x,n in enumerate(b.split()):
                    p=nada(n);s=t+r*16+i*4+x;L.not_(0,s,1.6,p,80*kuat);L.not_(0,s,1.6,p+12,58*kuat)
                    for y,k in enumerate((0,1,-1,1)): L.not_(1,s+y*.25,.3,dk(p,k)+12,(66 if y%2==0 else 52)*kuat)
                    if x%2: L.not_(2,s+.5,.5,dk(p,2)+12,60*kuat)
                if i%2==1: L.not_(4,t+r*16+i*4+3,3,nada('a3'),66)
                L.dram(t+r*16+i*4,{'64':'x..x..x.x..xx.x.','63':'..x..x....x...x.','60':'.o..o..o.o..o..o'},.25,66*kuat)
            L.not_(4,t+r*16,8,38,112);L.not_(4,t+r*16+.02,8,45,60)
            for p in(50,57,62): L.not_(6,t+r*16,15.8,p,46)
        if sul: L.melodi(3,t,sul,1,92,0,.4,.5,.3)
        return t+32
    L.not_(4,0,8,38,112);L.melodi(5,0,'d4/.5 a4/.5 d5/.5 e5/.5 f#5/.5 a5/.5 b5/.5 d6/.5 a5/2 f#5/2',1,70);t=8
    t=putar(t,bal,None,.85);t=putar(t,bal,A);t=putar(t,bal2,A);L.not_(4,t,6,38,110);L.melodi(3,t,'f#5/1 e5/1 d5/6',1,80,0,0,.3,.3);L.melodi(0,t,'f#4/1 e4/1 d4/6',1,80);return L

def balada():
    L=Lagu(74,13);L.alat(0,29,92,70,70,30);L.alat(1,0,92,50,50);L.alat(2,33,100,64,15);L.alat(3,48,74,64,70);L.alat(4,30,58,24,40);L.alat(5,30,58,104,40);L.alat(9,0,108,64,45);L.alat(6,27,66,96,50,50)
    A='b4/1 e5/1 g5/1.5 f#5/.5 e5/2.5 d5/.5 e5/1 d5/1 b4/1 d5/1 g5/1 f#5/3 e5/.5 d5/.5 e5/1 g5/1 b5/1.5 a5/.5 g5/2 e5/1 g5/1 a5/1.5 g5/.5 f#5/1 a5/1 b5/4';kA='Em C G D Em C D B7'.split()
    B='b5/1.5 a5/.5 b5/1 d6/1 a5/3 f#5/.5 a5/.5 g5/1.5 f#5/.5 g5/1 b5/1 e5/3 g5/.5 a5/.5 b5/1.5 a5/.5 b5/1 d6/1 a5/2 f#5/1 d5/1 e5/1 g5/1 a5/1 g5/1 f#5/1 d5/1 e5/2';kB='G D Em C G D C D'.split();t=0
    def iring(t,ks,dr=0,gt=0):
        for i,k in enumerate(ks):
            b=t+i*4;c=susun(k,52);q=bass(k,28)
            a=c+[c[0]+12,c[1]+12]
            for y in range(8): L.not_(1,b+y*.5,.9,a[[0,1,2,3,4,3,2,1][y]%len(a)]+(0 if gt else 0),64 if y%4==0 else 52)
            L.not_(1,b,3.6,q+12,62)
            for p in susun(k,57): L.not_(3,b,3.95,p,50+14*gt)
            if dr or gt: L.not_(2,b,1.4,q,96);L.not_(2,b+1.5,.45,q,80);L.not_(2,b+2,1.4,q,92);L.not_(2,b+3.5,.45,q+7,80)
            else: L.not_(2,b,3.8,q,74)
            if dr: L.dram(b,{'36':'x.....x.x.......','38':'....X.......X...','42':'x.x.x.x.x.x.x.x.' if not gt else '................','51':'x.x.x.x.x.x.x.x.' if gt else '................'},.25,84)
            if dr and i==0: L.not_(9,b,2,49,92)
            if dr and i==7: L.dram(b+3,{'48':'xx..','45':'..x.','41':'...x'},.25,100)
            if gt:
                r,_=kord(k);z=40+(r-40)%12
                for ch in(4,5):
                    for p in(z,z+7,z+12): L.not_(ch,b,1.9,p,74);L.not_(ch,b+2,1.9,p,68)
            else:
                for y,p in enumerate(susun(k,64)[:3]): L.not_(6,b+2+y*.25,1.5,p,44)
    iring(t,['Em','C','G','D']);t+=16
    iring(t,kA,1);L.melodi(0,t,A,1,92,0,.1,.55,.36);t+=32
    iring(t,kB,1,1);L.melodi(0,t,B,1,104,0,.15,.6,.42);t+=32
    iring(t,['Em','C','D','Em'],0);L.melodi(0,t,'b5/1 a5/.5 g5/.5 e5/2 g5/1 e5/1 d5/2 f#5/1 a5/1 f#5/1 d5/1 e5/4',1,90,0,0,.6,.4);return L

def rock():
    L=Lagu(138,17);L.alat(0,29,112,44,50,20);L.alat(1,29,84,84,50,20);L.alat(2,33,104,64,10);L.alat(4,30,70,14,20);L.alat(5,30,70,114,20);L.alat(9,0,112,64,30);u=.5
    R='a5/1 e5/1 c5/1 e5/1 a5/1 b5/1 c6/2 a5/1 f5/1 c5/1 f5/1 a5/2 g5/2 b5/1 g5/1 d5/1 g5/1 b5/1 c6/1 d6/2 c6/2 b5/1 a5/1 g5/2 e5/2';kR='Am F G C'.split()
    A='a4/2 c5/2 e5/3 d5/1 c5/2 a4/2 c5/4 b4/2 d5/2 g5/3 f5/1 e5/6 d5/1 c5/1 a4/2 c5/2 e5/3 g5/1 a5/3 g5/1 f5/2 c5/2 d5/2 f5/2 e5/2 d5/2 e5/8';kA='Am F G C Am F Dm E'.split()
    B='a5/3 g5/1 a5/2 c6/2 b5/3 g5/1 d5/4 c6/3 b5/1 g5/2 e5/2 a5/6 g5/1 a5/1 a5/3 g5/1 a5/2 c6/2 b5/2 d6/2 b5/2 g5/2 g#5/2 b5/2 e6/2 d6/2 c6/1 b5/1 a5/6';kB='F G C Am F G E Am'.split();t=0
    T3={9:4,11:3,0:4,2:3,4:3,5:4,7:4}
    def iring(t,ks,g=0):
        for i,k in enumerate(ks):
            b=t+i*4;r,_=kord(k);z=40+(r-40)%12;q=bass(k,28)
            for y in range(8):
                L.not_(2,b+y*.5,.42,q,96 if y%2==0 else 82)
                if not g:
                    for ch in(4,5): L.not_(ch,b+y*.5,.26,z,80 if y%4==0 else 62);L.not_(ch,b+y*.5,.26,z+7,66)
            if g:
                for ch in(4,5):
                    for x,d in((0,1.4),(1.5,.9),(2.5,1.4)):
                        for p in(z,z+7,z+12): L.not_(ch,b+x,d,p,76)
            L.dram(b,{'36':'x.....x.x.x.....','38':'....X.......X...','42':'x.x.x.x.x.x.x.x.' if not g else '................','46':'x...x...x...x...' if g else '................'},.25,88)
            if i%4==0: L.not_(9,b,2,49,96)
            if i%8==7 or len(ks)==4 and i==3: L.dram(b+2,{'38':'x.xx....','48':'....xx..','45':'......x.','41':'.......x'},.25,100)
    def tiga(tx,ks,t): # harmoni gitar kembar di bawah
        P=[0,2,4,5,7,9,11];o=[]
        for w in tx.split():
            n,d=w.split('/')
            if n=='r': o.append(w);continue
            p=nada(n);a=p%12
            if a==8: q=p-4
            else: i=P.index(a);j=i-2;q=p-(a-P[j]) if j>=0 else p-(a+12-P[j])
            o.append((q,float(d)))
        for q in o:
            if isinstance(q,tuple): L.not_(1,t,q[1]*u*.95,q[0],84);t+=q[1]*u
            else: t+=float(q.split('/')[1])*u
    iring(t,kR*2);L.melodi(0,t,R,u,100,0,0,.2,.2);t+=16;L.melodi(0,t,R,u,100,0,0,.2,.2);tiga(R,kR,t);t+=16
    iring(t,kA);L.melodi(0,t,A,u,96,0,.1,.5,.4);t+=32;iring(t,kB,1);L.melodi(0,t,B,u,106,0,.1,.5,.4);t+=32
    iring(t,kR);L.melodi(0,t,R,u,102,0,0,.2,.2);tiga(R,kR,t);t+=16;iring(t,kB,1);L.melodi(0,t,B,u,108,0,.1,.5,.4);tiga(B,kB,t);t+=32
    for ch,v in((4,84),(5,84)):
        for p in(45,52,57): L.not_(ch,t,5,p,v)
    L.not_(2,t,5,33,100);L.not_(9,t,3,49,104);L.not_(9,t,.2,36,110);L.melodi(0,t,'a5/10',u,100,0,0,1,.5);return L

def santai():
    L=Lagu(80,19);L.alat(0,11,127,74,60);L.alat(4,75,88,60,70);L.alat(1,4,76,54,50,60);L.alat(2,32,80,64,15);L.alat(3,24,72,96,50);L.alat(9,8,86,64,35);sw=.08
    A='r/.5 a5/.5 g5/.5 e5/.5 f5/1.5 d5/.5 e5/1 d5/.5 b4/.5 d5/2 r/.5 g5/.5 e5/.5 d5/.5 e5/1 b4/1 c#5/1 e5/.5 g5/.5 e5/2'
    B='f5/1 a5/1 c6/1.5 a5/.5 b5/.5 a5/.5 f5/1 d5/2 e5/.5 g5/.5 b5/1 d6/1 b5/1 a5/1.5 g5/.5 e5/2';ks='Dm9 G13 CM9 A7'.split();t=0
    def iring(t,ks,dr=1):
        for i,k in enumerate(ks):
            b=t+i*4;c=[p for p in susun(k,57)];q=bass(k,33)
            for p in c: L.not_(1,b+.01*c.index(p),1.4,p,64);L.not_(1,b+2.5+sw+.01*c.index(p),1.2,p,54)
            L.not_(2,b,1.3,q,90);L.not_(2,b+1.5+sw,.4,q,66);L.not_(2,b+2,.9,q+7,82);L.not_(2,b+3.5+sw,.4,q+(10 if k!='CM9' else 11),70)
            if dr:
                L.dram(b,{'36':'x.........x.....','38':'....x.......x...','37':'.......o......o.'},.25,80)
                for y in range(8): L.not_(9,b+y*.5+(sw if y%2 else 0),.1,42,58 if y%2==0 else 40)
    iring(t,ks,0);t+=16
    for n,h in enumerate('AABA'):
        iring(t,ks);iring_=None;L.melodi(0 if n!=1 else 3,t,A if h=='A' else B,1,108,0 if n!=1 else -12,.2)
        if n!=1: L.melodi(4,t,A if h=='A' else B,1,78,0,0,.3,.2)
        if h=='B': L.melodi(3,t,'d4/.5 f4/.5 a4/.5 c5/.5 e5/2 g4/.5 b4/.5 f5/1 e5/2 c4/.5 e4/.5 g4/.5 b4/.5 d5/2 a3/.5 e4/.5 g4/.5 c#5/.5 e5/2',1,54)
        t+=16
    iring(t,['Dm9','G13'],1);L.melodi(0,t,'f5/1 a5/1 c6/2 b5/1 a5/1 e5/2',1,80);t+=8
    for i,p in enumerate((36,48,55,59,64,67,74)): L.not_(1 if i>1 else 2,t+i*.06,5,p,66)
    return L

def sawah():
    L=Lagu(108,23);L.alat(0,78,78,66,65);L.alat(1,25,84,44,40);L.alat(2,32,100,64,15);L.alat(3,48,62,64,65);L.alat(4,21,74,88,50);L.alat(9,0,92,64,30);L.alat(5,24,74,90,40)
    A='g5/1 e5/.5 g5/.5 a5/1 g5/1 e5/1 d5/.5 e5/.5 g5/2 a5/1 f5/.5 a5/.5 c6/1 a5/1 g5/3 r/1 e5/1 g5/.5 e5/.5 d5/1 c5/1 e5/1 d5/.5 c5/.5 a4/2 d5/1 e5/.5 f5/.5 e5/1 d5/1 c5/3 r/1';kA='C C F C Am F G C'.split()
    B='a5/1.5 g5/.5 a5/1 c6/1 g5/1 e5/1 c5/2 f5/1 g5/.5 a5/.5 g5/1 f5/1 e5/3 r/1 a5/1.5 g5/.5 a5/1 c6/1 b5/1 g5/1 e5/2 d5/1 f5/1 a5/1 f5/1 g5/3 r/1';kB='F C Dm C F Em Dm G'.split();t=0
    def iring(t,ks,p_=1):
        for i,k in enumerate(ks):
            b=t+i*4;c=susun(k,55);q=bass(k,36)
            for x,v,a in((0,78,0),(1,64,0),(1.5,54,1),(2.5,58,1),(3,68,0),(3.5,52,1)):
                e=c+[c[0]+12]
                for j,p in enumerate(e[::-1] if a else e): L.not_(1,b+x+j*.012,.45,p,v,.004)
            for y in range(8): L.not_(5,b+y*.5,.5,(c+[c[0]+12])[[0,2,3,2,1,2,3,2][y]%(len(c)+1)]+12,40)
            L.not_(2,b,1.4,q,92);L.not_(2,b+2,.9,q+7,84);L.not_(2,b+3,.9,q,76)
            if p_:
                for p in susun(k,60): L.not_(3,b,3.9,p,46)
                L.dram(b,{'36':'x.......x.x.....','39':'................','37':'....x.......x...','70':'x.o.x.o.x.o.x.o.','64':'......x.......x.','63':'...o......o.....'},.25,72)
    iring(t,['C','F','G','C'],0);t+=16
    for n,h in enumerate('ABAB'):
        ks,m=(kA,A) if h=='A' else(kB,B);iring(t,ks);L.melodi(0 if n!=2 else 4,t,m,1,92,0,.15,.2 if n!=2 else 0,.2 if n!=2 else 0)
        if n==3: L.melodi(4,t,m,1,60,-12)
        t+=32
    iring(t,['F','G','C']);L.melodi(0,t,'a5/1 c6/1 a5/1 f5/1 g5/1 b5/1 d6/1 b5/1 c6/4',1,92,0,.1,.2,.2);return L

S={k:globals()[k] for k in('joget','dangdut','keroncong','gamelan','balada','rock','santai','sawah')}
if __name__=='__main__':
    os.makedirs(KELUAR,exist_ok=True)
    for k in sys.argv[1:] or S:
        L=S[k]();m,w,o=f'{KERJA}/{k}.mid',f'{KERJA}/{k}.wav',f'{KELUAR}/{k}.mp3';L.tulis(m);d=L.n*60/L.bpm+2.2
        subprocess.run(['fluidsynth','-ni','-g','.55','-r','44100','-o','synth.reverb.room-size=.55','-F',w,SF,m],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-t',f'{d:.2f}','-af',f'highpass=f=38,acompressor=threshold=-18dB:ratio=2.2:attack=12:release=160,loudnorm=I=-15:TP=-1.5:LRA=9,afade=t=out:st={d-1.8:.2f}:d=1.8,aresample=44100','-c:a','libmp3lame','-b:a','96k','-joint_stereo','1','-map_metadata','-1',o],check=True)
        print(k,round(d,1),'s',os.path.getsize(o)//1024,'KB',flush=True)
