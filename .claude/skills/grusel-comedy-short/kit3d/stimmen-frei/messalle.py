# messalle.py <figuren, z. B. tdf> -> misst alle Vorschläge in ent/
import re,glob,messen
src=open('entwurf.py').read();ns={};exec(src[src.index('F={'):src.index('m=Qwen3')],ns)
import sys
for f in sorted(glob.glob('ent/['+sys.argv[1]+']*.wav')):w=messen.werte(f,ns['F'][f[4]][0]);print(f,w)
