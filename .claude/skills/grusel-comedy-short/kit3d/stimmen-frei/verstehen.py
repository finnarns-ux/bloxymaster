# verstehen.py <folge> -> hört jeden Satz aus dem fertigen ton.wav (mit Musik) und zählt Fehler
import sys,json,soundfile as sf;O=sys.argv[1];sys.path[:0]=['.',O];import messen as M;from zeilen import Z
P=json.load(open(O+'/plan.json'));D=json.load(open(O+'/web/stimmen.json'));x,sr=sf.read(O+'/ton.wav');x=x.mean(1);t=dict(Z)
for i,a in P['stimmen']:
    y=M.librosa.resample(x[int(max(0,a-.05)*sr):int((a+D[i]['dauer']+.15)*sr)].astype('float32'),orig_sr=sr,target_sr=16000);h=M.hoeren(y)[1];f=M.fehler(M.glatt(t[i]).replace('ß','ss'),M.glatt(h).replace('ß','ss'));print('>',i,round(f,2),h)
