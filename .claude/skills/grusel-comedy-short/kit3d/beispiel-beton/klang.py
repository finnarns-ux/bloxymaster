# klang.py: Stimmen + echte Aufnahmen (CC0) + Musik mit echten Instrumenten (Soundfont) -> ton.wav, dazu Einzelspuren zum Messen
import json,os,struct,subprocess,sys,wave,numpy as np
from concurrent.futures import ThreadPoolExecutor
SR=44100; P=json.load(open('plan.json')); D=P['dauer']; N=int(D*SR)
A=os.environ.get('KLANG','klang')+'/pa/package/sounds/'; B=os.environ.get('KLANG','klang')+'/pb/package/public/sounds/'; SF=os.environ.get('SF','/usr/share/sounds/sf3/MuseScore_General.sf3')
# name: [(Datei, Lautstärke, Tonhöhe, Verzögerung, ab Sekunde, Länge, Tiefpass, Hochpass)]  – mehrere Einträge klingen zusammen
def q(f,g=1,p=1,v=0,a=0,l=None,tp=None,hp=None):return (f,g,p,v,a,l,tp,hp)
O=B+'opengameart/'; I=B+'impact-sounds/'; R=B+'rpg-audio/'
K={
'donner':[q(O+'thunder-1.mp3',.75,1,0,.45,3.2),q(A+'booms-and-bass/boom-drop-soft.flac',.5)],
'dschritt':[q(I+'footstep_grass_002.mp3',.9,.7),q(O+'squish-3.mp3',.25,.7),q(A+'impacts/impact-deep-soft.flac',.5,.8)],
'glibber':[q(O+'squish-2.mp3',.5,.62),q(O+'squish-4.mp3',.35,.5,.12)],
'knusper':[q(O+'eat-2.mp3',.7,1.05),q(O+'eat-4.mp3',.35,1.2,.06)],
'knarr':[q(R+'creak2.mp3',.32,.62),q(R+'creak1.mp3',.22,.55,.7)],'knarrk':[q(R+'creak2.mp3',.5,.9)],
'holz':[q(I+'footstep_wood_001.mp3',.8,.62),q(R+'creak3.mp3',.25,.7,.05)],
'stampf':[q(I+'footstep_wood_003.mp3',.9,.6),q(A+'impacts/impact-deep-firm.flac',.8,.85),q(A+'booms-and-bass/bass-808-short.flac',.35)],'stampfl':[q(I+'footstep_wood_003.mp3',.5,.6)],
'riese':[q(A+'impacts/impact-deep-hard.flac',1,.7),q(A+'booms-and-bass/boom-hit-medium.flac',.8,.8),q(O+'dishes-3.mp3',.25,1,.05)],
'klack':[q(R+'doorClose_4.mp3',.9),q(A+'mechanical/mechanical-latch-light.flac',.8,1,.16)],
'klirr':[q(I+'impactPlate_light_001.mp3',.5,1.3)],'loeffel':[q(I+'impactMetal_light_002.mp3',.9,1.5),q(I+'impactMetal_light_004.mp3',.5,1.7,.19),q(I+'impactMetal_light_002.mp3',.28,1.9,.31),q(I+'impactPlate_light_003.mp3',.4,1.2)],
'wusch':[q(A+'whooshes/whoosh-medium-hard.flac',1.1,1,'mitte')],'wuschk':[q(A+'whooshes/whoosh-fast-hard.flac',.75,1,'mitte')],'anlauf':[q(I+'footstep_wood_000.mp3',.6,.7),q(I+'footstep_wood_002.mp3',.6,.7,.13),q(I+'footstep_wood_004.mp3',.7,.7,.25),q(O+'roar-5.mp3',.5,1.0,.1)],
'krach':[q(A+'cinematic-hits/cinematic-slam-big.flac',.7),q(O+'car_crash-1.mp3',.45,1.1,0,0,1.2),q(I+'impactMetal_heavy_001.mp3',.9,.8),q(I+'impactMetal_heavy_003.mp3',.6,.7,.1)],
'glas':[q(I+'impactGlass_heavy_001.mp3',.7),q(I+'impactGlass_medium_002.mp3',.6,1.1,.13),q(O+'dishes-1.mp3',.5,1,.1)],'topf':[q(R+'metalPot1.mp3',.6)],'topf2':[q(R+'metalPot3.mp3',.4,1.1),q(I+'impactPlate_light_000.mp3',.3,1.2,.1)],
'plopp':[q(A+'pops/pop-large-out.flac',.9,.9)],'plopps':[q(A+'impacts/impact-medium-soft.flac',.8),q(R+'cloth2.mp3',.5)],'boing':[q(O+'spring-5.mp3',.5,.8)],'ping':[q(B+'impact-sounds/impactBell_heavy_004.mp3',.9,2.2)],
'zirp':[q(O+'crickets-4.mp3',.9,1,0,1.9,1.1)],'luft':[q(O+'breath-3.mp3',.9,.62,0,0,.5)],'schnief':[q(O+'breath-2.mp3',.6,1.0),q(O+'breath-1.mp3',.45,1.15,.2)],
'bruell':[q(O+'roar-1.mp3',1.1,.82,0,0,1.3),q(O+'roar-3.mp3',.7,.9,.02,0,1.3),q(A+'booms-and-bass/bass-rumble-medium.flac',.7)],'bruellf':[q(O+'roar-1.mp3',.9,.82,0,.65,.7),q(O+'roar-3.mp3',.6,.9,0,.6,.7)],
'wind':[q(O+'wind-3.mp3',.8,1.1,0,0,1.0)],'tropf':[q(B+'freesound/drip-4.mp3',.5,1,0,0,.25)],'ticktack':[q(O+'clock_tick-2.mp3',.5)],
'tuerknall':[q(A+'cinematic-hits/cinematic-slam-big.flac',.9),q(R+'doorClose_2.mp3',.9,.7),q(I+'impactWood_heavy_001.mp3',.9,.7)],
'quietsch':[q(R+'creak3.mp3',.6,1.9),q(A+'interface/none',0)],'schluck':[q(A+'pops/pop-large-bubble.flac',1,.7),q(O+'squish-5.mp3',.2,.6,.02)],
'decke':[q(R+'cloth1.mp3',.8,.8),q(A+'foley/foley-fabric-slide.flac',.7,.8,.08)],'tock':[q(I+'impactMining_001.mp3',.8,1.1),q(I+'footstep_concrete_002.mp3',.7,.8)],'stein':[q(I+'footstep_concrete_001.mp3',.5,.42),q(R+'creak3.mp3',.18,.45,.02)],'broesel':[q(I+'footstep_concrete_003.mp3',.35,1.5),q(I+'footstep_concrete_000.mp3',.25,1.9,.14),q(I+'footstep_concrete_004.mp3',.16,2.1,.27)],
'kasse':[q(O+'cash-1.mp3',.8)],'kreisch':[q(O+'scream-1.mp3',1.0,.85,0,0,.95),q(O+'roar-5.mp3',.35,1.5,0,0,.7)],
'klick':[q(A+'mechanical/mechanical-switch-heavy.flac',1)]}
SCHON={}
def lade(f):
    if f in SCHON:return SCHON[f]
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout; x=np.frombuffer(r,np.float32).astype(float)
    if len(x):
        h=abs(x)>.012*abs(x).max(); x=x[max(0,np.argmax(h)-40):]; w=441; e=np.sqrt(np.convolve(x**2,np.ones(w*8)/(w*8),'same')).max(); x=x*(.16/max(e,1e-4)); m=abs(x).max(); x=np.tanh(x/.9)*.9 if m>.9 else x
    SCHON[f]=x; return x
