# hoertest: versteht die Spracherkennung jeden Satz an seiner Stelle im fertigen Video? python hoermama.py video ordner teil/teile
import json,subprocess,sys,messen as M
B=sys.argv[2]+'/'; k,n=map(int,sys.argv[3].split('/')); P=json.load(open(B+'plan.json')); S=json.load(open(B+'web/stimmen.json')); W=f'{B}pruef{k}.wav'
subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[1],'-ac','1','-ar','16000',W],check=True); x=M.laden(W)
for i,a in P['stimmen'][k::n]:
    y=x[int(max(0,a-.1)*16000):int((a+S[i]['dauer']+.2)*16000)]; _,h=M.hoeren(y); print(i,round(a,2),'Fehler',round(float(M.fehler(M.glatt(S[i]['text']),M.glatt(h))),2),'|',h,flush=True)
