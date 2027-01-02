# sprechen.py zielordner versuche [kürzel...]  -> ziel/roh/<kürzel>_<n>.wav, feste Stimmen aus ref/<figur>.wav + ref/<figur>.txt
import torch,time,sys,os,glob,soundfile as sf
sys.path.insert(0,sys.argv[1]); from zeilen import Z
Z=[(i,t.replace('Cornflakes','Kornflejks').replace('…ich','Ich').replace('WLAN','Weelahn').replace('Shampoo','Schampuh')) for i,t in Z]
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(int(os.environ.get('FAEDEN',4))); os.makedirs(sys.argv[1]+'/roh',exist_ok=True); nur=sys.argv[3:]
m=Qwen3TTSModel.from_pretrained(glob.glob('hf/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-Base/snapshots/*')[0],device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
fig={}
for n in map(int,sys.argv[2].split(',')):
    for k in dict.fromkeys(z[0][0] for z in Z):
        q=[z for z in Z if z[0][0]==k and (not nur or z[0] in nur) and not os.path.exists(f'{sys.argv[1]}/roh/{z[0]}_{n}.wav')]
        if not q:continue
        if k not in fig:fig[k]=m.create_voice_clone_prompt(ref_audio=f'ref/{k}.wav',ref_text=open(f'ref/{k}.txt').read().strip())
        t=time.time();torch.manual_seed(7+n*13);w,sr=m.generate_voice_clone(text=[z[1] for z in q],language=['German']*len(q),voice_clone_prompt=fig[k]*len(q),max_new_tokens=110)
        for z,a in zip(q,w):sf.write(f'{sys.argv[1]}/roh/{z[0]}_{n}.wav',a,sr)
        print(k,n,len(q),'Sätze',round(time.time()-t),'s',flush=True)
