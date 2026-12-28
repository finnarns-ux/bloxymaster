import torch,sys,glob,re,json,difflib,numpy as np,soundfile as sf,librosa,warnings; warnings.filterwarnings('ignore')
torch.set_num_threads(3); U=torch.jit.load('utmos_cpu.jit',map_location='cpu').eval()
def mos(x,sr):
    y=librosa.resample(x.astype('f4'),orig_sr=sr,target_sr=16000)
    with torch.no_grad():
        try: return float(U(torch.tensor((y*32767).astype('i2'))[None]).mean())
        except Exception: return float(U(torch.tensor((y*32767).astype('i2'))[None]).mean())
def f0(x,sr):
    y=librosa.resample(x.astype('f4'),orig_sr=sr,target_sr=16000); f,v,_=librosa.pyin(y,fmin=80,fmax=900,sr=16000,hop_length=320); f=f[v]; s=12*np.log2(f/np.median(f)); return round(float(np.median(f))),round(float(np.std(s)),1)
if __name__=='__main__':
    for p in sys.argv[1:]:
        x,sr=sf.read(p); x=x if x.ndim==1 else x[:,0]; print(p.split('/')[-1][:22],'MOS %.2f'%mos(x,sr),'F0/Schwankung',f0(x,sr),'Laenge %.1f'%(len(x)/sr),flush=True)