def filt(x,tp=None,hp=None):
    if not tp and not hp:return x
    S=np.fft.rfft(x,len(x)+4096); f=np.fft.rfftfreq(len(x)+4096,1/SR); H=np.ones(len(f))
    if tp:H/=np.sqrt(1+(f/tp)**6)
    if hp:H*=(f/hp)**2/np.sqrt(1+(f/hp)**4)
    return np.fft.irfft(S*H)[:len(x)]
def ton(e):
    f,g,p,v,a,l,tp,hp=e; x=lade(f)
    if not len(x) or not g:return 0,np.zeros(1)
    x=x[int(a*SR):]; x=x[:int(l*SR*p)] if l else x; i=np.arange(0,len(x)-1,p); x=np.interp(i,np.arange(len(x)),x); k=min(len(x)//3,int(.03*SR)); 
    if l:k=min(len(x)//2,int(.25*SR))
    if v=='mitte':v=.1-np.argmax(np.convolve(x**2,np.ones(1323),'same'))/SR # lauteste Stelle 0,1 s nach dem Start der Bewegung
    x=x.copy(); x[-k:]*=np.linspace(1,0,k); return int(v*SR),filt(x,tp,hp)*g
with ThreadPoolExecutor(4) as ex:list(ex.map(lade,{e[0] for L in K.values() for e in L if e[1]}))
def leg(Z,x,t,g,pan=0):
    k=int(t*SR); 
    if k<0:x=x[-k:];k=0
    x=x[:max(0,Z.shape[1]-k)]; Z[0,k:k+len(x)]+=x*g*np.cos((pan+1)*np.pi/4)*1.414; Z[1,k:k+len(x)]+=x*g*np.sin((pan+1)*np.pi/4)*1.414
fehlt=sorted({n for _,n,_ in P['laute'] if n not in K}|{e[0] for L in K.values() for e in L if e[1] and not len(lade(e[0]))}); print('fehlt:',fehlt or 'nichts')
# ---------- Stimmen ----------
ST=np.zeros((2,N)); PAN={'t':-.08,'m':.1,'c':0}; VOL={'t':1,'m':1,'c':.72}
def stimme(i):
    w=wave.open(f'v/{i}_f.wav'); return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
def laut(x):
    h=np.array([np.sqrt((x[k:k+1764]**2).mean()) for k in range(0,len(x)-1764,1764)]); return np.sqrt((h[h>.25*h.max()]**2).mean())
for i,t in P['stimmen']:
    if i=='m5':continue # Brüllen kommt aus echten Aufnahmen
    x=stimme(i); leg(ST,x*(.15/laut(x)),t,VOL[i[0]],PAN[i[0]])
# ---------- Geräusche ----------
GE=np.zeros((2,N)); letzte={}
for t,n,g in sorted(P['laute']):
    c=letzte[n]=letzte.get(n,0)+1
    for e in K.get(n,[]):
        v,x=ton((e[0],e[1],e[2]*(1+.05*((c*7)%5-2)/2),*e[3:])); leg(GE,x,t+v/SR,g*.74,((c*37)%7-3)*.06)
# ---------- Umgebung: Regen draußen laut, drinnen dumpf, im Bett noch leiser ----------
UM=np.zeros((2,N)); rg=lade(O+'rain-1.mp3'); rg=np.concatenate([rg[:-SR//2],rg[-SR//2:]*np.linspace(1,0,SR//2)+rg[:SR//2]*np.linspace(0,1,SR//2)]); rg=np.tile(rg,int(D/10)+2); sz=P['szenen']; hell=rg[:N]; dumpf=filt(rg[2*SR:2*SR+N],650); sum_=filt(np.random.default_rng(3).normal(0,.02,N),180)
h1=np.zeros(N); h2=np.ones(N)*.5; a=int((sz[12][0]+1.3)*SR); b=int((sz[14][0]+.9)*SR); h1[a:b]=.3 # Regen nur hell, solange die Tür offen steht
gl=np.ones(1764)/1764; h1=np.convolve(h1,gl,'same'); h2=np.convolve(h2,gl,'same'); UM[0]=hell*h1+dumpf*h2+sum_*.8; UM[1]=np.roll(hell,911)*h1+np.roll(dumpf,1503)*h2+sum_*.8
# ---------- Musik als Noten, gespielt vom Soundfont ----------
BPM=116; B4=60/BPM; E=[]; prog={0:45,1:70,2:71,3:9,4:47,5:57,6:10,7:13} # Zupf-Streicher, Fagott, Klarinette, Glockenspiel, Pauke, Posaune, Spieluhr, Xylofon
def no(k,t,d,n,v):
    if 0<=t<D-.05 and not(k in(0,1,2,7) and t>D-.95 and not SCHL):E.append((t,0x90|k,n,v)); E.append((min(D-.02,t+d),0x80|k,n,0))
SCHL=0; M=P['musik']; modus=lambda t:next((m for a,b,m in M if a<=t<b),'aus'); start=M[0][0]
AK=[(38,50,53,57),(38,50,53,57),(43,50,55,58),(45,49,52,57)]; MEL=[(0,62),(1.5,65),(2,64),(3,61),(4,62),(5.5,57),(6,58),(7,56),(8,67),(9.5,70),(10,69),(11,65),(12,64),(13.5,61),(14,57),(15,None)]
n8=int(D/(B4/2))
for i in range(n8):
    t=i*B4/2+(.03 if i%2 else 0); m=modus(t); tk=(i//8)%4; s=i%8; G=AK[tk]; lei=m=='leise'
    if m in('an','leise'):
        if s in(0,4):no(0,t,.3,G[0] if s==0 else G[0]+7 if tk<3 else G[0]-5,78 if not lei else 60)
        if s in(2,6) and not lei:[no(0,t,.15,x,52) for x in G[1:]]
        if s in(3,7) and not lei:no(1,t,.12,G[2]-12,48)
        if not lei:
            for p,x in MEL:
                if x and abs((i%32)/2-p)<.01:no(2,t,.18,x,62); no(7,t,.1,x+12,30)
    if m=='tick' and s%2==0:no(7,t,.06,84 if s%4==0 else 79,44); s==0 and no(0,t,.3,38,50)
for a,b,m in M:
    if m=='drama':
        for j in range(14):no(4,a+j*.045,.05,38,40+j*5)
        for x in(38,45,50):no(5,a+.02,.5,x,98)
        for x in(37,44,49):no(5,a+.62,min(1.6,b-a-.6),x,88)
        j=0
        while a+1.3+j*.3<b:no(0,a+1.3+j*.3,.12,38+(j%2),64); j+=1
    if m=='schlaf':
        for j,x in enumerate([72,76,79,77,76,74,72,79,81,79,77,76]):
            if a+.1+j*.3<b-.25:no(6,a+.1+j*.3,.5,x,74); j%3==0 and no(6,a+.1+j*.3,.8,x-24+(0 if j%2 else 0),52)
    if m=='schluss':
        for p,x in((.12,(50,57,62)),(.3,(49,55,61)),(.52,(38,50,57,62,66))):[no(0,a+p,.25,y,92) for y in x]
        no(1,a+.52,.3,38,90); no(4,a+.52,.6,38,100); no(7,a+.52,.2,86,70)
SCHL=1; a=D-.9 # Schlusspunkt: drei kurze Schläge
for p,x in((.05,(50,57,62)),(.22,(49,55,61)),(.42,(38,50,57,62,66))):[no(0,a+p,.25,y,92) for y in x]
no(1,a+.42,.3,38,90); no(4,a+.42,.4,38,100); no(7,a+.42,.2,86,70)
def midi():
    q=480; sek=q*BPM/60; out=b'\0\xff\x51\x03'+struct.pack('>I',int(6e7/BPM))[1:]
    for k,p in prog.items():out+=b'\0'+bytes([0xC0|k,p])
    def vl(n):
        r=[n&127]; n>>=7
        while n:r.append(n&127|128); n>>=7
        return bytes(r[::-1])
    z=0
    for t,a,b,c in sorted(E,key=lambda e:(e[0],e[1]&0xf0)):
        k=round(t*sek); out+=vl(k-z)+bytes([a,b,c]); z=k
    out+=vl(round(D*sek)-z if round(D*sek)>z else 0)+b'\xff\x2f\0'; open('musik.mid','wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,q)+b'MTrk'+struct.pack('>I',len(out))+out)
midi(); subprocess.run(['fluidsynth','-ni','-q','-g','.6','-r',str(SR),'-F','musik.wav',SF,'musik.mid'],check=True,capture_output=True)
w=wave.open('musik.wav'); mu=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).T/32768.; MU=np.zeros((2,N)); k=min(N,mu.shape[1]); MU[:,:k]=mu[:,:k]
huell=np.zeros(N) # an Stellen ohne Musik wirklich still (Nachhall kurz ausblenden)
for a,b,m in M:
    if m!='aus':huell[int(a*SR):int(b*SR)]=1
g=np.ones(int(.12*SR))/int(.12*SR); MU*=np.convolve(huell,g,'same')
# jeder Musikteil bekommt seine eigene Lautstärke (dB unter der Stimme), sonst verschwindet das Zupfen neben den Posaunen
PEG={'an':-10,'leise':-15,'tick':-15,'drama':-8,'schlaf':-12,'schluss':-7}; gm=np.ones(N)
def teilpegel(m):
    x=np.concatenate([MU[:,int(a*SR):int(b*SR)] for a,b,q in M if q==m],1); h=np.sqrt((x[:,:x.shape[1]//2205*2205].reshape(2,-1,2205)**2).mean((0,2))); h=h[h>.15*h.max()]; return np.sqrt((h**2).mean())
for m in PEG:
    if any(q==m for _,_,q in M):
        f=.15*10**(PEG[m]/20)/max(1e-6,teilpegel(m))
        for a,b,q in M:
            if q==m:gm[int(a*SR):int(b*SR)]=f
for j in range(1,len(M)): # Nachklang im stillen Teil behält die Lautstärke vom Teil davor
    if M[j][2]=='aus':gm[int(M[j][0]*SR):int(M[j][1]*SR)]=gm[max(0,int(M[j][0]*SR)-9)]
MU*=np.convolve(gm,np.ones(882)/882,'same')
# ---------- Raum, Platz für die Stimme, Summe ----------
rn=np.random.default_rng(1); def_=int(.32*SR); ir=np.stack([rn.normal(0,1,def_)*np.exp(-np.arange(def_)/(.065*SR)) for _ in(0,1)]); ir[:, :int(.008*SR)]=0; ir/=np.sqrt((ir**2).sum(1,keepdims=True))
def hall(Z,g):
    n=N+def_; H=np.stack([np.fft.irfft(np.fft.rfft(filt(Z[c],4500,200),n)*np.fft.rfft(ir[c],n),n)[:N] for c in(0,1)]); return Z+g*H
env=np.convolve(abs(ST).sum(0),np.ones(4410)/4410,'same'); du=1/(1+np.clip(env/.05,0,1)*.9); du2=1/(1+np.clip(env/.05,0,1)*.9)
SP={'stimme':hall(ST,.13),'geraeusche':hall(GE,.16)*du2,'umgebung':UM*.6*(.6+.4*du),'musik':MU*du}
Y=sum(SP.values()); Y=np.tanh(Y*1.5)/1.5; Y*=.89/abs(Y).max()
def rms(Z):
    x=abs(Z).sum(0)/2; h=np.array([np.sqrt((x[k:k+2205]**2).mean()) for k in range(0,N-2205,2205)]); h=h[h>.1*h.max()]; return 20*np.log10(np.sqrt((h**2).mean()))
s=rms(SP['stimme']); [print(f'{n:11s} {rms(Z)-s:+.1f} dB gegen Stimme') for n,Z in SP.items()]
def schreib(f,Z):
    w=wave.open(f,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(Z,-1,1).T*32767).astype(np.int16).tobytes())
schreib('ton.wav',Y); [schreib(f'ton/{n}.wav',Z) for n,Z in SP.items()]; print('ton.wav',round(D,2),'s, Noten',len(E)//2,'Geräusche',len(P['laute']))
