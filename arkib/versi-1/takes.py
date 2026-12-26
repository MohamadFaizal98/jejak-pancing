import sys,sherpa_onnx as so,json,glob,soundfile as sf,numpy as np,os,re,difflib
S=os.path.dirname(os.path.abspath(__file__)); d=glob.glob(S+'/tts/vits*')[0]; part=int(sys.argv[1])
w=S+'/tts/sherpa-onnx-whisper-small'
r=so.OfflineRecognizer.from_whisper(encoder=w+'/small-encoder.int8.onnx',decoder=w+'/small-decoder.int8.onnx',tokens=w+'/small-tokens.txt',language='ms',num_threads=1)
ts=[so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=d+'/ms.onnx',tokens=d+'/tokens.txt',data_dir=d+'/espeak-ng-data',length_scale=ls,noise_scale=ns,noise_scale_w=nw),num_threads=1))) for ls,ns,nw in((1.18,.55,.6),(1.22,.667,.8),(1.15,.4,.5))]
n=lambda s:re.sub(r'[^a-z]','',s.lower())
items=[(k,i,x) for k,t in json.load(open(S+'/script.json')) for i,x in enumerate(re.split(r'(?<=[.?]) ',t))]
for j,(k,i,x) in enumerate(items):
    if j%4!=part: continue
    best=None
    for t in ts:
        a=t.generate(x,sid=0,speed=1.0); y=np.array(a.samples,dtype=np.float32)
        s=r.create_stream(); s.accept_waveform(a.sample_rate,np.concatenate([y,np.zeros(8000,np.float32)])); r.decode_stream(s)
        q=difflib.SequenceMatcher(None,n(x),n(s.result.text),autojunk=False).ratio()
        if best is None or q>best[0]: best=(q,y,s.result.text)
    nz=np.where(abs(best[1])>.01)[0]; y=best[1][max(0,nz[0]-400):nz[-1]+1500]; y=y/abs(y).max()*.8
    sf.write(f'{S}/takes/{k}_{i}.wav',y,22050); json.dump([k,i,x,len(y)/22050,best[0]],open(f'{S}/takes/{k}_{i}.json','w'))
    print(k,i,round(best[0],2),round(len(y)/22050,2),best[2],flush=True)
