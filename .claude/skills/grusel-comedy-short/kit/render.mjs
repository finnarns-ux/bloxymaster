// node render.mjs <folge.js> <ziel.mp4> [ton.wav]      ganzes Video
// node render.mjs <folge.js> <ziel.png> 0.5,3,7.2      Kontrolltafel mit Einzelbildern
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { spawn, execFileSync } from 'node:child_process'; import { createRequire } from 'node:module'; import path from 'node:path';
let pw; try { pw = createRequire(import.meta.url)('playwright'); } catch { pw = createRequire(execFileSync('npm', ['root', '-g']).toString().trim() + '/x.js')('playwright'); }
const [folge, ziel, extra] = process.argv.slice(2); if (!ziel) { console.error('Aufruf: node render.mjs <folge.js> <ziel.mp4|ziel.png> [ton.wav|zeiten]'); process.exit(2); }
const wurzel = import.meta.dirname, fp = path.resolve(folge), typ = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };
const srv = createServer(async (q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = u === '/_folge.js' ? fp : path.join(wurzel, path.normalize(u)); try { const d = await readFile(f); r.setHeader('content-type', typ[path.extname(f)] || 'application/octet-stream'); r.end(d); } catch { r.statusCode = 404; r.end(); } }).listen(0, '127.0.0.1'); await new Promise(k => srv.once('listening', k));
const url = `http://127.0.0.1:${srv.address().port}/index.html?folge=/_folge.js`, br = await pw.chromium.launch();
const seite = async () => { const s = await br.newPage({ viewport: { width: 540, height: 960 } }); s.on('pageerror', e => { console.error('FEHLER:', e.message); process.exit(1); }); await s.goto(url); s.dauer = await s.evaluate(() => window.bereit); return s; };
const hol = (s, t, art = 'image/jpeg') => s.evaluate(([t, a]) => { bild(t); return document.getElementById('b').toDataURL(a, .93).split(',')[1]; }, [t, art]).then(x => Buffer.from(x, 'base64'));
if (ziel.endsWith('.png')) {
  const s = await seite(), z = (extra || '0').split(',').map(Number), sp = Math.min(z.length, 5), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-i', '-', '-vf', `scale=432:-1,tile=${sp}x${Math.ceil(z.length / sp)}`, '-frames:v', '1', ziel], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (const t of z) ff.stdin.write(await hol(s, t)); ff.stdin.end(); await new Promise(k => ff.on('close', k));
} else {
  const n = 4, ss = await Promise.all(Array.from({ length: n }, seite)), N = Math.round(ss[0].dauer * 30);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', '30', '-i', '-', ...(extra ? ['-i', extra] : []), '-map', '0:v', ...(extra ? ['-map', '1:a', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '44100', '-c:a', 'aac', '-b:a', '192k'] : []), '-t', String(N / 30), '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', ziel], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i += n) { const b = await Promise.all(ss.slice(0, Math.min(n, N - i)).map((s, k) => hol(s, (i + k) / 30))); for (const x of b) if (!ff.stdin.write(x)) await new Promise(k => ff.stdin.once('drain', k)); if (i % 120 === 0) console.log(`Bild ${i} von ${N}`); }
  ff.stdin.end(); await new Promise(k => ff.on('close', k));
}
await br.close(); srv.close(); console.log('Fertig:', ziel);
