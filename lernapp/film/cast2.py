import torch,time,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
m=Qwen3TTSModel.from_pretrained('m/Qwen3-TTS-12Hz-1.7B-VoiceDesign',device_map='cpu',dtype=torch.bfloat16)
C=' Native German speaker, clean standard German without any foreign accent. Close studio microphone, clean recording, no background noise.'
MI=['A young woman around 25 with a warm, relaxed, medium-low voice. She explains things like a good friend in a podcast: calm, natural, friendly, with a smile and gentle humour, natural sentence melody.',
'Professional German female audiobook narrator, early thirties, warm alto voice, natural storytelling, clear, confident, subtle humour, relaxed medium pitch.',
'A young woman in her mid twenties, natural conversational speaking voice, medium pitch, dry humour, relaxed and confident, like a popular knowledge podcaster.',
'Female voice, 28 years old, soft warm timbre, medium-low pitch, documentary presenter for young people, engaged and friendly, natural pauses, not exaggerated.']
KL=['A young male comedian, about 22, light tenor voice, cheeky, self-confident and a bit scatterbrained, natural comic timing, conversational, medium pitch.',
'Male voice actor for an animated film, playing a lovable goofy sidekick. Slightly nasal, warm, funny, playful, medium-high male pitch, natural and clear, not shrill.',
'A teenage boy, about 16, casual and cheeky, warm voice, joking with friends, natural conversational delivery, medium pitch.',
'A quirky, charming male character voice, slightly raspy, amused, theatrical but relaxed, medium male pitch, clear articulation.']
TM='Ein guter Text ist aufgebaut wie ein gutes Video. Alles kommt in der richtigen Reihenfolge! Und weißt du, was ganz oben steht? Genau, der Titel.'
TK='Fertig! Alles drin! Das ist Kunst! Und wie komme ich von einem Kapitel zum nächsten? Äh, ich meine: Ich habe alles verstanden!'
for s in (1,2):
    torch.manual_seed(s); t=time.time()
    w,sr=m.generate_voice_design(text=[TM]*4+[TK]*4,language=['German']*8,instruct=[x+C for x in MI+KL],max_new_tokens=260)
    for i,x in enumerate(w): sf.write(f"cast2/{'MK'[i//4]}{i%4}_{s}.wav",x,sr)
    print(s,time.time()-t,[round(len(x)/sr,1) for x in w],flush=True)
