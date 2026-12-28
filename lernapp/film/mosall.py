import json,soundfile as sf,bew
C=json.load(open('bew.json'))
for k,c in C.items():
    if 'mos' not in c: x,sr=sf.read(f'takes/{k}.wav'); c['mos']=round(bew.mos(x,sr),2); c['f0'],c['var']=bew.f0(x,sr)
json.dump(C,open('bew.json','w'),ensure_ascii=False,indent=0)
