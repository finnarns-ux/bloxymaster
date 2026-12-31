# sz.py name spalten "szene:anteil,anteil;szene:..." -> Bogen
import json,sys,subprocess
P=json.load(open('plan.json'))['szenen'];t=[]
for q in sys.argv[3].split(';'):
    i,a=q.split(':'); s,d=P[int(i)-1]; t+=[f'{s+d*float(x):.2f}' for x in a.split(',')]
n=int(sys.argv[2]); r=subprocess.run(['bash','tafel.sh',sys.argv[1],f'{n}x{-(-len(t)//n)}',','.join(t),sys.argv[4] if len(sys.argv)>4 else '200'],capture_output=True,text=True,timeout=110); print(r.stdout[-300:])
