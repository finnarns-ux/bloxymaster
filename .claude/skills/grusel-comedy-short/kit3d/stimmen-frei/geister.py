# geister.py ziel versuche figuren -> Nebenfiguren direkt entwerfen: ein Text mit allen Sätzen der Figur, damit die Stimme gleich bleibt
import torch,time,sys,glob,os,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(int(os.environ.get('FAEDEN',2)))
D={
'g':("Das ist Parfüm! ... Dann mach es doch besser!","Vain German amateur actor, about fifty, playing Count Dracula in a cheap ghost train. Deep, theatrical baritone with rolling R, but deeply offended, pouting and whining like an insulted diva. Comedy, expressive melody, clear German, close dry microphone."),
'h':("Ich koche dich zur Suppe! Hihihihi!","Older German woman, about sixty-five, playing a cartoon witch in a cheap ghost train. Scratchy, croaky, high cackling voice, sing-song, gleeful and mischievous, funny rather than scary, clear German pronunciation, medium volume, close dry microphone."),
'm':("Uuuuuuh! Uuuuuuuuh!","Chubby middle-aged German man pretending to be a ghost for children. Long, wobbly, hollow howling 'uuuh' that slides up and down, a bit tired and unconvincing, silly comedy, close dry microphone."),
'a':("Aaaaaaah! Nein! Aaaaaaaah!","Adult German man screaming in panic in a cartoon comedy, long high terrified scream, voice cracking, funny, close microphone."),
'w':("Aaaaaaah! Nein! Aaaaaaaah!","Older German woman screaming in panic in a cartoon comedy, long shrill scratchy scream, funny, close microphone.")}
os.makedirs(sys.argv[1],exist_ok=True)
m=Qwen3TTSModel.from_pretrained(glob.glob('hf/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-VoiceDesign/snapshots/*')[0],device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
for s in range(int(sys.argv[2])):
    for k in sys.argv[3]:
        t=time.time();torch.manual_seed(500+s*7);w,sr=m.generate_voice_design(text=D[k][0],instruct=D[k][1],language='German',max_new_tokens=90);sf.write(f'{sys.argv[1]}/{k}{s}.wav',w[0],sr);print(k,s,round(len(w[0])/sr,1),'s Ton in',round(time.time()-t),'s',flush=True)
