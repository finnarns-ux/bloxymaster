# Musik + Geräusche (alles selbst synthetisiert), beide 6 dB unter der Stimme
import json,re,sys,numpy as np,soundfile as sf
from scipy.signal import lfilter,butter
SR=44100; R=np.random.default_rng(4); f=lambda m:440*2**((m-69)/12)
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/d)
def T(n): return np.arange(int(n*SR))/SR
def mar(m,d=.5): t=T(d); return (np.sin(2*np.pi*f(m)*t)+.35*np.sin(2*np.pi*f(m)*3.93*t)*np.exp(-t*22))*env(len(t),.003,.16)
def bass(m,d=.4): t=T(d); return np.tanh(1.5*np.sin(2*np.pi*f(m)*t))*env(len(t),.006,.2)
def pad(c,d): t=T(d); x=sum(np.sin(2*np.pi*f(m)*t*(1+k))+.0 for m in c for k in(-.0015,.0015)); e=np.minimum(1,np.minimum(t/.3,(d-t)/.3)).clip(0); return x*e
def noise(d,lo,hi): b,a=butter(2,[lo/(SR/2),hi/(SR/2)],'band'); return lfilter(b,a,R.standard_normal(int(d*SR)))
def glide(a,b,d,dec): t=T(d); fr=a*(b/a)**(t/d); return np.sin(2*np.pi*np.cumsum(fr)/SR)*env(len(t),.004,dec)
FX={'pop':lambda:glide(380,860,.12,.05),'tick':lambda:np.r_[mar(84,.12),mar(91,.4)],'buzz':lambda:np.sign(glide(150,110,.35,.3))*.35,'burst':lambda:sum(np.pad(mar(84+k,.5),(int(i*.05*SR),int((4-i)*.05*SR))) for i,k in enumerate([0,4,7,12,16])),
 'whoosh':lambda:noise(.45,500,3800)*np.sin(np.pi*T(.45)/.45)**2,'splash':lambda:noise(.8,700,6000)*env(int(.8*SR),.01,.2)*1.2,'thud':lambda:glide(170,48,.4,.12)*1.6+noise(.4,80,900)*env(int(.4*SR),.002,.05),
 'crunch':lambda:sum(np.pad(noise(.09,900,6500)*env(int(.09*SR),.002,.03)*1.6,(int(i*.13*SR),int((3-i)*.13*SR))) for i in range(4)),'boing':lambda:glide(260,130,.5,.2)*(1+.6*np.sin(2*np.pi*17*T(.5))),
 'snore':lambda:noise(1.1,90,420)*np.sin(np.pi*T(1.1)/1.1)**2*2,'snip':lambda:np.r_[noise(.05,2500,9000)*2,np.zeros(int(.07*SR)),noise(.06,2500,9000)*2.4],'machine':lambda:sum(np.pad(glide(200+60*i,300+80*i,.1,.06),(int(i*.1*SR),int((5-i)*.1*SR))) for i in range(6)),
 'clap':lambda:sum(np.pad(noise(.05,900,4200)*env(int(.05*SR),.001,.015),(int(p*SR),int((1.5-p)*SR))) for p in R.uniform(0,1.45,70))*.8,'land':lambda:np.r_[noise(.25,1500,5500)*env(int(.25*SR),.01,.1),np.zeros(3000),noise(1.2,60,500)*env(int(1.2*SR),.05,.5)*2],'ding':lambda:mar(88,.7)+.5*mar(76,.7),'down':lambda:glide(520,170,.45,.3)}
