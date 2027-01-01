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
def kurz(x,mx): # lange Pausen im Satz kürzen, Zeiten mitführen
    h=np.array([np.sqrt((x[k:k+441]**2).mean()) for k in range(0,len(x)-441,441)]);leise=h<.045*h.max();raus=[];k=0
    while k<len(h):
        if leise[k]:
            j=k
            while j<len(h) and leise[j]:j+=1
            if (j-k)/100>mx and j<len(h):raus.append((k/100+mx/2,j/100-mx/2))
            k=j
        else:k+=1
    te=[];p=0
    for a,b in raus:te.append(x[int(p*SR):int(a*SR)]);p=b
    te.append(x[int(p*SR):]);o=te[0]
    for q in te[1:]:
        f=300;r=np.linspace(0,1,f);o=np.concatenate([o[:-f],o[-f:]*(1-r)+q[:f]*r,q[f:]])
    return o,lambda t:t-sum(max(0,min(t,b)-a) for a,b in raus)
TE={'t':1.08,'n':1.08,'m':1.07,'b':1.08,'a':1.07}; LU={'t':.19,'n':.2,'m':.2,'b':.16,'a':.2}; HT={k:0 for k in 'ntmba'}; HI={'m1':-5,'m2':-4,'m3':-3,'m4':-2,'m6':-1,'m7':-3} # Tonhöhe nie verstellen, Tempo höchstens 6 % ändern
NASE={'t':',highpass=f=150,equalizer=f=420:t=q:w=1:g=-3,equalizer=f=1350:t=q:w=1.1:g=5,equalizer=f=2900:t=q:w=0.9:g=8.5'} # Bruno näselt: Bereich 1 bis 4 kHz anheben
def eine(z):
    i=z[0];f=f'v/{i}.wav';J=json.load(open(f'v/{i}.json'));al=J['al'];C=al['characters'];S=al['character_start_times_seconds'];En=al['character_end_times_seconds']
    ht=HI.get(i,HT[i[0]]); te=TE[i[0]]
    x=pitch(f,ht,f'v/{i}_p.wav',f':tempo={te}'+NASE.get(i[0],'')) if ht or te!=1 or i[0] in NASE else lade(f) ; S=[q/te for q in S]; En=[q/te for q in En]
    h=np.array([np.sqrt((x[k:k+441]**2).mean()) for k in range(0,len(x)-441,441)]);an=np.where(h>.07*h.max())[0];a0=max(0,an[0]/100-.04);a1=min(len(x)/SR,an[-1]/100+.12);AUS=int(.2*SR);x=np.concatenate([x,np.zeros(AUS)])[int(a0*SR):int(a1*SR)+AUS];x,um=kurz(x,LU[i[0]]);n=len(x)-AUS;r=np.ones(len(x));r[:400]=np.linspace(0,1,400);r[-6000:]=np.linspace(1,0,6000)**2;x=x*r # .2 s Ausklang, zählt nicht zur Satzlänge
    akt=x[abs(x)>.02];x=x*((.15 if i[0]=='m' else .16)/np.sqrt((akt**2).mean()));x=np.tanh(x*1.1)/1.1
    e=np.array([np.sqrt((x[k:k+441]**2).mean()) for k in range(0,n-441,441)]);e=e/np.percentile(e,95)
    y=hall(x,{'n':.03}.get(i[0],.05),.25) # Küche: kleiner Raum
    w=wave.open(f'v/{i}_f.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());w.close()
    b=[];tief=0
    for c,s,q in zip(C,S,En):
        if c=='[':tief=1
        if not tief:b.append([c,round(um(s-a0),3),round(um(q-a0),3)])
        if c==']':tief=0
    while b and b[0][0]==' ':b.pop(0)
    return i,{'text':''.join(q[0] for q in b),'dauer':round(n/SR,3),'b':b,'e':[round(float(min(q,1.3)),2) for q in e]}
with ThreadPoolExecutor(4) as p:D=dict(p.map(eine,[z for z in Z if z[0]!='m5']))
D['m5']={'text':'Raaaaaah!','dauer':.95,'b':[[c,round(k*.95/9,3),round((k+1)*.95/9,3)] for k,c in enumerate('Raaaaaah!')],'e':[1]*95} # Brüllen kommt aus echten Aufnahmen
json.dump(D,open('web/stimmen.json','w'),ensure_ascii=False);print({k:v['dauer'] for k,v in D.items()},'Summe',round(sum(v['dauer'] for v in D.values()),1))
