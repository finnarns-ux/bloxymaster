import json,numpy as np,soundfile as sf,voice
S=json.load(open('scripts.json')); T=voice.Lazy()
for v,d in S.items():
    x=[np.zeros(int(44100*.75),'f4')]; n=len(x[0]); L=[]
    for i,(w,t) in enumerate(d['lines']):
        a=voice.synth(T,w,t); L.append(dict(w=w,t=t,s=n/44100,e=(n+len(a))/44100)); x.append(a); n+=len(a)
        p=np.zeros(int(44100*(.42 if i<len(d['lines'])-1 else 1.7)),'f4'); x.append(p); n+=len(p)
    x=np.concatenate(x); dur=round(len(x)/44100*30)/30; x=np.resize(x,int(dur*44100)) if len(x)>=int(dur*44100) else np.pad(x,(0,int(dur*44100)-len(x)))
    k=1470; e=[float(np.sqrt((x[max(0,j*k-400):j*k+k+400]**2).mean())) for j in range(int(dur*30)+1)]; m=max(e)
    json.dump(dict(title=d['title'],dur=dur,lines=L,env=[round(min(1,q/m*1.15),3) for q in e]),open(f'work/{v}.json','w'),ensure_ascii=False)
    sf.write(f'work/{v}_voice.wav',x,44100); print(v,round(dur,1))
