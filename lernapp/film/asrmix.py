import json,re,glob,difflib,sys,soundfile as sf,sherpa_onnx as S
from concurrent.futures import ProcessPoolExecutor
from asr import norm
Z={'40':'vierzig','60':'sechzig','10':'zehn','20':'zwanzig','50':'fünfzig','70':'siebzig','100':'hundert','%':' prozent','1':'eins','2':'zwei','3':'drei'}
def job(v):
    d=glob.glob('../tts/a/*')[0]+'/'
    r=S.OfflineRecognizer.from_transducer(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',joiner=d+'joiner.int8.onnx',tokens=d+'tokens.txt',num_threads=1,model_type='nemo_transducer')
    x,sr=sf.read(f'work/{v}_mix.wav',dtype='float32'); o=[]
    for l in json.load(open(f'work/{v}.json'))['lines']:
        s=r.create_stream(); s.accept_waveform(sr,x[int((l['s']-.15)*sr):int((l['e']+.15)*sr)]); r.decode_stream(s); h=re.sub(r'\d+|%',lambda m:Z.get(m[0],m[0]),s.result.text)
        o.append((v,round(difflib.SequenceMatcher(None,norm(l['t']),norm(h)).ratio(),2),l['t'],h))
    return o
if __name__=='__main__':
    with ProcessPoolExecutor(4) as p: a=sum(p.map(job,['aufbau','einleitung','hauptteil','schluss','konjunktiv','diagramm']),[])
    print('Mittel mit Musik:',round(sum(x[1] for x in a)/len(a),3)); [print(*x) for x in a if x[1]<.88]
