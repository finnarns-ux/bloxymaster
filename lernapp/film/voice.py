# Nimmt je Satz die beste Aufnahme (Qwen3-TTS, Apache 2.0) aus tts2/takes, schneidet Stille weg und gleicht die Lautstaerke an.
import json,numpy as np,soundfile as sf
from scipy.signal import resample_poly
SR=44100; TK='/tmp/claude-0/s/403605342018/scratchpad/tts2/'
def note(c,med):
    s=c['mos']+min(c['var'],6)*.05-8*max(0,.93-c['asr'])
    s-=.5*abs(12*np.log2(c['f0']/med))/3                      # Stimme soll gleich klingen
    s-=.12*max(0,c['cps']-20)+.12*max(0,11-c['cps']); return s  # nicht hetzen, nicht schleppen
def wahl():
    C=json.load(open(TK+'bew.json')); med={w:np.median([c['f0'] for c in C.values() if c['w']==w]) for w in 'MK'}; B={}
    for k,c in C.items():
        if k=='konjunktiv_12_2': continue  # klingt nach Clegg
        v,i,n=k.split('_'); q=note(c,med[c['w']])
        if (v,int(i)) not in B or q>B[v,int(i)][0]: B[v,int(i)]=(round(float(q),2),k,c)
    return B
B=None
def synth(v,i):
    global B; B=B or wahl(); x,sr=sf.read(TK+'takes/'+B[v,i][1]+'.wav',dtype='float32'); x=resample_poly(x,147,80).astype('f4') # 24000 -> 44100
    e=np.abs(x); k=np.where(e>.02*e.max()+.004)[0]; x=x[max(0,k[0]-1800):k[-1]+4400].copy()
    fr=x[:len(x)//882*882].reshape(-1,882); r=np.sqrt((fr**2).mean(1)); r=np.sqrt((r[r>r.max()*.12]**2).mean())
    x*=.12/r; p=abs(x).max(); x=np.where(abs(x)>.7,np.sign(x)*(.7+.25*np.tanh((abs(x)-.7)/.25)),x).astype('f4')
    x[:500]*=np.linspace(0,1,500); x[-2500:]*=np.linspace(1,0,2500); return x
