import sherpa_onnx as so,soundfile as sf,json,difflib,re
from scipy.signal import resample_poly
S=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/';w=S+'tts/sherpa-onnx-whisper-small'
r=so.OfflineRecognizer.from_whisper(encoder=w+'/small-encoder.int8.onnx',decoder=w+'/small-decoder.int8.onnx',tokens=w+'/small-tokens.txt',language='ms',num_threads=1)
x,sr=sf.read(S+'output/mixn.wav');x=x.mean(1);n=lambda s:re.sub('[^a-z]','',s.lower())
for s in json.load(open(S+'r/tl.json'))['subs']:
    y=resample_poly(x[int((s['t']-.2)*sr):int((s['t']+s['d']+.3)*sr)],1,3).astype('float32');q=r.create_stream();q.accept_waveform(16000,y);r.decode_stream(q);print(round(difflib.SequenceMatcher(None,n(s['x']),n(q.result.text),autojunk=False).ratio(),2),q.result.text,flush=True)
