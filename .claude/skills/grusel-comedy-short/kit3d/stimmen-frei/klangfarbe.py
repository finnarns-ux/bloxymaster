# klangfarbe.py dateien... -> wie klingt eine Stimme? Höhe, Melodie, Näseln, Helligkeit, Rauheit
import parselmouth as pm,numpy as np,sys
from parselmouth.praat import call
def mess(f):
    s=pm.Sound(f);p=s.to_pitch_ac(time_step=.01,pitch_floor=70,pitch_ceiling=500,very_accurate=True,voicing_threshold=.55);f0=p.selected_array['frequency'];t=p.xs();L=np.array([np.sqrt((s.values[0][max(0,int((x-.02)*s.sampling_frequency)):int((x+.02)*s.sampling_frequency)]**2).mean()) for x in t]);H=s.to_harmonicity_cc(time_step=.01);hh=np.nan_to_num(np.array([H.get_value(x) for x in t]),nan=-9);v=(f0>0);v&=(L>np.percentile(L[v],45))&(hh>np.percentile(hh[v],35))
    fo=s.to_formant_burg(time_step=.01,max_number_of_formants=5,maximum_formant=5300);F=np.array([[fo.get_value_at_time(k,x) for k in(1,2,3,4)] for x in t[v]]);F=np.nanmedian(F,0)
    x=s.values[0];sr=s.sampling_frequency;n=1024;fr=np.fft.rfftfreq(n,1/sr);P=[]
    for a in t[v]:
        i=int(a*sr)-n//2
        if 0<=i<len(x)-n:P.append(np.abs(np.fft.rfft(x[i:i+n]*np.hanning(n)))**2)
    P=np.mean([q/q.sum() for q in P],0);b=lambda lo,hi:10*np.log10(P[(fr>=lo)&(fr<hi)].mean())
    st=12*np.log2(f0[v]/np.median(f0[v]));h=s.to_harmonicity_cc().values;h=h[h>-100]
    return [np.median(f0[v]),np.percentile(f0[v],10),np.percentile(f0[v],90),np.percentile(st,90)-np.percentile(st,10),*F,b(1000,2000)-b(300,800),b(800,1200)-b(300,700),b(2000,4000)-b(300,800),(P*fr).sum(),np.median(h)]
if __name__=='__main__':
    print(f"{'':10s}  Hz  p10  p90  Mel   F1   F2   F3   F4 | 1-2k 0.8-1.2k 2-4k Schwerp HNR")
    for f in sys.argv[1:]:
        m=mess(f);print(f"{f.split('/')[-1][:-4]:10s} {m[0]:4.0f} {m[1]:4.0f} {m[2]:4.0f} {m[3]:4.1f} {m[4]:4.0f} {m[5]:4.0f} {m[6]:4.0f} {m[7]:4.0f} | {m[8]:5.1f} {m[9]:5.1f} {m[10]:5.1f} {m[11]:5.0f} {m[12]:5.1f}")
