# monster.py ziel versuche figuren -> Monster entwerfen, alle Sätze einer Figur in einem Take (Stimme bleibt gleich)
import torch,time,sys,glob,os,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(int(os.environ.get('FAEDEN',2)))
D={
'm':("Ich werde dich fressen! ... Ich bin der Schrecken der Nacht! ... Was soll das heißen? ... Du gehörst zu mir! ... Das sag ich meiner Mama! ... Deine Füße stinken.","Big furry cartoon monster, German voice actor, very deep booming gravelly theatrical voice, arrogant and dramatic like a bad opera villain. He starts huge and threatening, then gets more and more offended, and at the line about his Mama his voice cracks and he whines like a little boy. Expressive comedy acting, clear German pronunciation, close dry microphone.",250),
'b':("Hihi. Der war gut. ... Ach so. ... Wer frisst ihn jetzt?","Small slimy cartoon monster, German voice actor, slow, dopey, good-natured and a bit dim, soft nasal goofy mid-high voice, drawling, long vowels, innocent, funny, clear German pronunciation, close dry microphone.",130),
'a':("Wer hat mein Baby beleidigt? ... Und warum bist du noch wach? ... Ruhe!","Tiny but terrifying monster mother, older German woman, strict angry mum voice, raspy and sharp, first icy and slow, then scolding, finally one loud bark. Comedy acting, clear German pronunciation, close dry microphone.",130)}
os.makedirs(sys.argv[1],exist_ok=True)
m=Qwen3TTSModel.from_pretrained(glob.glob('hf/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-VoiceDesign/snapshots/*')[0],device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
for s in range(int(sys.argv[2])):
    for k in sys.argv[3]:
        t=time.time();torch.manual_seed(900+s*7);w,sr=m.generate_voice_design(text=D[k][0],instruct=D[k][1],language='German',max_new_tokens=D[k][2]);sf.write(f'{sys.argv[1]}/{k}{s}.wav',w[0],sr);print(k,s,round(len(w[0])/sr,1),'s Ton in',round(time.time()-t),'s',flush=True)
