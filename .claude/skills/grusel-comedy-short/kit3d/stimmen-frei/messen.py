# misst: richtig verstanden? Tonhöhe, Lebendigkeit, Tempo. aufruf: messen.py datei "text" ...
import sys,glob,torch,torchaudio,numpy as np,soundfile as sf,re,librosa,json
from transformers import Wav2Vec2ForCTC,Wav2Vec2Processor
P=glob.glob('hf/hub/models--jonatasgrosman*/snapshots/*')[0]; pr=Wav2Vec2Processor.from_pretrained(P); mo=Wav2Vec2ForCTC.from_pretrained(P).eval(); vok=pr.tokenizer.get_vocab()
def glatt(t):return re.sub(r'\s+',' ',re.sub(r'[^a-zäöüß ]','',t.lower())).strip()
def laden(f):
    x,sr=sf.read(f); x=x if x.ndim==1 else x.mean(1); return librosa.resample(x.astype(np.float32),orig_sr=sr,target_sr=16000)
@torch.no_grad()
def hoeren(x):
    i=pr(x,sampling_rate=16000,return_tensors='pt').input_values; lp=torch.log_softmax(mo(i).logits,-1); return lp,pr.batch_decode(lp.argmax(-1))[0].lower()
def fehler(a,b): # Buchstaben-Fehlerquote
    d=np.arange(len(b)+1)
    for i,c in enumerate(a,1):
        v=d.copy();d[0]=i
        for j,e in enumerate(b,1):d[j]=min(v[j]+1,d[j-1]+1,v[j-1]+(c!=e))
    return d[-1]/max(1,len(a))
def zeiten(x,text): # Zeit pro Buchstabe (forced alignment)
    lp,_=hoeren(x); t=glatt(text).replace('ß','s').replace(' ','|'); ids=[vok[c] if c in vok else vok[c.upper()] for c in t]; a,s=torchaudio.functional.forced_align(lp,torch.tensor([ids]),blank=vok.get('<pad>',0)); sp=torchaudio.functional.merge_tokens(a[0],s[0].exp(),blank=vok.get('<pad>',0)); q=len(x)/16000/lp.shape[1]; return [(c,p.start*q,p.end*q) for c,p in zip(t,sp)],float(np.mean([p.score for p in sp]))
def werte(f,text):
    x=laden(f);lp,h=hoeren(x);f0,v,_=librosa.pyin(x,fmin=60,fmax=600,sr=16000,frame_length=1024);f0=f0[~np.isnan(f0)];st=12*np.log2(f0/np.median(f0)); return dict(fehler=round(fehler(glatt(text),glatt(h)),3),hz=int(np.median(f0)),melodie=round(float(np.percentile(st,90)-np.percentile(st,10)),1),tempo=round(len(glatt(text).split())/(len(x)/16000),2),hoert=h)
if __name__=='__main__':
    for f,t in zip(sys.argv[1::2],sys.argv[2::2]):print(f,json.dumps(werte(f,t),ensure_ascii=False))
