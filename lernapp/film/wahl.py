# bewertet alle Aufnahmen: Verstaendlichkeit (ASR), Natuerlichkeit (MOS), Tempo, Tonhoehe
import sys,json,glob,re,difflib,os,numpy as np,soundfile as sf,sherpa_onnx as S
def norm(s):
    s=s.lower(); s=re.sub(r'[^a-zäöüß ]',' ',s); return ''.join(s.split())
D=json.load(open('../film/scripts.json')); C=json.load(open('bew.json')) if os.path.exists('bew.json') else {}
if sys.argv[1]=='asr':
    d=glob.glob('../tts/a/*')[0]+'/'; r=S.OfflineRecognizer.from_transducer(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',joiner=d+'joiner.int8.onnx',tokens=d+'tokens.txt',num_threads=2,model_type='nemo_transducer')
    for p in glob.glob('takes/*.wav'):
        k=os.path.basename(p)[:-4]
        if k in C: continue
        v,i,_=k.split('_'); w,t=D[v]['lines'][int(i)]; x,sr=sf.read(p,dtype='float32'); s=r.create_stream(); s.accept_waveform(sr,np.r_[np.zeros(4000,'f4'),x,np.zeros(8000,'f4')]); r.decode_stream(s); h=s.result.text
        a=np.where(abs(x)>.02)[0]; C[k]=dict(w=w,t=t,h=h,asr=round(difflib.SequenceMatcher(None,norm(t),norm(h)).ratio(),3),cps=round(len(t)/((a[-1]-a[0])/sr),1))
    json.dump(C,open('bew.json','w'),ensure_ascii=False,indent=0)
