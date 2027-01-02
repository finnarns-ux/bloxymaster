import torch,time,sys,glob,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2)
T="Ich schlafe doch gar nicht. Ich mache nur kurz die Augen zu. Lass die Fernbedienung liegen, das gucke ich gerade. Und mach bitte das Licht aus."
D="German father, about forty-five, lying on the sofa, half asleep and very cosy. Warm, deep, slightly husky voice, sleepy and a bit grumpy but lovable, natural everyday speech, slow but clear pronunciation, calm, no acting, no shouting. Close dry microphone."
m=Qwen3TTSModel.from_pretrained(glob.glob('hf/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-VoiceDesign/snapshots/*')[0],device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
open('ent/papa.txt','w').write(T)
for s in range(3):
    t=time.time();torch.manual_seed(500+s);w,sr=m.generate_voice_design(text=T,instruct=D,language='German',max_new_tokens=150);sf.write(f'ent/papa{s}.wav',w[0],sr);print(s,round(len(w[0])/sr,1),'s in',round(time.time()-t),flush=True)
