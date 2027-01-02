# bogen.py ziel.jpg spalten breite szene:anteil,...;... -> Bogen aus fertigen Bildern in film/
import json,subprocess,sys
P=json.load(open('plan.json'))['szenen'];n=int((P[-1][0]+P[-1][1])*30)-1;z,sp,w=sys.argv[1],int(sys.argv[2]),sys.argv[3]
k=[min(n,int((P[int(q.split(':')[0])-1][0]+P[int(q.split(':')[0])-1][1]*float(f))*30)) for q in sys.argv[4].split(';') for f in q.split(':')[1].split(',')]
h=int(int(w)*16/9)//2*2;m=len(k)
subprocess.run(['ffmpeg','-v','error','-y']+sum([['-i',f'film/{i:05d}.jpg'] for i in k],[])+['-filter_complex',''.join(f'[{i}]scale={w}:{h}[a{i}];' for i in range(m))+''.join(f'[a{i}]' for i in range(m))+f'xstack=inputs={m}:fill=black:layout='+'|'.join(f'{int(w)*(i%sp)}_{h*(i//sp)}' for i in range(m)),'-frames:v','1',z],check=True)
