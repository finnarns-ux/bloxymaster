# schneidet Stille ab, färbt Stimmen, schreibt Zeiten + Lautstärkekurve
import json,wave,subprocess,re,numpy as np
from zeilen import Z
from concurrent.futures import ThreadPoolExecutor
SR=44100
def lade(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
def pitch(f,ht,o,extra=''):subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af',f'rubberband=pitch={2**(ht/12):.4f}:formant=shifted{extra}','-ar','44100','-ac','1',o],check=True);return lade(o)
def hall(x,staerke,laenge=.5,seed=1):
    r=np.random.default_rng(seed);n=int(laenge*SR);ir=r.standard_normal(n)*np.exp(-np.arange(n)/SR*9/laenge*.7);ir=np.convolve(ir,np.ones(12)/12,'same');ir/=np.sqrt((ir**2).sum());y=np.concatenate([x,np.zeros(n)]);N=2**int(np.ceil(np.log2(len(y)+n)));return y+staerke*np.fft.irfft(np.fft.rfft(y,N)*np.fft.rfft(ir,N))[:len(y)]
def eine(z):
    i=z[0];f=f'v/{i}.wav';J=json.load(open(f'v/{i}.json'));al=J['al'];C=al['characters'];S=al['character_start_times_seconds'];En=al['character_end_times_seconds']
    if i[0]=='b':x=pitch(f,3.5,f'v/{i}_p.wav')
    elif i in('m7','m8'):x=pitch(f,8,f'v/{i}_p.wav')
    elif i in('m2','m4','m5','t2'):
        a=pitch(f,-3,f'v/{i}_p.wav');t=np.arange(len(a))/SR;x=np.tanh(1.5*a*(1+.08*np.sin(2*np.pi*31*t))/max(abs(a).max(),.01))*.6
    elif i[0]=='m':
        a=pitch(f,-5,f'v/{i}_p.wav');b=pitch(f,-12,f'v/{i}_q.wav');n=min(len(a),len(b));a,b=a[:n],b[:n];t=np.arange(n)/SR;rau=1+.22*np.sin(2*np.pi*31*t+2*np.sin(2*np.pi*7*t));x=np.tanh(2.6*(a*rau+.5*b)/max(abs(a).max(),.01))*.6
    elif i[0]=='t':
        a=pitch(f,-6,f'v/{i}_p.wav');b=pitch(f,-12,f'v/{i}_q.wav');n=min(len(a),len(b));x=np.tanh(2.2*(a[:n]+.5*b[:n])/max(abs(a).max(),.01))*.6
    else:x=lade(f)
    h=np.array([np.sqrt((x[k:k+441]**2).mean()) for k in range(0,len(x)-441,441)]);an=np.where(h>.07*h.max())[0];a0=max(0,an[0]/100-.04);a1=min(len(x)/SR,an[-1]/100+.12);x=x[int(a0*SR):int(a1*SR)];n=len(x);r=np.ones(n);r[:400]=np.linspace(0,1,400);r[-2500:]=np.linspace(1,0,2500);x=x*r
    akt=x[abs(x)>.02];x=x*((.13 if i in('m4','m5') else .16)/np.sqrt((akt**2).mean()));x=np.tanh(x*1.1)/1.1
    e=np.array([np.sqrt((x[k:k+441]**2).mean()) for k in range(0,len(x)-441,441)]);e=e/np.percentile(e,95)
    y=hall(x,.12 if i[0] not in 'mt' or i in('m7','m8','m2','m4','m5','t2') else .32)
    w=wave.open(f'v/{i}_f.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());w.close()
    b=[];tief=0
    for c,s,q in zip(C,S,En):
        if c=='[':tief=1
        if not tief:b.append([c,round(s-a0,3),round(q-a0,3)])
        if c==']':tief=0
    while b and b[0][0]==' ':b.pop(0)
    return i,{'text':''.join(q[0] for q in b),'dauer':round(n/SR,3),'b':b,'e':[round(float(min(q,1.3)),2) for q in e]}
with ThreadPoolExecutor(4) as p:D=dict(p.map(eine,Z))
json.dump(D,open('web/stimmen.json','w'),ensure_ascii=False);print({k:v['dauer'] for k,v in D.items()},'Summe',round(sum(v['dauer'] for v in D.values()),1))
