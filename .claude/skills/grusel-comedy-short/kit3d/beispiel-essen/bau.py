# kopf.js + szenen.js + Schluss aus der letzten Folge -> web/film.js
k=open('kopf.js').read(); z=open('szenen.js').read(); q=open('web/film.js').read(); open('web/film.js','w').write(k+z+q[q.index("// ---------- Untertitel"):])