EXTRA={'aufbau':[(1,0,'boing'),(2,.35,'buzz'),(5,.02,'whoosh'),(6,.02,'thud'),(8,.04,'thud'),(8,.28,'thud'),(8,.55,'thud'),(10,.02,'splash'),(11,.1,'thud'),(14,.8,'thud'),(15,.02,'crunch')],
'einleitung':[(1,.3,'snore'),(3,.1,'whoosh'),(4,.0,'ding'),(11,0,'splash'),(13,.7,'burst'),(14,0,'splash'),(14,.1,'boing')],
'hauptteil':[(1,.02,'buzz'),(3,.1,'whoosh'),(3,.35,'whoosh'),(3,.6,'whoosh'),(4,.05,'whoosh'),(7,.02,'buzz'),(7,.9,'tick'),(9,.55,'thud'),(11,.3,'whoosh'),(12,.74,'thud'),(13,.02,'down')],
'schluss':[(0,0,'whoosh'),(1,.0,'buzz'),(2,.0,'whoosh'),(9,.3,'thud'),(10,.02,'buzz'),(10,.3,'whoosh'),(12,.72,'land'),(13,.35,'clap')],
'konjunktiv':[(1,.1,'boing'),(4,.12,'machine'),(4,.3,'ding'),(5,.68,'snip'),(6,.14,'tick'),(6,.5,'tick'),(6,.82,'tick'),(7,.5,'ding'),(8,.1,'buzz'),(9,.42,'buzz'),(9,.85,'tick'),(12,.02,'burst'),(13,.5,'down')],
'diagramm':[(0,.0,'whoosh'),(5,.7,'whoosh'),(6,.3,'ding'),(6,.66,'ding'),(8,.02,'buzz'),(8,.55,'tick'),(9,.4,'burst'),(10,.48,'tick'),(10,.63,'tick'),(10,.78,'tick'),(12,.6,'clap')]}
MU={'aufbau':(112,60,[[0,4,7],[9,12,16],[5,9,12],[7,11,14]]),'einleitung':(92,65,[[0,4,7],[7,11,14],[9,12,16],[5,9,12]]),'hauptteil':(104,57,[[0,3,7],[0,3,7],[5,8,12],[7,11,14]]),'schluss':(116,62,[[0,4,7],[5,9,12],[7,11,14],[0,4,7]]),'konjunktiv':(108,63,[[0,4,7],[2,5,9],[7,11,14],[0,4,7]]),'diagramm':(120,58,[[0,4,7],[7,11,14],[5,9,12],[0,4,7]])}
def add(b,x,t,g=1):
    i=int(t*SR); 
    if i<0 or i>=len(b): return
    x=x[:len(b)-i]; b[i:i+len(x)]+=x*g
def grms(x):
    h=882; r=np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1)); return np.sqrt((r[r>r.max()*.1]**2).mean())
for v,(bpm,root,ch) in MU.items():
    D=json.load(open(f'work/{v}.json')); vo,_=sf.read(f'work/{v}_voice.wav',dtype='float64'); n=len(vo); mu=np.zeros(n); fx=np.zeros(n); b=60/bpm; bar=4*b
    pat=[0,2,1,2,0,2,1,None] if v!='hauptteil' else [0,None,1,0,None,2,None,1]
    for k in range(int(n/SR/bar)+1):
        c=ch[k%4]; t0=k*bar
        add(mu,pad([root+q for q in c],bar+.3),t0,.10); add(mu,bass(root-12+c[0]),t0,.75); add(mu,bass(root-12+c[0]),t0+1.5*b,.4); add(mu,bass(root-12+c[2]),t0+2*b,.6)
        for i,p in enumerate(pat):
            if p is not None: add(mu,mar(root+12+c[p]),t0+i*b/2+(b*.06 if i%2 else 0),.42 if i%2 else .55)
        for i in range(4): add(mu,noise(.05,5000,11000)*env(int(.05*SR),.002,.015),t0+(i+.5)*b,.16)
    mu*=np.minimum(1,np.minimum(np.arange(n)/SR/.5,(n-np.arange(n))/SR/1.2)).clip(0)
    at=lambda i,q:D['lines'][i]['s']+(D['lines'][i]['e']-D['lines'][i]['s'])*q
    src=open('web/scenes.js').read().split('SCENES.'+v+'=')[1].split('\nSCENES.')[0]; seen=set()
    for i,q in re.findall(r'pop\((\d+),([\d.]+)\)',src)+[(i,'0') for i in re.findall(r'pop\((\d+)\)',src)]:
        t=round(at(int(i),float(q)),1)
        if t not in seen: seen.add(t); add(fx,FX['pop'](),t,.45)
    for i,q in re.findall(r'burst\((\d+),([\d.]+)',src): add(fx,FX['burst'](),at(int(i),float(q)),.4)
    for i,q,s in EXTRA[v]: add(fx,FX[s](),at(i,q),.7)
    V=grms(vo); mu*=.5*V/grms(mu); fx*=.5*V/grms(fx); pk=.7*abs(vo).max(); fx=np.clip(fx,-pk,pk)
    print(v,'Musik %.1f dB, SFX %.1f dB zur Stimme'%(20*np.log10(grms(mu)/V),20*np.log10(grms(fx)/V)))
    m=vo+mu+fx; sf.write(f'work/{v}_mix.wav',(m/max(1,abs(m).max()/.95)).astype('f4'),SR)
