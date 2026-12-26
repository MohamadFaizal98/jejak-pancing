import json,glob,os,re
S=os.path.dirname(os.path.abspath(__file__))
T={}
for f in glob.glob(S+'/best/*.json'):
    k,i,x,L,q=json.load(open(f)); T[(k,i)]=(x,L)
shots=[('title',[],5.6,0,0),
('harbour',[('s1',0),('s1',1)],0,.9,.8),('friends',[('s2',0),('s2',1),('s2',2)],0,.8,1.3),
('pirates',[('s3',0)],0,.9,.8),('court',[('s3',1)],0,.6,.8),
('gate',[('s4',0)],0,1.1,1.0),('keris',[('s4',1)],0,.5,1.4),('map',[('s5',0)],0,.8,1.4),
('fitnah',[('s6',0),('s6',1)],0,.9,.6),('hidden',[('s6',2)],0,.5,1.0),
('amok',[('s7',0),('s7',1)],0,1.2,1.2),('duel',[('s8',0),('s8',1),('s8',2)],0,.8,2.2),
('choice',[('s9',0),('s9',1)],0,.9,1.0),('ending',[('s10',0),('s10',1)],0,1.0,2.6),('credits',[],6.5,0,0)]
gap={('s8',1):2.0,('s8',2):1.1,('s10',1):1.0,('s2',1):.6,('s9',1):1.0,('s1',1):.6}
import subprocess
def segs(f,g):   # permulaan setiap frasa selepas senyap >= g saat
    o=subprocess.run(['ffmpeg','-hide_banner','-i',S+'/best/'+f+'.wav','-af',f'silencedetect=n=-32dB:d={g}','-f','null','-'],capture_output=True,text=True).stderr
    return [float(x) for x in re.findall(r'silence_end: ([0-9.]+)',o)]
N4=[x for x in segs('s2_2',.3) if x<T[('s2',2)][1]-.3][-4:];M3=[x for x in segs('s5_0',.16) if x<T[('s5',0)][1]-.3][-3:]
print('nama',N4,'peta',M3)
t=0;out=[];subs=[]
for n,sent,fix,lead,tail in shots:
    st=t; cues=[]
    if fix: t+=fix
    else:
        t+=lead
        for j,s in enumerate(sent):
            if j: t+=gap.get(s,.5)
            x,L=T[s]; cues.append([round(t-st,3),round(L,3)]); subs.append(dict(t=round(t,3),d=round(L,3),x=x,f=f'{s[0]}_{s[1]}.wav')); t+=L
        t+=tail
    if n=='gate' and t-st<6.85: t=st+6.85
    if n=='pirates' and t-st<5.0: t=st+5.0
    sh=0
    if n=='duel': sh=max(0,cues[2][0]-9.673)
    out.append(dict(n=n,t=round(st,3),d=round(t-st,3),c=cues,sh=round(sh,3),nm=N4 if n=='friends' else M3 if n=='map' else 0))
json.dump(dict(total=round(t,3),shots=out,subs=subs),open(S+'/r/tl.json','w'))
for o in out: print(o)
print(t)
