# zerlegen.py datei.mp3 folge figur -> eine lange Aufnahme (alle Sätze der Figur hintereinander) in folge/roh/<satz>_9.wav zerschneiden
import sys,subprocess,soundfile as sf,numpy as np,messen as M
D,Zi,k=sys.argv[1:4];sys.path.insert(0,Zi);from zeilen import Z
S=[(i,t) for i,t in Z if i[0]==k];tmp=Zi+'/roh/_lang.wav';subprocess.run(['ffmpeg','-v','error','-y','-i',D,'-ac','1','-ar','44100',tmp],check=True);x,sr=sf.read(tmp)
z,gut=M.zeiten(M.laden(tmp),' '.join(t for _,t in S));p=0;B=[]
for i,t in S:n=len(M.glatt(t));B.append((i,t,z[p][1],z[p+n-1][2]));p+=n+1
for j,(i,t,a,b) in enumerate(B):
    von=0 if j==0 else (B[j-1][3]+a)/2;bis=len(x)/sr if j==len(B)-1 else (b+B[j+1][2])/2;f=f'{Zi}/roh/{i}_9.wav';sf.write(f,x[int(von*sr):int(bis*sr)],sr);lp,h=M.hoeren(M.laden(f));print('>',i,round(von,2),round(bis,2),'Fehler',round(M.fehler(M.glatt(t),M.glatt(h)),2),h)
print('> sicher',round(gut,2))
