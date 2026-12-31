# Stimmen für Storytime: n = Erzähler in Ich-Form, g = beleidigter Einbrecher -> ent/<figur>y<versuch>.wav
import torch,time,sys,glob,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2)
D={'n':("Also, ich sag mal so. Das war ein ganz normaler Dienstag. Ich hatte Hunger, es war spät, und dann stand da dieser Typ in der Küche. Ehrlich, ich war nicht mal überrascht.","Young German man, about twenty-five, telling friends a funny true story. Relaxed, natural, slightly cheeky and ironic, dry humour, a hint of a smile in his voice, normal conversational speed, clear pronunciation, not a radio announcer. Warm medium-low voice, close dry microphone."),
'g':("Guten Abend. Ich bin von Beruf Einbrecher, und das schon seit zwanzig Jahren. Aber so eine Küche habe ich noch nie gesehen. Das ist wirklich sehr traurig.","German man, about fifty, very deep, dark, gravelly bass voice with a theatrical, slightly offended and pompous manner, like a vain old stage actor. Speaks distinctly, natural, not shouting, no monster effects. Close dry microphone.")}
m=Qwen3TTSModel.from_pretrained(glob.glob('hf/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-VoiceDesign/snapshots/*')[0],device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
for s in map(int,sys.argv[1].split(',')):
    for k in sys.argv[2]:
        t=time.time();torch.manual_seed(300+s);w,sr=m.generate_voice_design(text=D[k][0],instruct=D[k][1],language='German',max_new_tokens=170);sf.write(f'ent/{k}y{s}.wav',w[0],sr);open(f'ent/{k}y.txt','w').write(D[k][0]);print(k,s,round(len(w[0])/sr,1),'s Ton in',round(time.time()-t),'s',flush=True)
