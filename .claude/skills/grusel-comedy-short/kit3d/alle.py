import sys;sys.path.insert(0,'.')
from tts import *;from zeilen import Z
with ThreadPoolExecutor(2) as p:list(p.map(lambda j:tts(*j),[z for z in Z if not os.path.exists(f'v/{z[0]}.wav')]))
