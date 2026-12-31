# Stimmen für Jule, Herrn Krause und das Etwas im Schrank: entwurf-leute.py 0,1 jos -> ent/<figur>y<versuch>.wav. Beste nach ref/<figur>.wav kopieren
import torch,time,sys,glob,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2)
D={'j':("Pizza. Hier steht, für den im Schrank. Ein Knopf, echt jetzt? Geizkragen. Eine hab ich noch.","Young German woman, about nineteen, pizza delivery driver on a night shift. Extremely bored, flat, deadpan, slightly low and husky voice, chewing gum, slow lazy vowels, every sentence falls at the end. Natural everyday speech, dry close microphone."),
'o':("Guten Abend. Krause mein Name, ich wohne hier nebenan. Ich habe da eben etwas gehört. Das gefällt mir gar nicht, junger Mann.","Grumpy elderly German man, seventy-five, male baritone voice, hoarse and raspy, dry throat. Nosy neighbour who is alarmed and bossy, speaks fast, natural conversational tone, not shouting, clearly a man. Close microphone."),
's':("Stimmt so. Vielleicht? Guten Abend, das ist sehr freundlich von Ihnen. Ich wohne nur im Schrank.","Polite German man with a very soft, warm, deep and velvety voice. Speaks quietly and slowly, a little shy, extremely courteous, slightly too friendly. Calm, close to the microphone.")}
m=Qwen3TTSModel.from_pretrained(glob.glob('hf/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-VoiceDesign/snapshots/*')[0],device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
for s in map(int,sys.argv[1].split(',')):
    for k in sys.argv[2]:
        t=time.time();torch.manual_seed(300+s);w,sr=m.generate_voice_design(text=D[k][0],instruct=D[k][1],language='German',max_new_tokens=170);sf.write(f'ent/{k}y{s}.wav',w[0],sr);open(f'ent/{k}y.txt','w').write(D[k][0]);print(k,s,round(len(w[0])/sr,1),'s Ton in',round(time.time()-t),'s',flush=True)
