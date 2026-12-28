import sys,json,re,glob,difflib,numpy as np,sherpa_onnx as S,voice
from concurrent.futures import ProcessPoolExecutor
def norm(s):
    s=s.lower(); s=re.sub(r'[^a-zäöüß ]',' ',s); return ' '.join(s.split())
def job(a):
    vid,ms=a
    import voice; voice.V['M']=(ms,1.0); T=voice.Lazy()
    d=glob.glob('/tmp/claude-0/s/403605342018/scratchpad/tts/a/*')[0]+'/'
    r=S.OfflineRecognizer.from_transducer(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',joiner=d+'joiner.int8.onnx',tokens=d+'tokens.txt',num_threads=1,model_type='nemo_transducer')
    out=[]
    for i,(w,t) in enumerate(json.load(open('scripts.json'))[vid]['lines']):
        x=voice.synth(T,w,t); s=r.create_stream(); s.accept_waveform(44100,x); r.decode_stream(s)
        h=s.result.text; q=difflib.SequenceMatcher(None,norm(t),norm(h)).ratio()
        out.append((vid,i,w,round(q,2),round(len(x)/44100,1),t,h))
    return out
if __name__=='__main__':
    ms=int(sys.argv[1]); vs=sys.argv[2].split(',')
    al=[]
    with ProcessPoolExecutor(3) as p:
        for o in p.map(job,[(v,ms) for v in vs]): al+=o
    for k in 'MK': print(k,'mean',np.mean([a[3] for a in al if a[2]==k]).round(3))
    print('total s',{v:round(sum(a[4]+.25 for a in al if a[0]==v),1) for v in vs})
    for a in al:
        if a[3]<.93: print(*a[:5],'\n   ',a[5],'\n   ',a[6])
