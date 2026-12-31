import sys,os,json; sys.dont_write_bytecode=True; sys.path.insert(0,os.environ.get('KIT') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kit'))
import ton; from ton import *
P=json.load(open('plan.json'));d=P['dauer'];n=int(d*SR);st=np.zeros((2,n));g=np.zeros((2,n));mu=np.zeros((2,n));t=np.arange(n)/SR
def lege(z,y,a,l=1,pan=0):
    i=int(max(0,a)*SR); y=y[:max(0,n-i)]; z[0,i:i+len(y)]+=y*l*np.cos((pan+1)*np.pi/4)*1.414; z[1,i:i+len(y)]+=y*l*np.sin((pan+1)*np.pi/4)*1.414
def f(m): return 440*2**((m-69)/12)
def glocke(m,dd=1.1): q=T(dd); return (np.sin(2*np.pi*f(m)*q)+.45*np.sin(2*np.pi*f(m)*3.01*q)*ab(dd,9)+.2*np.sin(2*np.pi*f(m)*5.4*q)*ab(dd,18))*ab(dd,3.6)
def stapf(): return gleit(110,45,.22)*ab(.22,14)+.35*tief(rausch(.22),900)*ab(.22,24)
def platsch(): return gleit(140,50,.3)*ab(.3,14)*.8+.8*tief(hoch(rausch(.3),500),3200)*ab(.3,13)+.25*gleit(700,260,.3)*ab(.3,20)
def patsch(): return gleit(180,70,.2)*ab(.2,20)+tief(rausch(.2),4000)*ab(.2,34)
def knarzl(): return tief(knarz(1.2),1100)
def regen(): q=T(2.6); return tief(hoch(rausch(2.6),700),5200)*np.minimum(1,q*3)*np.minimum(1,(2.6-q)*2)*.5
def zing(): q=T(1.1); return (np.sin(2*np.pi*3300*q)+.7*np.sin(2*np.pi*4870*q)+.4*np.sin(2*np.pi*6900*q))*ab(1.1,5)*np.minimum(1,q*60)+.4*hoch(rausch(1.1),4000)*ab(1.1,22)
def trompete(fr,dd):
    q=T(dd); x=sum(np.sin(2*np.pi*fr*k*q+.12*np.sin(2*np.pi*5.5*q))/k**.9 for k in range(1,8)); return tief(x,2600)*np.minimum(1,q*40)*np.minimum(1,(dd-q)*22)
def held(): # Heldenfanfare, die am Ende schief wegsackt
    x=np.zeros(int(2.1*SR))
    for a,m,dd in ((0,67,.13),(.15,67,.13),(.3,72,.3),(.62,76,.3),(.94,79,.42)):
        y=trompete(f(m),dd)+.6*trompete(f(m-5),dd); k=int(a*SR); x[k:k+len(y)]+=y
    y=gleit(f(79),f(66),.55)*np.minimum(1,(.55-T(.55))*8)*1.6; k=int(1.42*SR); x[k:k+len(y)]+=y; return x
def wuff():
    x=np.zeros(int(.42*SR))
    for a in (0,.2):
        q=T(.13); fr=520*np.exp(-q*5)+170; y=np.tanh(3*np.sin(2*np.pi*np.cumsum(fr)/SR))*np.sin(np.pi*q/.13)**.6+.5*tief(rausch(.13),2500)*np.sin(np.pi*q/.13); k=int(a*SR); x[k:k+len(y)]+=y
    return tief(x,3000)
def hechel():
    x=np.zeros(int(.95*SR))
    for i in range(6):
        y=tief(hoch(rausch(.11),900),3500)*np.sin(np.pi*T(.11)/.11)*(1 if i%2 else .6); k=int(i*.155*SR); x[k:k+len(y)]+=y
    return x
def zeitlupe(): # alles sackt tief ab, dann ein ruhiges Schweben mit Herzschlag
    q=T(1.03); x=gleit(420,60,1.03)*ab(1.03,5)*.9+.35*np.sin(2*np.pi*58*q)*np.minimum(1,q*6)
    for a in (.3,.46,.78,.94):
        y=gleit(75,42,.09)*np.sin(np.pi*T(.09)/.09); k=int(a*SR); x[k:k+len(y)]+=y[:len(x)-k]*1.2
    return x+.12*tief(rausch(1.03),900)
def bumm(): d=.75; return np.tanh(2.2*(gleit(160,34,d)*ab(d,6)+.8*tief(rausch(d),2600)*ab(d,20)+.5*hoch(rausch(d),1500)*ab(d,55)))
def schrei(): q=T(.6); return tief(gleit(900,260,.6)*(1+.3*np.sin(2*np.pi*31*q)),2400)*np.sin(np.pi*np.minimum(1,q/.6))**.5 # Pfeifton beim Wegfliegen
def rums(): return gleit(95,36,.5)*ab(.5,9)+.5*tief(rausch(.5),700)*ab(.5,14)
def scheppern():
    x=np.zeros(int(.8*SR))
    for a,fr in ((0,2100),(.13,2600),(.23,1900),(.31,2300),(.37,2200)):
        q=T(.3); y=(np.sin(2*np.pi*fr*q)+.6*np.sin(2*np.pi*fr*1.51*q))*ab(.3,16)*(1-a); k=int(a*SR); x[k:k+len(y)]+=y
    return x
def fang(): return gleit(420,300,.12)*ab(.12,30)+.5*hoch(rausch(.12),1500)*ab(.12,70)+.4*np.sin(2*np.pi*2400*T(.12))*ab(.12,40)
def donner(): d=1.7; q=T(d); return tief(rausch(d),160)*np.minimum(1,q*14)*ab(d,2)*2.2+gleit(70,32,d)*ab(d,3)
def schluerf(): d=.42; q=T(d); return hoch(tief(rausch(d),3400),900)*(.4+.6*np.abs(np.sin(2*np.pi*19*q)))*np.sin(np.pi*q/d)
def quietsch():
    x=np.zeros(int(1.9*SR))
    for i in range(9):
        fr=900+350*rng.random(); y=gleit(fr,fr*1.35,.1)*np.sin(np.pi*T(.1)/.1); k=int((i*.205)*SR); x[k:k+len(y)]+=y
    return x+.0
def wisch(): d=.5; q=T(d); return tief(hoch(rausch(d),600),2600)*np.sin(np.pi*q/d)**1.4
def schieb(): d=.42; q=T(d); return tief(hoch(rausch(d),250),1500)*np.sin(np.pi*q/d)*(.7+.3*np.sin(2*np.pi*37*q))
G=globals(); LAUT={'bumm':1.5,'rums':1.2,'regen':.35,'held':.8,'zing':.4,'schrei':.35,'scheppern':.4,'quietsch':.35,'hechel':.5,'zeitlupe':1.1,'donner':1.3,'wuff':.8,'plopp':.45,'schluerf':.5,'wisch':.6}
for i,a in P['stimmen']:
    with wave.open(f'v/{i}_f.wav') as w: y=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
    lege(st,y,a,{'e':.95,'t':1.0,'d':1.0,'f':1.12}[i[0]],{'e':0,'t':.1,'d':-.1,'f':.12}[i[0]])
for a,name,l in P['laute']:
    y=G[name]();y=y/np.abs(y).max()*.2*l*LAUT.get(name,1);lege(g,y,a,1,rng.uniform(-.2,.2))
# Musik: schleichender Zupfbass mit Fingerschnipsen, ganz entspannt. Setzt in den stillen Momenten aus
szene=[a for a,_ in P['szenen']]; b=60/104; x=np.zeros(n+SR*2)
def zupf(m,dd=.5): q=T(dd); fr=f(m); return (np.sin(2*np.pi*fr*q)+.5*np.sin(4*np.pi*fr*q)*ab(dd,8)+.25*np.sin(6*np.pi*fr*q)*ab(dd,14))*ab(dd,6)*np.minimum(1,q*200)
def schnips(): return hoch(tief(rausch(.07),5200),1500)*ab(.07,65)
def mari(m): q=T(.4); return (np.sin(2*np.pi*f(m)*q)+.3*np.sin(2*np.pi*f(m)*3.93*q)*ab(.4,24))*ab(.4,10)
def leg(y,t0,l): k=int(t0*SR); y=y[:max(0,len(x)-k)]; x[k:k+len(y)]+=y*l
LAUF=[[38,None,41,None,44,None,43,41],[38,None,41,None,36,None,37,None],[43,None,46,None,49,None,48,46],[45,None,43,None,41,40,39,37]]; MEL=[[None,None,74,None,None,77,None,None],[None,None,73,None,None,None,None,None],[None,None,79,None,None,82,None,80],[None,81,None,79,None,None,None,None]]
k=0
while k*b/2<d:
    ta=(k//8)%4; m=LAUF[ta][k%8]; t0=(k+(.16 if k%2 else 0))*b/2
    if m: leg(zupf(m),t0,.55)
    if k%4==2: leg(schnips(),t0,.3)
    q=MEL[ta][k%8]
    if q: leg(mari(q),t0,.17)
    k+=1
x=tief(x,4200)[:n]; h=np.ones(n)
for a,e in P['still']: h*=1-.8*np.clip((t-a)/.1,0,1)*np.clip((e-t)/.2,0,1)
# Backflip: Musik weg, danach ein Schlag Stille. Verfolgung: doppelt so schnell. Schrank: nur Brummen
flip=szene[10]; h*=1-np.clip((t-flip)/.05,0,1)*np.clip((szene[12]-t)/.05,0,1)
x=x*h; jag=np.zeros(n+SR)
for k in range(int((szene[17]-szene[15])/(b/4))):
    a=szene[15]+k*b/4; y=zupf([50,53,56,55][k//2%4] if k%2==0 else [62,65,68,67][k//2%4],.22); q=int(a*SR); jag[q:q+len(y)]+=y*.3
    if k%2: y=schnips(); jag[q:q+len(y)]+=y*.2
z=(t>=szene[15])&(t<szene[17]); x=np.where(z,jag[:n],x); x*=.16*10**(-15/20)/rms(x)
gr=np.clip((t-szene[17])/.4,0,1)*np.clip((szene[18]+.1-t)/.1,0,1); an=np.clip((szene[1]+.4-t)/.1,0,1); brumm=(np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*58.2*t)+.35*np.sin(2*np.pi*82.6*t))*.02*np.maximum(gr,an)
x=x*(1-.85*np.maximum(gr,an)); luft=tief(rausch(d+.1)[:n],900)*.0035
mu+=np.stack([x+luft+brumm,np.roll(x,int(.009*SR))+np.roll(luft,7000)+brumm])
x=st+mu+g; x=np.tanh(x*1.1)/1.1; x=x/np.abs(x).max()*.9
with wave.open('ton.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x.T*32767).astype(np.int16).tobytes())
print(round(d,2),'Stimme',round(20*np.log10(rms(st))),'Musik',round(20*np.log10(rms(mu))),'Geräusche',round(20*np.log10(rms(g))))
