# stimmton.py: nur die Stimmen, an die richtigen Stellen gelegt (ohne Musik und Geräusche) -> ton.wav
import json,wave,numpy as np
SR=44100; P=json.load(open('plan.json')); n=int(P['dauer']*SR); st=np.zeros((2,n)); PAN={'n':0,'t':.05,'g':.18,'h':-.22,'m':.22,'a':0}; VOL={'a':1.15}
for i,a in P['stimmen']:
    w=wave.open(f'v/{i}_f.wav'); y=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.*VOL.get(i[0],1); k=int(a*SR); y=y[:n-k]; p=PAN[i[0]]
    st[0,k:k+len(y)]+=y*np.cos((p+1)*np.pi/4)*1.414; st[1,k:k+len(y)]+=y*np.sin((p+1)*np.pi/4)*1.414
st=np.tanh(st*1.1)/1.1; st*=.9/abs(st).max(); w=wave.open('ton.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st.T*32767).astype(np.int16).tobytes()); print('ton.wav',P['dauer'])
