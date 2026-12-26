import torch,librosa,sys,re
if not hasattr(torch.jit,"script"): torch.jit.script=lambda f=None,*a,**k:f
from transformers import WhisperForConditionalGeneration as M,WhisperProcessor as P
n='openai/whisper-small';p=P.from_pretrained(n);m=M.from_pretrained(n).eval()
i,j=[p.tokenizer.convert_tokens_to_ids(x) for x in('<|ms|>','<|id|>')]
for f in sys.argv[1:]:
    y,_=librosa.load(f,sr=16000);x=p(y,sampling_rate=16000,return_tensors='pt').input_features
    with torch.no_grad():l=m(x,decoder_input_ids=torch.tensor([[m.config.decoder_start_token_id]])).logits[0,0]
    q=l.softmax(-1);print(f.split('/')[-1],'ms',round(q[i].item(),3),'id',round(q[j].item(),3),'ms/(ms+id)',round((q[i]/(q[i]+q[j])).item(),2),flush=True)
