import sys,os,json; sys.dont_write_bytecode=True; sys.path.insert(0,os.environ.get('KIT') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','kit'))
import ton; from ton import *
P=json.load(open('plan.json'));d=P['dauer'];n=int(d*SR);st=np.zeros((2,n));g=np.zeros((2,n));mu=np.zeros((2,n));t=np.arange(n)/SR
def lege(z,y,a,l=1,pan=0):
    i=int(max(0,a)*SR); y=y[:max(0,n-i)]; z[0,i:i+len(y)]+=y*l*np.cos((pan+1)*np.pi/4)*1.414; z[1,i:i+len(y)]+=y*l*np.sin((pan+1)*np.pi/4)*1.414
def f(m): return 440*2**((m-69)/12)
def glocke(m,dd=1.1): q=T(dd); return (np.sin(2*np.pi*f(m)*q)+.45*np.sin(2*np.pi*f(m)*3.01*q)*ab(dd,9)+.2*np.sin(2*np.pi*f(m)*5.4*q)*ab(dd,18))*ab(dd,3.6)
def stapf(): return tief(hoch(rausch(.22),400),2600)*np.sin(np.pi*np.minimum(1,T(.22)/.22))**.7
def plink(): return glocke(88,.5)
def knarzl(): return tief(knarz(1.1),1100)
def tropf(): return gleit(900,1700,.07)*ab(.07,30)
def vogel():
    x=np.zeros(int(1.6*SR))
    for a in (0,.16,.3,.95,1.1):
        y=gleit(3200,4300,.09)*np.sin(np.pi*T(.09)/.09); i=int(a*SR); x[i:i+len(y)]+=y
    return x
def foehn(): q=T(3.2); return (tief(hoch(rausch(3.2),300),2800)*.8+.25*np.sin(2*np.pi*182*q))*np.minimum(1,q*4)
def ausgehen(): return gleit(300,40,1.0)*ab(1.0,3)
G=globals(); E=dict((i,a) for i,a in P['stimmen'])
for i,a in P['stimmen']:
    with wave.open(f'v/{i}_f.wav') as w: y=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
    lege(st,y,a,{'e':.95,'b':1.0,'m':1.0,'k':.95}[i[0]],{'e':0,'b':.12,'m':-.12,'k':-.1}[i[0]])
for a,name,l in P['laute']:
    if name=='jingle':continue
    y=G[name]();y=y/np.abs(y).max()*.2*l*(.45 if name in('foehn','plink','vogel') else 1);lege(g,y,a,1,rng.uniform(-.25,.25))
# Eigene Spieluhr-Melodie des Eiswagens, 3/4-Takt, wird beim Steckerziehen langsamer und tiefer
stop=[a for a,nm,_ in P['laute'] if nm=='ausgehen'][0]; morgen=P['szenen'][17][0]
mel=[(76,1),(79,1),(83,1),(81,2),(78,1),(79,1),(76,1),(74,1),(76,3),(72,1),(76,1),(79,1),(78,2),(74,1),(75,1),(78,1),(71,1),(76,3)]; bas=[52,50,48,52,48,50,47,52]
roh=np.zeros(int((stop+4)*SR)); b=.36; p=0;i=0
while p<stop+3:
    m,l=mel[i%len(mel)]; y=glocke(m,1.3)*.5; k=int(p*SR); y=y[:max(0,len(roh)-k)]; roh[k:k+len(y)]+=y; p+=l*b; i+=1
p=0;i=0
while p<stop+3:
    for s,(o,v) in enumerate([(0,.5),(12,.16),(12,.16)]):
        y=glocke(bas[i%8]+o+(7 if s else 0),.8)*v; k=int((p+s*b)*SR); y=y[:max(0,len(roh)-k)]; roh[k:k+len(y)]+=y
    p+=3*b;i+=1
gesch=np.where(t<stop,1.0,np.clip(1-(t-stop)/1.1,0,1)); pos=np.cumsum(gesch*(1+.004*np.sin(2*np.pi*.7*t))); pos=np.clip(pos,0,len(roh)-2); j=pos.astype(int); sp=(roh[j]*(1-(pos-j))+roh[j+1]*(pos-j))*np.sqrt(gesch)
# leiser in den stillen Momenten
h=np.ones(n)
for a,e in P['still']: h*=1-.62*np.clip((t-a)/.12,0,1)*np.clip((e-t)/.2,0,1)
sp=sp*h; sp*=.16*10**(-15/20)/rms(sp)
mo=np.zeros(n)
for k in range(12):
    a=morgen+k*.42
    if a<d-.4:
        y=glocke([64,71,76,71,67,74,79,74,64,71,75,71][k],1.4)*.4; q=int(a*SR); y=y[:n-q]; mo[q:q+len(y)]+=y
mo*=.16*10**(-17/20)/max(rms(mo),1e-9)
luft=tief(rausch(d+.1)[:n],500)*(.5+.5*np.sin(2*np.pi*.13*t))*.006; brumm=(np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*58.2*t))*.006*(t<morgen)
m1=sp+mo; mu+=np.stack([m1+luft+brumm,np.roll(m1,int(.009*SR))+np.roll(luft,7000)+brumm])
x=st+mu+g; x=np.tanh(x*1.1)/1.1; x=x/np.abs(x).max()*.9
with wave.open('ton.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x.T*32767).astype(np.int16).tobytes())
print(round(d,2),'Stimme',round(20*np.log10(rms(st))),'Musik',round(20*np.log10(rms(mu))),'Geräusche',round(20*np.log10(rms(g))))
