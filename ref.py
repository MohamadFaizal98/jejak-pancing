import torch,time,soundfile as sf
torch.set_num_threads(4)
if not hasattr(torch.jit,"script"): torch.jit.script=lambda f=None,*a,**k:f
from voxcpm import VoxCPM
S=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/';m=VoxCPM.from_pretrained(S+'vox2',load_denoiser=False,optimize=False)
T="Inilah kisah seorang pahlawan Melayu. Namanya kekal disebut, dari zaman ke zaman."
D={'m':"Lelaki tua Melayu Malaysia, suara bass yang sangat garau dan dalam, nada rendah, perlahan, penuh wibawa, pencerita legenda epik",
'n':"Elderly Malaysian Malay man, very low-pitched gravelly bass voice, solemn, grand and commanding legendary storyteller, slow"}
for s in range(1,5):
  for k,d in D.items():
    torch.manual_seed(s*7);w=m.generate(text=f"({d}){T}",cfg_value=2.0,inference_timesteps=10);sf.write(f'{S}ref/{k}{s}.wav',w,m.tts_model.sample_rate);print('OK',k,s,flush=True)
