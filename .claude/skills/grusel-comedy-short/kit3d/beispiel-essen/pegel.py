import wave,numpy as np,json
def l(f):w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels()).mean(1)/32768.
T={k:l(f'ton/{k}.wav') for k in('stimme','musik','geraeusche','umgebung')};P=json.load(open('plan.json'));S=json.load(open('web/stimmen.json'));r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-6)
for i,a in P['stimmen']:
    s=slice(int(a*44100),int((a+S[i]['dauer'])*44100));v=r(T['stimme'][s]);print(f"{i} {v:.0f} dB, andere {r(T['musik'][s]+T['geraeusche'][s]+T['umgebung'][s])-v:+.0f}",end=' | ')
print()
for t,n,*g in P['laute']:
    x=T['geraeusche'][int(t*44100):int((t+.5)*44100)];print(f"{t:.1f} {n} {r(x):.0f}",end=' | ')
