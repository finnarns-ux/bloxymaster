import torch,time,json,sys,os,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
m=Qwen3TTSModel.from_pretrained('m/Qwen3-TTS-12Hz-1.7B-Base',device_map='cpu',dtype=torch.bfloat16)
src=open('cast2.py').read(); TM=src.split("TM='")[1].split("'\n")[0]; TK=src.split("TK='")[1].split("'\n")[0]
REF={'M':('cast2/M2_2.wav',TM),'K':('cast2/K1_2.wav',TK)}
P={w:m.create_voice_clone_prompt(ref_audio=a,ref_text=t,x_vector_only_mode=False) for w,(a,t) in REF.items()}
S=json.load(open('../film/scripts.json')); J=[(v,i,w,t) for v,d in S.items() for i,(w,t) in enumerate(d['lines'])]
NEU=set('diagramm_5 hauptteil_5 konjunktiv_1 einleitung_6 einleitung_4 hauptteil_3 diagramm_2 diagramm_4 hauptteil_4 einleitung_12 aufbau_2 schluss_8 schluss_6 konjunktiv_3 konjunktiv_6 aufbau_14 aufbau_13'.split())
J=[j for j in J if j[2]=='K' or f'{j[0]}_{j[1]}' in NEU]
for take in map(int,sys.argv[1].split(',')):
    for w in 'KM':
        L=sorted([j for j in J if j[2]==w and not os.path.exists(f'takes/{j[0]}_{j[1]}_{take}.wav')],key=lambda j:len(j[3]))
        for a in range(0,len(L),11):
            b=L[a:a+11]; torch.manual_seed(take*1000+a); t0=time.time()
            x,sr=m.generate_voice_clone(text=[j[3] for j in b],language=['German']*len(b),voice_clone_prompt=P[w]*len(b),max_new_tokens=int(60+max(len(j[3]) for j in b)*1.6))
            for j,y in zip(b,x): sf.write(f'takes/{j[0]}_{j[1]}_{take}.wav',y,sr)
            print(take,w,a,round(time.time()-t0),'s',round(sum(len(y) for y in x)/sr,1),flush=True)
print('FERTIG',flush=True)
