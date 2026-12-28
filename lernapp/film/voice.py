import sys,json,os,hashlib,numpy as np,soundfile as sf
sys.path.insert(0,'/tmp/claude-0/s/403605342018/scratchpad/tts'); import tts
SR=44100; V={'M':(int(os.environ.get('MS','3')),1.0),'K':(8,.92)}; PITCH=1.27
def synth(T,who,text,seedtry=0):
    sid,sp=V[who]; os.makedirs('work/c',exist_ok=True)
    f='work/c/'+hashlib.md5(f'{who}{sid}{sp}{PITCH}{text}{seedtry}'.encode()).hexdigest()+'.wav'
    if os.path.exists(f): return sf.read(f,dtype='float32')[0]
    # synthesised slower, then resampled up: a small, squeaky ink blot
    x,_=tts.say(T(),text,sid,sp/(PITCH if who=='K' else 1)*(1.08 if who=='K' else 1),16+2*seedtry)
    if who=='K':
        n=int(len(x)/PITCH); x=np.interp(np.arange(n)*PITCH,np.arange(len(x)),x).astype('f4')
    e=np.abs(x); k=np.where(e>.012)[0]; x=x[max(0,k[0]-900):k[-1]+2600]
    fr=x[:len(x)//882*882].reshape(-1,882); r=np.sqrt((fr**2).mean(1)); r=np.sqrt((r[r>r.max()*.12]**2).mean())
    x=x*(.12/r); x=np.tanh(x*1.05)/1.05; h=np.linspace(0,1,300); x[:300]*=h; x[-900:]*=np.linspace(1,0,900)
    sf.write(f,x,SR); return x
class Lazy:
    t=None
    def __call__(s):
        if s.t is None: s.t=tts.make(1)
        return s.t
