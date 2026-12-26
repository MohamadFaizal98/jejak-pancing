import sys,json,re,os,numpy as np,soundfile as sf
import judge as j
from scipy.signal import resample_poly
S=j.S
LID={l.split()[0]:float(l.split()[-1]) for f in('lid1.txt','lid2.txt') if os.path.exists(S+f) for l in open(S+f)}
for k,i,x in [(k,i,x) for k,t in json.load(open(S+'script.json')) for i,x in enumerate(re.split(r'(?<=[.?]) ',t))]:
    c=[]
    for s in range(1,8):
        f=f'{S}epic/{k}_{i}_{s}.wav'
        if not os.path.exists(f):continue
        q,med,(lo,hi),L,h=j.score(f,x);cps=len(x)/L
        c.append((q-.45*max(0,.95-LID[f'{k}_{i}_{s}.wav'])-.0012*max(0,med-150)-.02*max(0,cps-15)-.03*max(0,8-cps),s,q,med,(lo,hi),L,h))
    if not c:continue
    b=max(c);y,sr=sf.read(f'{S}epic/{k}_{i}_{b[1]}.wav');F=int(round(100*min(1.15,max(1.05,b[3]/118))));y=resample_poly(y,F,100)
    z=np.where(abs(y)>.012*abs(y).max()/.5)[0];y=y[max(0,z[0]-1200):z[-1]+4000];y=y/abs(y).max()*.8
    n=int(.004*sr);y[:n]*=np.linspace(0,1,n);y[-3000:]*=np.linspace(1,0,3000)
    sf.write(f'{S}best/{k}_{i}.wav',y,sr);json.dump([k,i,x,len(y)/sr,b[2]],open(f'{S}best/{k}_{i}.json','w'))
    print(k,i,'ambil',b[1],'x',F,'tepat',b[2],'melayu',LID[f'{k}_{i}_{b[1]}.wav'],'nada',[(a[1],a[3]) for a in c],'saat',round(len(y)/sr,2),'|',b[6],flush=True)
