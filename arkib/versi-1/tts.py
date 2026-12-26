import sys,sherpa_onnx as so, onnx, json, glob, soundfile as sf, numpy as np, os
S=os.path.dirname(os.path.abspath(__file__)); d=glob.glob(S+'/tts/vits*')[0]
src=glob.glob(d+'/id_ID*.onnx')[0]; ms=d+'/ms.onnx'
if sys.argv[1]=='ms':
  m=onnx.load(src); del m.metadata_props[7:]
  for p in m.metadata_props:
      if p.key=='voice': p.value='ms'
  onnx.save(m,ms)
def mk(x): return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=x,tokens=d+'/tokens.txt',data_dir=d+'/espeak-ng-data',length_scale=1.12,noise_scale=.6,noise_scale_w=.7),num_threads=2),max_num_sentences=1))
w=glob.glob(S+'/tts/sherpa-onnx-whisper-small')[0]
r=so.OfflineRecognizer.from_whisper(encoder=w+'/small-encoder.onnx',decoder=w+'/small-decoder.onnx',tokens=w+'/small-tokens.txt',language='ms',num_threads=2)
for tag,x in [z for z in (('ms',ms),('id',src)) if z[0]==sys.argv[1]]:
    t=mk(x); tot=0
    for k,txt in json.load(open(S+'/script.json')):
        a=t.generate(txt,sid=0,speed=1.0); y=np.array(a.samples); sf.write(f'{S}/vo/{tag}_{k}.wav',y,a.sample_rate)
        s=r.create_stream(); s.accept_waveform(a.sample_rate,y); r.decode_stream(s); L=len(y)/a.sample_rate; tot+=L
        print(tag,k,round(L,2),round(float(abs(y).max()),2),s.result.text)
    print(tot)
