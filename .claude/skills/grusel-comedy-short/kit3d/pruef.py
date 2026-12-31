import sys,numpy as np,wave,json,subprocess
def f0(f):
    w=wave.open(f);x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;x=x[:len(x)//4*4].reshape(-1,4).mean(1);sr=11025;o=[]
    for i in range(0,len(x)-600,220):
        s=x[i:i+600];e=np.sqrt((s**2).mean())
        if e<.02:continue
        s=s-s.mean();a=np.fft.irfft(abs(np.fft.rfft(s,2048))**2)[:300];a/=a[0];lo,hi=sr//500,sr//55;j=lo+a[lo:hi].argmax()
        if a[j]>.45:o.append(sr/j)
    return np.array(o or [0]),x
for f in sys.argv[1:]:
    p,x=f0(f'v/{f}.wav');t=json.loads(subprocess.run(['curl','-s','-H','xi-api-key: x','-F',f'file=@v/{f}.mp3','-F','model_id=scribe_v1','https://api.elevenlabs.io/v1/speech-to-text'],capture_output=True).stdout)
    print(f'{f:10s} F0 {np.median(p):.0f} ({np.percentile(p,10):.0f}-{np.percentile(p,90):.0f}) Umfang {12*np.log2(np.percentile(p,90)/max(np.percentile(p,10),1)):.1f} HT | {t.get("language_code")} {t.get("language_probability")} | {t.get("text")}')
