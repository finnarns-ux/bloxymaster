# prüft am fertigen Video: versteht die Spracherkennung jeden Satz an seiner Stelle?
import json,subprocess,sys,messen as M
B='../bahn/'; P=json.load(open(B+'plan.json')); S=json.load(open(B+'web/stimmen.json'))
subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[1],'-ac','1','-ar','16000',B+'pruef.wav'],check=True); x=M.laden(B+'pruef.wav')
for i,a in P['stimmen']:
    y=x[int(max(0,a-.1)*16000):int((a+S[i]['dauer']+.2)*16000)]; _,h=M.hoeren(y); print(i,round(a,2),'Fehler',round(float(M.fehler(M.glatt(S[i]['text']),M.glatt(h))),2),'|',h)
