# waehlen.py zielordner [feste Wahl kürzel=n ...] -> bester Versuch pro Satz nach v/<kürzel>.wav + Buchstabenzeiten
import sys,glob,json,os,numpy as np,soundfile as sf,re
from concurrent.futures import ThreadPoolExecutor
import torch; torch.set_num_threads(int(os.environ.get('OMP_NUM_THREADS',4)))
import messen as M
Zi=sys.argv[1]; TEIL=os.environ.get('TEIL','0/1').split('/') # TEIL=0/2 und 1/2 gleichzeitig starten geht schneller
sys.path.insert(0,Zi); from zeilen import Z; fest=dict(a.split('=') for a in sys.argv[2:]); os.makedirs(Zi+'/v',exist_ok=True)
JO=[float(q) for q in os.environ.get('JO','182,240,119').split(',')]
HZ={'b':235,'m':116,'e':122,'k':235,'t':200,'d':147,'f':400,'j':JO[0],'o':JO[1],'s':JO[2],'n':143,'g':98,'h':330}; WUT={'b7','d3'} # normale Tonlage der Figur; bei WUT gewinnt der höchste Versuch
SOLL={'b':(2.6,5),'m':(2.2,6),'e':(2.8,6),'k':(2.2,6),'t':(3.0,7),'d':(3,8),'f':(3.2,6),'j':(2.6,5),'o':(3.0,9),'s':(2.3,5),'n':(3.2,7),'g':(2.8,7),'h':(2.8,7)} # Tempo Wörter/s, Melodie Halbtöne
for i,t in Z[int(TEIL[0])::int(TEIL[1])]:
    al=[]
    for f in sorted(glob.glob(f'{Zi}/roh/{i}_*.wav')):
        c=f[:-4]+'.json'
        if os.path.exists(c):d,fe,hz,me,ho=json.load(open(c))
        else:
            x=M.laden(f); h=np.array([np.sqrt((x[k:k+160]**2).mean()) for k in range(0,len(x)-160,160)]); an=np.where(h>.06*h.max())[0]; d=(an[-1]-an[0])/100
            lp,ho=M.hoeren(x); fe=float(M.fehler(M.glatt(t).replace('ß','ss'),M.glatt(ho).replace('ß','ss'))); f0,_,_=M.librosa.pyin(x,fmin=60,fmax=600,sr=16000,frame_length=1024); f0=f0[~np.isnan(f0)]; st=12*np.log2(f0/np.median(f0)) if len(f0) else np.zeros(2); me=float(np.percentile(st,90)-np.percentile(st,10)); hz=float(np.median(f0)) if len(f0) else 100.; json.dump([d,fe,hz,me,ho],open(c,'w'))
        te=len(t.split())/max(d,.2)
        a,b=SOLL[i[0]]; p=fe*8+abs(np.log(te/a))*1.0+.08*max(0,b-me)+.06*max(0,me-12)+(-.25*12*np.log2(hz/HZ[i[0]]) if i in WUT else .09*abs(12*np.log2(hz/HZ[i[0]]))); al.append((p,f,round(fe,2),int(hz),round(float(me),1),round(te,1),ho))
    al.sort(); w=next(a for a in al if a[1].endswith(f'_{fest[i]}.wav')) if i in fest else al[0]; x=M.laden(w[1]); z,gut=M.zeiten(x,t); q=iter(z); C=[];S=[];E=[];ende=0
    for c in t: # Zeiten auf alle Zeichen (auch Satzzeichen) verteilen
        if M.glatt(c) or c==' ':
            s=next(q,None)
            if s:ende=s[2];C.append(c);S.append(s[1]);E.append(s[2]);continue
        C.append(c);S.append(ende);E.append(ende)
    for j in range(len(C)-1): # Buchstaben dauern bis zum nächsten, höchstens .16 s
        if C[j].isalpha():E[j]=max(E[j],min(S[j+1] if S[j+1]>S[j] else E[j],S[j]+.16))
    y,sr=sf.read(w[1]); sf.write(f'{Zi}/v/{i}.wav',M.librosa.resample(y,orig_sr=sr,target_sr=44100),44100,subtype='PCM_16'); json.dump({'al':{'characters':C,'character_start_times_seconds':S,'character_end_times_seconds':E}},open(f'{Zi}/v/{i}.json','w'))
    print(i,os.path.basename(w[1]),'Fehler',w[2],'Hz',w[3],'Melodie',w[4],'Tempo',w[5],'sicher',round(gut,2),'|',w[6],'| andere:',[(a[1][-5],a[2],a[3]) for a in al[1:]],flush=True)
