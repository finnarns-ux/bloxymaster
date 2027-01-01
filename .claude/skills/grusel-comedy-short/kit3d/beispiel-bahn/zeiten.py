# Platzhalter-Zeiten für einen Film ohne Ton: aus dem Text entstehen Sprechtempo, Lippen und Untertitel.
# Später ersetzt zeilen.py/stimme.py diese Datei durch echte Aufnahmen, der Film passt sich selbst an.
import json,sys
Z={'n1':'Letzte Runde in der Geisterbahn. Bruno isst Zuckerwatte. Sonst ist keiner mehr da.','t1':'Boah. Wer riecht hier so nach Döner?','g1':'Das ist Parfüm!','t2':'Nur zehn Euro? Merkt man. Vier minus.','h1':'Ich koche dich zur Suppe!','t3':'Fünf. Tu die Gurke mit in die Suppe.','m1':'Uuuuuuuh!','t4':'Danke. Hast du auch feuchtes?','g2':'Dann mach es doch besser!','t5':'Morgen ist Mathe-Test.','a1':'Aaaaaaaah!','n2':'Seit heute arbeitet Bruno hier.','t6':'Hast du dein Zimmer aufgeräumt?'}
TEMPO={'n':.056,'t':.066,'g':.07,'h':.062,'m':.11,'a':.1}; out={}
for k,t in Z.items():
    v=TEMPO[k[0]]; x=.05; b=[]; e=[]
    for i,c in enumerate(t):
        if c in '.!?': b.append([c,x,x]); x+=.26 if i<len(t)-1 else 0; continue
        if c==',': b.append([c,x,x]); x+=.12; continue
        d=v*(1.3 if c.lower() in 'aeiouäöü' else .55 if c==' ' else .85); b.append([c,round(x,3),round(x+d,3)]); x+=d
    D=round(x+.08,3)
    for f in range(int(D*100)):
        q=f/100; a=[c for c,s,z in b if s<=q<z]; e.append(0 if not a or a[0]==' ' else .85 if a[0].lower() in 'aeiouäöü' else .4)
    out[k]={'text':t,'dauer':D,'b':b,'e':[round(sum(e[max(0,i-3):i+4])/len(e[max(0,i-3):i+4]),2) for i in range(len(e))]}
json.dump(out,open('web/stimmen.json','w'),ensure_ascii=False); print({k:v['dauer'] for k,v in out.items()},round(sum(v['dauer'] for v in out.values()),1))
