# nada (F0), julat nada dan ketepatan sebutan
import sys,glob,numpy as np,soundfile as sf,re,difflib,sherpa_onnx as so
from scipy.signal import resample_poly
from math import gcd
S=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/';w=S+'tts/sherpa-onnx-whisper-small'
R=so.OfflineRecognizer.from_whisper(encoder=w+'/small-encoder.int8.onnx',decoder=w+'/small-decoder.int8.onnx',tokens=w+'/small-tokens.txt',language='ms',num_threads=2)
n=lambda s:re.sub('[^a-z]','',s.lower())
def load(f):
    x,sr=sf.read(f);x=x.mean(1) if x.ndim>1 else x;g=gcd(sr,16000);return resample_poly(x,16000//g,sr//g).astype('float32')
def f0(x,sr=16000):
    o=[]
    for i in range(0,len(x)-1024,320):
        y=x[i:i+1024];
        if np.sqrt((y**2).mean())<.02:continue
        y=y-y.mean();a=np.correlate(y,y,'full')[1023:];a/=a[0]+1e-9;l,h=sr//320,sr//55;k=l+a[l:h].argmax()
        if a[k]>.5:o.append(sr/k)
    return np.array(o or [0])
def asr(x):
    q=R.create_stream();q.accept_waveform(16000,np.concatenate([x,np.zeros(6000,'float32')]));R.decode_stream(q);return q.result.text
def score(f,t):
    x=load(f);h=asr(x);p=f0(x);return round(difflib.SequenceMatcher(None,n(t),n(h),autojunk=False).ratio(),2),round(float(np.median(p))),(round(float(np.percentile(p,10))),round(float(np.percentile(p,90)))),round(len(x)/16000,2),h
if __name__=='__main__':
    T="Namun, kejayaan mengundang dengki. Hang Tuah difitnah, dan Sultan menjatuhkan hukuman mati!"
    for f in sorted(glob.glob(S+'aud/*.wav')):print(f[-6:-4],*score(f,T),flush=True)
