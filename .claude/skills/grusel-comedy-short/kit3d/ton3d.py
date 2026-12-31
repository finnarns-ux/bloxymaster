import sys,json,os; sys.path.insert(0,os.environ.get('KIT') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','kit')); sys.dont_write_bytecode=True
import ton; from ton import *
def motor(d=2.4): t=T(d);p=np.cumsum(46+6*np.sin(2*np.pi*.7*t))/SR;x=(np.mod(p,1)-.5)+.6*(np.mod(p*2.01,1)-.5);return tief(x*(1+.5*np.sin(2*np.pi*23*t)),420)*np.minimum(1,t*3)*np.minimum(1,(d-t)*2.5)
def bremse(): d=.75;t=T(d);f=2300-500*t/d+40*np.sin(2*np.pi*37*t);return (np.sin(2*np.pi*np.cumsum(f)/SR)*.4+hoch(rausch(d),1800)*.35)*np.sin(np.pi*np.minimum(1,t/d))**.6
def zisch(): return hoch(rausch(.8),3000)*ab(.8,5)
def bumm(): return gleit(110,28,1.1)*ab(1.1,4)+.5*tief(rausch(1.1),500)*ab(1.1,9)+.25*hoch(rausch(1.1),1500)*ab(1.1,28)
def sturm(): d=2.1;t=T(d);return tief(rausch(d),1100)*np.minimum(1,t*8)*np.minimum(1,(d-t)*3)*(1+.4*np.sin(2*np.pi*17*t))
def wisch(): d=.5;t=T(d);return tief(hoch(rausch(d),1200),5000)*np.abs(np.sin(2*np.pi*3*t))
def quietsch(): d=.35;return gleit(620,1250,d)*np.sin(np.pi*T(d)/d)
def wimmer(): d=.8;t=T(d);return np.sin(2*np.pi*np.cumsum(520-160*t/d+30*np.sin(2*np.pi*9*t))/SR)*np.sin(np.pi*t/d)*.6
def klapp(): return tief(rausch(.3),1500)*ab(.3,26)+gleit(210,120,.3)*ab(.3,20)*.7
def dehn(): d=1.9;t=T(d);return tief(np.sign(np.sin(2*np.pi*np.cumsum(60+170*(t/d)**2+12*np.sin(2*np.pi*5*t))/SR)),900)*np.minimum(1,t*4)*.5
def klatsch(): return hoch(rausch(.12),700)*ab(.12,45)
def pieps(): d=.28;return np.sin(2*np.pi*1150*T(d))*np.minimum(1,(d-T(d))*40)
def tapp(): return tief(rausch(.12),700)*ab(.12,40)
def schleif(): d=.42;return tief(hoch(rausch(d),300),1700)*np.sin(np.pi*T(d)/d)
G=globals(); P=json.load(open('plan.json'));S=json.load(open('web/stimmen.json'));d=P['dauer'];n=int(d*SR);st=np.zeros((2,n));g=np.zeros((2,n))
def lege(z,y,a,l=1,pan=0):
    i=int(a*SR); y=y[:max(0,n-i)]; z[0,i:i+len(y)]+=y*l*np.cos((pan+1)*np.pi/4)*1.414; z[1,i:i+len(y)]+=y*l*np.sin((pan+1)*np.pi/4)*1.414
LA={'e':.9,'b':1.0,'m':1.08,'t':1.1}
for i,a in P['stimmen']:
    with wave.open(f'v/{i}_f.wav') as w: y=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
    lege(st,y,a,LA[i[0]]*(1.12 if i in('m1','b5','m6','m3') else 1),{'e':0,'b':.12,'m':-.15,'t':0}[i[0]])
for a,name,l in P['laute']:
    y=G[name]();y=y/np.abs(y).max()*.26*l*(.6 if name in('bremse','pieps','quietsch','wimmer','dehn') else 1);lege(g,y,a,1,rng.uniform(-.3,.3))
for k in range(9): lege(g,tapp()/1.0*.05,.15+k*.4,1,.2); lege(g,schleif()*.05,.1+k*.42,1,-.2)
a21=P['szenen'][20][0]
for k in range(6): lege(g,tapp()*.05,a21+.1+k*.5,1,.2)
m=ton.musik(d,112,P['still']);m*=.14*10**(-13/20)/rms(m); t=np.arange(n)/SR
grillen=np.sin(2*np.pi*4200*t)*(np.sin(2*np.pi*28*t)>0)*(np.mod(t,1.3)<.5)*.004; nacht=tief(rausch(d+.1)[:n],300)*.012
mu=np.stack([m+grillen+nacht,np.roll(m,int(.011*SR))+np.roll(grillen,9000)+nacht])
sp=np.abs(st).max(0);k=int(.12*SR);hu=np.convolve(sp,np.ones(k)/k,'same');mu*=1-.35*np.clip(hu/.05,0,1)
x=st+mu+g; pk=np.abs(x).max(); x=np.tanh(x*1.15)/1.15; x=x/np.abs(x).max()*.9
with wave.open('ton.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x.T*32767).astype(np.int16).tobytes())
print(round(d,2),'Spitze vorher',round(float(pk),2),'Musik',round(20*np.log10(rms(mu))),'Stimme',round(20*np.log10(rms(st))),'Geräusche',round(20*np.log10(rms(g))))
