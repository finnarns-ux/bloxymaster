# schreie.py: Mumie ("Uuuh") und der Schrei aller drei (Mann + Mann + Frau übereinander) -> v/m1.wav, v/a1.wav + gleichmäßige Buchstabenzeiten
import json,numpy as np,soundfile as sf,librosa
SR=44100
def l(f,mx=None):
    x,sr=sf.read(f); x=librosa.resample(x,orig_sr=sr,target_sr=SR); h=np.array([np.sqrt((x[k:k+441]**2).mean()) for k in range(0,len(x)-441,441)]); a=np.where(h>.08*h.max())[0]; x=x[max(0,a[0]-2)*441:(a[-1]+4)*441]
    if mx: x=x[:int(mx*SR)]; n=min(len(x),int(.25*SR)); x[-n:]*=np.linspace(1,0,n)
    return x/np.sqrt((x[abs(x)>.02]**2).mean())*.14
def weg(i,x,text):
    sf.write(f'v/{i}.wav',np.clip(x,-1,1),SR,subtype='PCM_16'); d=len(x)/SR; q=d/len(text); json.dump({'al':{'characters':list(text),'character_start_times_seconds':[k*q for k in range(len(text))],'character_end_times_seconds':[(k+1)*q for k in range(len(text))]}},open(f'v/{i}.json','w')); print(i,round(d,2))
weg('m1',l('roh/m1_2.wav',1.5),'Uuuuuuuh!')
T=[l('roh/a1_0.wav',1.35),l('roh/a2_2.wav',1.35),l('roh/w1_3.wav',1.35)]; n=max(map(len,T))+int(.1*SR); y=np.zeros(n)
for k,(x,g) in enumerate(zip(T,(1,.7,.8))): o=int(.05*k*SR); y[o:o+len(x)]+=x[:n-o]*g
weg('a1',y*.6,'Aaaaaaaah!')
