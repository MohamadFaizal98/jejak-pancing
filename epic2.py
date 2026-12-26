import torch,json,re,soundfile as sf
torch.set_num_threads(4)
if not hasattr(torch.jit,"script"): torch.jit.script=lambda f=None,*a,**k:f
from voxcpm import VoxCPM
S=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/';m=VoxCPM.from_pretrained(S+'vox2',load_denoiser=False,optimize=False)
b="Lelaki Melayu Malaysia, loghat Melayu Malaysia, suara garau, dalam dan rendah, pencerita epik, "
E_={'s1':b+"megah dan penuh misteri, perlahan",'s2':b+"penuh kagum, perlahan",'s3':b+"berani dan bersemangat",'s4':b+"tegang dan megah",'s5':b+"megah dan bangga",'s6':b+"gelap dan suram",'s7':b+"marah dan menggegarkan",'s8':b+"dramatik, tegang dan pilu, perlahan",'s9':b+"tenang, mendalam, penuh renungan",'s10':b+"sangat megah, penuh semangat, perlahan"}
it=[(k,i,x) for k,t in json.load(open(S+'script.json')) for i,x in enumerate(re.split(r'(?<=[.?]) ',t))]
LOW=json.load(open(S+'low.json'))
for s in (4,5,6,7):
  for k,i,x in it:
    if f'{k}_{i}' not in LOW: continue
    torch.manual_seed(100*s+i);w=m.generate(text=f"({E_[k]}){x}",reference_wav_path=S+'ref/m1.wav',cfg_value=2.0,inference_timesteps=10)
    sf.write(f'{S}epic/{k}_{i}_{s}.wav',w,m.tts_model.sample_rate);print('OK',k,i,s,flush=True)
