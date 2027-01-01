# geisterwahl.py ziel: schneidet die entworfenen Figuren-Takes (ziel/gei/<figur><n>.wav) in Sätze -> ziel/roh/<kürzel>_<n>.wav und misst sie
import sys,glob,numpy as np,soundfile as sf,messen as M
Zi=sys.argv[1]; T={'g':['g1','g2'],'h':['h1','lachen'],'m':['m1','m2'],'a':['a1','x','a2'],'w':['w1','x','w2']}; S={'g1':'Das ist Parfüm!','g2':'Dann mach es doch besser!','h1':'Ich koche dich zur Suppe!'}
def teile(x,sr,n): # an den n-1 längsten Pausen schneiden
    w=sr//100; h=np.array([np.sqrt((x[k:k+w]**2).mean()) for k in range(0,len(x)-w,w)]); an=h>.05*h.max(); i=np.where(an)[0]; a,b=i[0],i[-1]; P=[];k=a
    while k<b:
        if not an[k]:
            j=k
            while not an[j]:j+=1
            P.append((j-k,k,j)); k=j
        else:k+=1
    P=sorted(sorted(P)[::-1][:n-1],key=lambda q:q[1]); r=[];s=a
    for _,k,j in P:r.append((s,k));s=j
    r.append((s,b+1)); return [x[max(0,(u-4)*w):(v+6)*w] for u,v in r]
for f in sorted(glob.glob(Zi+'/gei/*.wav')):
    k,n=f[-5-1+0],f[-5]; x,sr=sf.read(f); q=teile(x,sr,len(T[k]))
    for name,y in zip(T[k],q):
        sf.write(f'{Zi}/roh/{name}_{n}.wav',y,sr); z=M.laden(f'{Zi}/roh/{name}_{n}.wav'); f0,_,_=M.librosa.pyin(z,fmin=60,fmax=900,sr=16000,frame_length=1024); f0=f0[~np.isnan(f0)]; _,ho=M.hoeren(z)
        st=12*np.log2(f0/np.median(f0)) if len(f0) else np.zeros(2); print(name,n,round(len(y)/sr,2),'s Hz',int(np.median(f0)) if len(f0) else 0,'Melodie',round(float(np.percentile(st,90)-np.percentile(st,10)),1),'Fehler',round(float(M.fehler(M.glatt(S[name]),M.glatt(ho))),2) if name in S else '-','|',ho)
