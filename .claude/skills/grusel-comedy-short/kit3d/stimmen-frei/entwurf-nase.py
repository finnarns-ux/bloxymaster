# näselnde Teenagerstimmen: mehrere Beschreibungen mal mehrere Versuche -> ent/n<beschreibung><versuch>.wav
import torch,time,sys,glob,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
T="Alter. Schuhe aus, du Vollpfosten. Ich hab morgen Mathe, juckt auch keinen. Boah, nerv nicht."
D={'a':"A fourteen-year-old German boy with a permanently blocked, stuffy nose. Very nasal, pinched, high and slightly squeaky voice that sounds like it comes out of his nose. Bored, annoyed, sarcastic, talks quickly and casually, falling sentence endings. Bright, thin, dry sound, close microphone.",
'b':"Extremely nasal, whiny, nerdy teenage boy voice, high-pitched and reedy, voice cracks in puberty. Speaks through his nose as if he has a cold. Deadpan, unimpressed, cheeky, talks fast like to friends. Native German speaker. Funny cartoon character, but natural and never excited.",
'c':"Funny animated-comedy teenage boy, nasal bratty voice with a piercing bright twang, squeaky and scratchy, tight throat, lazy drawl on the vowels, totally relaxed and disrespectful. Native German speaker, brisk tempo.",
'd':"Snotty teenage boy, strongly nasal twang, medium-high pitch, sounds congested, sneering and mocking, dry humour, slightly hoarse, quick casual street German, every sentence ends flat and bored."}
m=Qwen3TTSModel.from_pretrained(glob.glob('hf/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-VoiceDesign/snapshots/*')[0],device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
for s in map(int,sys.argv[1].split(',')):
    for k in sys.argv[2:] or D:
        t=time.time();torch.manual_seed(200+s);w,sr=m.generate_voice_design(text=T,instruct=D[k],language='German',max_new_tokens=180);sf.write(f'ent/n{k}{s}.wav',w[0],sr);print(k,s,round(len(w[0])/sr,1),'s Ton in',round(time.time()-t),'s',flush=True)
