import torch,time,sys,glob,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2)
T="Bruno, kommst du bitte mal? Ich habe den ganzen Tag gearbeitet, und keiner hilft mir. So geht das nicht weiter. Setz dich hin, es gibt gleich Essen."
D="German mother, about forty. Natural warm low female voice, mezzo to alto range, fairly deep for a woman, brisk and dry, a little tired and ironic, loving but strict. Natural everyday conversation at the kitchen table, clear pronunciation, lively melody, not shrill, not high-pitched, no shouting, no cartoon voice. Close dry microphone."
m=Qwen3TTSModel.from_pretrained(glob.glob('hf/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-VoiceDesign/snapshots/*')[0],device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
open('ent/mutter.txt','w').write(T)
for s in range(3):
    t=time.time();torch.manual_seed(700+s);w,sr=m.generate_voice_design(text=T,instruct=D,language='German',max_new_tokens=160);sf.write(f'ent/mutter{s}.wav',w[0],sr);print(s,round(len(w[0])/sr,1),'s in',round(time.time()-t),flush=True)
