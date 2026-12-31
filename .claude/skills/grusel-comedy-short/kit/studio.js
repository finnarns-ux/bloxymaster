// Baukasten für flache Grusel-Comedy-Cartoons. Zeichenfläche 1080x1920. Alles hängt nur von der Zeit t (Sekunden) ab.
const W = 1080, H = 1920;
let c; // aktueller Canvas-Kontext, wird vom Player gesetzt

// ---------- Farben ----------
const F = {
  haut: '#E3B78E', hautS: '#C9946C', lid: '#C08A62', wut: '#E2512F', haar: '#3B2A2E', haarS: '#2A1D22',
  mantel: '#4F8A5B', mantelS: '#3A6B49', kragen: '#E9E2C8', pyj: '#D8CDE6', hase: '#F1E6EA', haseR: '#E58FA6',
  linie: '#2B1A22', weiss: '#F7F1E4', lime: '#C6FF3D', rot: '#FF4B3E', gold: '#FFC233',
  wand: '#33475A', wandS: '#2B3C4E', holz: '#5A3B3A', holzS: '#46302F', boden: '#251C2C', nacht: '#141A35',
};

// ---------- Rechnen ----------
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const mix = (a, b, k) => a + (b - a) * k;
const weich = x => (x = cl(x), x * x * (3 - 2 * x));
const raus = x => 1 - Math.pow(1 - cl(x), 3);
const feder = x => (x = cl(x), x === 0 ? 0 : x === 1 ? 1 : 1 + Math.pow(2, -9 * x) * Math.sin((x * 9 - .75) * 2.094));
const von = (t, a, d) => cl((t - a) / d);
const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const farbe = (a, b, k) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], cl(k)))).join(',')})`; };
const toHex = (a, b, k) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(mix(v, y[i], cl(k))).toString(16).padStart(2, '0')).join(''); };

// ---------- Formen ----------
const bei = (x, y, fn, r = 0, sx = 1, sy = sx) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(sx, sy); fn(); c.restore(); };
const fuell = (f, p) => { c.fillStyle = f; c.fill(p); };
const kasten = (x, y, w, h, f, r = 0) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const oval = (x, y, a, b, f, r = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), r, 0, 7); c.fill(); };
const strich = (pts, f, w, kurve) => {
  c.strokeStyle = f; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(...pts[0]);
  if (kurve) c.quadraticCurveTo(...pts[1], ...pts[2]); else pts.slice(1).forEach(p => c.lineTo(...p)); c.stroke();
};
const viel = (pts, f) => { c.fillStyle = f; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); };
const licht = (x, y, r, f, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r), [R, G, B] = hex(f); g.addColorStop(0, `rgba(${R},${G},${B},${a})`); g.addColorStop(1, `rgba(${R},${G},${B},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const text = (s, x, y, px, f, o = {}) => {
  c.font = `${o.osw ? 600 : 800} ${px}px ${o.osw ? 'Oswald' : 'Montserrat'}`; c.textAlign = o.al || 'center'; c.textBaseline = 'middle';
  if (o.rand) { c.lineJoin = 'round'; c.lineWidth = o.rand; c.strokeStyle = o.randF || '#120C18'; c.strokeText(s, x, y); }
  c.fillStyle = f; c.fillText(s, x, y);
};

// ---------- Mund zum Text ----------
// zeile = {text, a, b, zeiten?}. zeiten = Startzeit je Buchstabe (z. B. aus ElevenLabs with-timestamps), sonst gleichmäßig verteilt.
const mundBei = (t, z, ruhe = 'strich') => {
  if (!z || t < z.a || t > z.b) return ruhe;
  t = z.a + Math.floor((t - z.a) / .085) * .085;           // Mund springt etwa 12-mal pro Sekunde, fließt nicht
  const s = z.text.toLowerCase(); let i;
  if (z.zeiten) { i = z.zeiten.findIndex(x => x > t); i = i < 0 ? s.length - 1 : Math.max(0, i - 1); }
  else i = Math.floor((t - z.a) / (z.b - z.a) * s.length);
  const ch = s[i] || ' ';
  if ('aä'.includes(ch)) return 'auf'; if ('ouöü'.includes(ch)) return 'oval'; if ('eiyj'.includes(ch)) return 'breit';
  if ('mbp ,.'.includes(ch)) return 'zu'; return 'klein';
};
const blinzel = (t, seed = 0) => { const p = 3.1 + rnd(seed) * 1.4, x = (t + rnd(seed + 9) * p) % p; return x < .16 ? Math.sin(x / .16 * Math.PI) : 0; };

function mund(art, w, f = F.linie, schrei = 0) { // Mitte 0,0 ; w = Grundbreite
  const innen = '#4A1420', zunge = '#C75B62';
  if (art === 'strich' || art === 'zu') return strich([[-w / 2, 0], [w / 2, 0]], f, w * .13);
  if (art === 'schief') return strich([[-w / 2, 4], [w * .15, 8], [w / 2, -w * .16]], f, w * .13, 1);
  if (art === 'traurig') return strich([[-w / 2, w * .16], [0, -w * .28], [w / 2, w * .16]], f, w * .13, 1);
  if (art === 'zaehne') { kasten(-w * .66, -w * .3, w * 1.32, w * .6, innen, w * .26); kasten(-w * .58, -w * .22, w * 1.16, w * .44, F.weiss, w * .18); for (let i = 1; i < 7; i++) strich([[-w * .58 + i * w * .166, -w * .2], [-w * .58 + i * w * .166, w * .2]], '#CDBFA6', 2.5); return strich([[-w * .56, 0], [w * .56, 0]], '#CDBFA6', 3); }
  const m = { klein: [.28, .13], oval: [.22, .24], breit: [.46, .2], auf: [.36, .36], schrei: [.62, .52] }[art];
  const a = w * m[0], b = w * m[1];
  c.save(); c.beginPath(); c.ellipse(0, 0, a, b, 0, 0, 7); c.fillStyle = innen; c.fill(); c.clip();
  if (b > w * .18) oval(0, b * .95, a * .7, b * .5, zunge);
  if (art === 'breit' || art === 'schrei') kasten(-a, -b * 1.15, 2 * a, b * .5, F.weiss);
  c.restore();
}

function hand(x, y, r, f, zeigt) { oval(x, y, r, r * .92, f); if (zeigt != null) strich([[x, y], [x + Math.cos(zeigt) * r * 1.9, y + Math.sin(zeigt) * r * 1.9]], f, r * .62); }
function arm(sx, sy, hx, hy, bieg, f, fS, w, manschette, haut, zeigt) { // Schlaucharm: Schulter, Hand, Ellbogen-Auslenkung
  const mx = (sx + hx) / 2, my = (sy + hy) / 2, d = Math.hypot(hx - sx, hy - sy) || 1, ex = mx - (hy - sy) / d * bieg, ey = my + (hx - sx) / d * bieg;
  strich([[sx, sy], [ex, ey], [hx, hy]], fS, w); strich([[sx - 3, sy - 4], [ex - 3, ey - 4], [hx - 3, hy - 4]], f, w * .72);
  hand(hx, hy, w * .52, haut, zeigt);
  const k = Math.atan2(hy - ey, hx - ex); bei(hx - Math.cos(k) * w * .55, hy - Math.sin(k) * w * .55, () => kasten(-w * .2, -w * .56, w * .4, w * 1.12, manschette, 6), k);
}

// ---------- Hauptfigur Bruno ----------
// Gemessene Verhältnisse: Kopf 250 hoch, 215 breit, ganze Figur 850 = 3,4 Köpfe. Ursprung = Boden zwischen den Füßen.
const GES = { // lid 0 offen..1 zu | brL/brR Winkel | brH Höhe | mund | blick
  normal: { lid: .5, brL: .02, brR: -.02, brH: 0, mund: 'strich' }, genervt: { lid: .55, brL: .16, brR: -.16, brH: 4, mund: 'strich', blick: [.6, 0] },
  skeptisch: { lid: .48, brL: .1, brR: .2, brH: -4, brRh: -16, mund: 'strich' }, frech: { lid: .5, brL: .1, brR: -.22, brRh: -14, brH: 0, mund: 'schief' },
  schock: { lid: 0, brL: -.12, brR: .12, brH: -20, mund: 'traurig', pup: .55 }, wut: { lid: .16, brL: .42, brR: -.42, brH: 12, mund: 'traurig', pup: .8 },
  zufrieden: { lid: .72, brL: -.05, brR: .05, brH: -4, mund: 'schief' }, denkt: { lid: .3, brL: .1, brR: .14, brRh: -12, brH: 0, mund: 'strich', blick: [.5, -.9] },
};
function kopfPfad(w, h) { // Ei, unten schmaler; Mitte 0,0
  const p = new Path2D(), a = w / 2, b = h / 2;
  p.moveTo(0, -b); p.bezierCurveTo(a * .78, -b, a * 1.02, -b * .5, a, -b * .02); p.bezierCurveTo(a * .98, b * .55, a * .58, b, 0, b);
  p.bezierCurveTo(-a * .58, b, -a * .98, b * .55, -a, -b * .02); p.bezierCurveTo(-a * 1.02, -b * .5, -a * .78, -b, 0, -b); p.closePath(); return p;
}
function bruno(x, y, s, o = {}) {
  const t = o.t || 0, g = { ...GES[o.ges || 'normal'], ...(o.g || {}) }, wut = o.wut || 0, atmen = Math.sin(t * 2.2) * 3;
  const haut = toHex(F.haut, F.wut, wut), hautS = toHex(F.hautS, '#B5341F', wut), lidF = toHex(F.lid, '#A92E1C', wut);
  const zit = wut > .3 ? (rnd(Math.floor(t * 30)) - .5) * 9 * wut : 0;
  bei(x + zit, y, () => {
    if (!o.ohneBeine) {
      oval(0, 6, 150, 20, 'rgba(10,6,16,.35)');
      for (const d of [-1, 1]) {
        kasten(d * 42 - 21, -210, 42, 190, F.pyj); kasten(d * 42 + (d > 0 ? 4 : 4), -210, 17, 190, '#B9ABCF');
        bei(d * 50, -18, () => { // Hasen-Hausschuh
          const z = (o.ohren != null ? o.ohren : .25 + .06 * Math.sin(t * 3 + d));
          for (const e of [-1, 1]) bei(e * 13, -18, () => { oval(0, -26, 10, 30, F.hase); oval(0, -24, 4.5, 20, F.haseR); }, e * mix(.95, .06, z));
          oval(0, 0, 52, 27, F.hase); oval(-15, -5, 4.5, 5.5, F.linie); oval(15, -5, 4.5, 5.5, F.linie); oval(0, 5, 6, 4, F.haseR);
        });
      }
    }
    // Bademantel
    const top = -604 + atmen, m = new Path2D(); m.moveTo(-62, top); m.quadraticCurveTo(-112, top + 14, -114, top + 90); m.lineTo(-136, -170); m.quadraticCurveTo(0, -140, 136, -170); m.lineTo(114, top + 90); m.quadraticCurveTo(112, top + 14, 62, top); m.closePath();
    c.save(); fuell(F.mantel, m); c.clip(m); viel([[40, top], [200, top], [200, -100], [84, -100]], F.mantelS);
    viel([[-46, top - 4], [46, top - 4], [0, top + 205]], F.pyj); viel([[-70, top - 10], [-34, top - 10], [10, top + 214], [-20, top + 226]], F.kragen); viel([[70, top - 10], [34, top - 10], [-10, top + 214], [20, top + 226]], '#D4CBAC');
    kasten(-150, -392, 300, 34, F.kragen); c.restore(); strich([[-8, -370], [-34, -300]], F.kragen, 14); strich([[2, -370], [22, -290]], '#D4CBAC', 14);
    // Kopf
    const nick = o.nick || 0;
    bei(0, -600 + atmen, () => {
      const kp = kopfPfad(215, 250);
      c.translate(0, -118); oval(-106, 22, 20, 27, hautS); oval(106, 22, 20, 27, hautS);
      c.save(); fuell(haut, kp); c.clip(kp); bei(0, 0, () => { c.beginPath(); c.rect(-300, -300, 600, 600); c.moveTo(90, -4); c.ellipse(-26, -4, 116, 150, 0, 0, Math.PI * 2, true); c.fillStyle = hautS; c.fill('evenodd'); });
      c.restore();
      // Augen: Mitte 47 % der Kopfhöhe, Abstand 40 % der Kopfbreite
      const [bx, by] = o.blick || g.blick || [0, 0], bl = wut > .5 ? 0 : blinzel(t, o.seed || 1);
      for (const d of [-1, 1]) bei(d * 43, -4, () => {
        const lid = cl(Math.max(o.lid ? o.lid[d < 0 ? 0 : 1] : g.lid, bl)), p = new Path2D(); p.ellipse(0, 0, 32, 37, 0, 0, 7);
        oval(0, 0, 38, 43, hautS); c.save(); fuell(F.weiss, p); c.clip(p);
        const pr = 13 * (g.pup || 1); oval(bx * 15, mix(4, by * 16 + 4, .9), pr, pr * 1.12, F.linie); oval(bx * 15 - pr * .35, by * 14 - pr * .1, pr * .3, pr * .3, '#fff');
        const ly = -37 + 74 * lid; bei(0, ly, () => { c.fillStyle = lidF; c.fillRect(-50, -90, 100, 90); strich([[-46, 0], [46, 0]], F.linie, 5); }, d * -(g.brL || 0) * .35);
        c.restore(); strich([[-22, 50], [0, 57], [22, 50]], hautS, 4.5, 1);
      });
      strich([[-7, 44], [0, 51], [7, 44]], hautS, 5, 1);
      for (const [sx, sy] of [[-66, 58], [-54, 66], [-74, 68], [66, 58], [54, 66]]) oval(sx, sy, 3, 3, hautS);
      bei(0, 86, () => mund(o.mund || g.mund, 46));
      // Topfschnitt: reicht bis 24 % der Kopfhöhe, Brauen liegen darunter frei
      const h = new Path2D(); h.moveTo(-119, 8); h.bezierCurveTo(-134, -100, -84, -146, 0, -146); h.bezierCurveTo(84, -146, 134, -100, 119, 8); h.quadraticCurveTo(104, 12, 98, -2); h.lineTo(94, -58); h.quadraticCurveTo(0, -76, -94, -58); h.lineTo(-98, -2); h.quadraticCurveTo(-104, 12, -119, 8); h.closePath();
      c.save(); fuell(F.haar, h); c.clip(h); viel([[60, -170], [160, -170], [160, 30], [92, 30], [88, -60]], F.haarS); strich([[-78, -108], [-40, -132], [6, -132]], '#5A444A', 12, 1); c.restore();
      for (const d of [-1, 1]) bei(d * 45, -50 + g.brH + (d > 0 ? g.brRh || 0 : 0), () => strich([[-30, 0], [0, -4], [30, 0]], F.linie, 11, 1), d < 0 ? g.brL : g.brR);
      if (wut > .6) { bei(74, -96, () => { for (let i = 0; i < 4; i++) bei(0, 0, () => strich([[6, 16], [6, 6], [16, 6]], '#8E1512', 6, 1), i * Math.PI / 2); }, 0, 1 + .15 * Math.sin(t * 20)); }
    }, nick);
    // Arme und Sachen
    const L = o.armL || [-44, -330, 46], R = o.armR || [44, -330, -46], S = -545 + atmen;
    const schal = o.schale !== false && (() => { schale(o.schale?.x ?? 0, o.schale?.y ?? -350, 1, o.schale?.voll ?? .7); });
    if (schal) schal();
    arm(-100, S, L[0], L[1], L[2], F.mantel, F.mantelS, 46, F.kragen, haut, L[3]); arm(100, S, R[0], R[1], R[2], F.mantel, F.mantelS, 46, F.kragen, haut, R[3]);
    if (o.loeffel) bei(...o.loeffel, () => { strich([[0, 0], [0, -62]], '#C9CEDB', 9); oval(0, -74, 14, 19, '#E3E7F0'); }, o.loeffelR || 0);
    if (o.vorn) o.vorn();
  }, 0, s);
}
function schale(x, y, s = 1, voll = .7) {
  bei(x, y, () => {
    const p = new Path2D(); p.moveTo(-78, 0); p.quadraticCurveTo(-66, 76, -26, 80); p.lineTo(26, 80); p.quadraticCurveTo(66, 76, 78, 0); p.closePath();
    oval(0, 0, 78, 20, '#CFC7DE'); if (voll > 0) { oval(0, 3, 70, 15, '#F8F2E2'); for (let i = 0; i < 16 * voll; i++) { const a = rnd(i) * 6.28, r = Math.sqrt(rnd(i + 40)); oval(Math.cos(a) * 58 * r, 2 + Math.sin(a) * 10 * r, 9, 5, ['#8A4B2A', '#A9653A', '#6E3820'][i % 3]); } }
    c.save(); fuell('#EFEAF6', p); c.clip(p); viel([[24, -5], [90, -5], [90, 90], [10, 90]], '#CFC7DE'); c.restore();
  }, 0, s);
}
function packung(x, y, s = 1, r = 0) { bei(x, y, () => { kasten(-62, -190, 124, 190, '#D9772B', 6); kasten(30, -190, 32, 190, '#B45C1C', 6); kasten(-52, -168, 80, 44, '#5A2413', 6); text('SCHOKO', -12, -145, 19, '#FFE9B8', { osw: 1 }); schale(-10, -80, .5, 1); }, r, s); }
function telefon(x, y, s = 1, laut = 0, t = 0) { bei(x + laut * Math.sin(t * 70) * 5, y, () => { viel([[-80, 0], [80, 0], [58, -72], [-58, -72]], '#A83232'); oval(0, -34, 28, 28, '#F2E4C8'); oval(0, -34, 11, 11, '#A83232'); if (laut >= 0) { kasten(-88, -100, 176, 30, '#C94343', 15); kasten(-96, -100, 44, 44, '#C94343', 12); kasten(52, -100, 44, 44, '#C94343', 12); } }, laut * Math.sin(t * 60) * .04, s); }

// ---------- Monster: der Kellermann ----------
// Bauregel der Bösen: lang, blass, viel Augenweiß, winzige Pupille, dunkle Ringe, jeder Zahn einzeln sichtbar.
function grinsen(w, h, n, spitz, laune) { // laune 1 = Grinsen, -1 = Angst
  const p = new Path2D(), k = h * laune; p.moveTo(-w, -k * .5); p.quadraticCurveTo(0, k * .75 - h * .15, w, -k * .5); p.quadraticCurveTo(w * .75, k * .9 + h * .35, 0, k + h * .55); p.quadraticCurveTo(-w * .75, k * .9 + h * .35, -w, -k * .5); p.closePath();
  c.save(); fuell('#1C0A14', p); c.clip(p);
  for (let i = 0; i < n; i++) { const x = mix(-w, w, (i + .5) / n), b = w / n * .84, y0 = -k * .5 + (1 - (x / w) ** 2) * (k * .62) - h * .3; viel([[x - b, y0], [x + b, y0], [x + b * (1 - spitz), y0 + h * .95], [x - b * (1 - spitz), y0 + h * .95]], i % 5 === 3 ? '#D8C48C' : '#EFE3BE'); }
  c.restore(); c.strokeStyle = '#6B2136'; c.lineWidth = 7; c.stroke(p);
}
function monster(x, y, s, o = {}) {
  const t = o.t || 0, l = o.laune ?? 1, hautM = '#A9B7A6', hautD = '#7F9184', fell = '#3A3350', fellD = '#2A2440', wog = Math.sin(t * 1.7) * 8;
  bei(x, y, () => {
    oval(0, 0, 190, 24, 'rgba(8,5,14,.4)');
    const p = new Path2D(); p.moveTo(-120, 0); p.bezierCurveTo(-190, -420, -170, -800, -90 + wog, -930); p.lineTo(90 + wog, -930); p.bezierCurveTo(170, -800, 190, -420, 120, 0); for (let i = 0; i < 8; i++) p.lineTo(120 - i * 30 - 15, i % 2 ? 0 : 34); p.closePath();
    c.save(); fuell(fell, p); c.clip(p); viel([[50, -960], [260, -960], [260, 60], [40, 60]], fellD); for (let i = 0; i < 26; i++) { const a = -150 + rnd(i) * 300, b = -880 + rnd(i + 60) * 820; strich([[a, b], [a + 7, b + 30]], i % 2 ? fellD : '#4A4266', 7); } c.restore();
    bei(wog * 1.4, -930, () => {
      const k = kopfPfad(270, 360); c.translate(0, -120); c.rotate(o.nick || 0); c.save(); fuell(hautM, k); c.clip(k); c.beginPath(); c.rect(-300, -300, 600, 600); c.moveTo(108, 0); c.ellipse(-34, 0, 142, 220, 0, 0, Math.PI * 2, true); c.fillStyle = hautD; c.fill('evenodd'); c.restore();
      for (const d of [-1, 1]) { const [bx, by] = o.blick || [0, 0]; oval(d * 60, -34, 62, 74, '#76857C'); oval(d * 58, -40, 52, 60, '#55605F'); oval(d * 58, -44, 45, 51, '#F6F2DC'); const pr = l < 0 ? 7 : 11; oval(d * 58 + bx * 24, -44 + by * 26, pr, pr, '#120A16'); strich([[d * 58 - 34, -118 + (l < 0 ? d * 14 : -d * -8)], [d * 58 + 34, -118 + (l < 0 ? -d * -26 + (d > 0 ? 0 : 0) : -d * 8)]], fellD, 13); }
      strich([[0, -10], [14, 24], [-4, 28]], hautD, 7, 1); bei(0, 92, () => grinsen(o.breit || 98, 46, o.zaehne || 13, l > 0 ? .55 : .15, l));
      if (l < 0) oval(104, -70 + (t * 60) % 60, 9, 15, '#8FC7DE');
      if (o.kopftuch) { const q = new Path2D(); q.moveTo(-146, 10); q.bezierCurveTo(-150, -170, -70, -204, 0, -204); q.bezierCurveTo(70, -204, 150, -170, 146, 10); q.quadraticCurveTo(80, -128, 0, -128); q.quadraticCurveTo(-80, -128, -146, 10); fuell('#C44F5E', q); for (let i = 0; i < 9; i++) oval(-110 + i * 28, -160 + Math.abs(i - 4) * 14, 7, 7, '#F7E3C9'); }
    });
    for (const d of [-1, 1]) { const h = (d < 0 ? o.armL : o.armR) || [d * 210, -170, d * 40]; langarm(d * 96 + wog, -850, h[0], h[1], h[2], fell, hautM, hautD); }
    if (o.vorn) o.vorn();
  }, 0, s);
}
function langarm(sx, sy, hx, hy, b, f, haut, hautD) { const mx = (sx + hx) / 2 + b, my = (sy + hy) / 2; strich([[sx, sy], [mx, my], [hx, hy]], f, 46, 1); klaue(hx, hy, 1, Math.atan2(hy - my, hx - mx), haut, hautD); }
function klaue(x, y, s, r, haut = '#A9B7A6', hautD = '#7F9184', griff = 0) { bei(x, y, () => { oval(0, 0, 34, 30, haut); for (let i = 0; i < 4; i++) { const a = (i - 1.5) * .36, k = griff * .9; const x1 = Math.cos(a) * 66, y1 = Math.sin(a) * 60, x2 = x1 + Math.cos(a + k) * 52, y2 = y1 + Math.sin(a + k) * 52; strich([[14, (i - 1.5) * 12], [x1, y1], [x2, y2]], i % 2 ? hautD : haut, 17); viel([[x2 - 7, y2 - 8], [x2 - 7, y2 + 8], [x2 + 24, y2 + k * 10]], '#2A1D22'); } }, r, s); }

// ---------- Haus-Baukasten ----------
// zustand: 'lieb' | 'nacht' | 'kaputt'. x = Mitte, y = Boden.
const ZUST = {
  lieb: { h1: '#7DB9D2', h2: '#CFE6E4', gras: '#6FA35A', grasD: '#5B8B4C', weg: '#C9BFB4', wegD: '#AFA59C', str: '#6A6470', zaun: '#F4EFE6', baum: '#5E9A55', stamm: '#7A5140', misch: null },
  nacht: { h1: '#0E1438', h2: '#3A3C78', gras: '#27485A', grasD: '#1F3A4B', weg: '#5B587C', wegD: '#4A4768', str: '#2B2944', zaun: '#9A98BE', baum: '#1F4A52', stamm: '#2C2338', misch: ['#1E1B4A', .48] },
  kaputt: { h1: '#4B5670', h2: '#8FA0AC', gras: '#3C5250', grasD: '#314543', weg: '#7F7590', wegD: '#6B627C', str: '#4A4458', zaun: '#B5AEC2', baum: null, stamm: '#3A2836', misch: ['#615C74', .8] },
};
function haus(x, y, s, o = {}) {
  const z = ZUST[o.zustand || 'lieb'], M = f => z.misch ? toHex(f, z.misch[0], z.misch[1]) : f, wand = M(o.wand || '#D98C9A'), wandD = toHex(wand, '#201030', .22), rand = M('#F3EADB'), dach = M(o.dach || '#6A5468'), tuer = M(o.tuer || '#2F8B84'), an = o.licht ?? (o.zustand !== 'lieb'), kap = o.zustand === 'kaputt';
  bei(x, y, () => {
    kasten(118, -600, 52, 130, M('#9A6052')); kasten(110, -612, 68, 18, rand);
    viel([[-230, 0], [-230, -330], [0, -560], [230, -330], [230, 0]], wand); c.save(); c.beginPath(); c.moveTo(-230, 0); c.lineTo(-230, -330); c.lineTo(0, -560); c.lineTo(230, -330); c.lineTo(230, 0); c.clip();
    for (let i = 1; i < 23; i++) strich([[-240, -i * 25], [240, -i * 25]], wandD, 3); viel([[150, 10], [250, 10], [250, -600], [110, -600]], 'rgba(20,8,34,.16)'); c.restore();
    strich([[-262, -302], [0, -566], [262, -302]], dach, 34); strich([[-250, -296], [0, -548], [250, -296]], rand, 9); kasten(-236, -330, 14, 330, rand); kasten(222, -330, 14, 330, rand); kasten(-240, -16, 480, 18, wandD);
    oval(0, -420, 42, 42, rand); oval(0, -420, 31, 31, M('#33475A'));
    const fx = -112; for (const d of [-1, 1]) if (!kap || d < 0) bei(fx + d * 82, -178, () => { kasten(-17, -68, 34, 136, tuer); for (let i = 0; i < 6; i++) strich([[-11, -54 + i * 21], [11, -54 + i * 21]], toHex(tuer, '#201030', .3), 4); }, kap ? .1 : 0);
    if (an) licht(fx, -178, 190, '#FFC46B', .35); kasten(fx - 62, -250, 124, 144, rand); kasten(fx - 52, -240, 104, 124, an ? '#FFCF7A' : M('#9CC4D2')); if (o.imFenster) { c.save(); c.beginPath(); c.rect(fx - 52, -240, 104, 124); c.clip(); bei(fx, -116, o.imFenster); c.restore(); } strich([[fx, -240], [fx, -116]], rand, 7); strich([[fx - 52, -178], [fx + 52, -178]], rand, 7);
    if (kap) { bei(fx, -200, () => kasten(-84, -13, 168, 24, '#5C4A50'), .16); bei(fx, -150, () => kasten(-84, -13, 168, 24, '#6B565A'), -.12); } else { kasten(fx - 70, -104, 140, 26, M('#7A5140'), 4); for (let i = 0; i < 6; i++) oval(fx - 56 + i * 22, -108, 12, 12, M(['#E8C24A', '#E06A6A', '#F3EADB'][i % 3])); }
    kasten(52, -238, 116, 238, rand); kasten(62, -228, 96, 228, tuer); kasten(74, -214, 72, 84, toHex(tuer, '#201030', .18), 4); kasten(74, -116, 72, 90, toHex(tuer, '#201030', .18), 4); oval(146, -110, 7, 7, '#E8C24A'); if (!kap) { c.strokeStyle = M('#4F8A4B'); c.lineWidth = 13; c.beginPath(); c.arc(110, -172, 25, 0, 7); c.stroke(); oval(110, -147, 8, 8, '#D8463F'); }
    viel([[28, -262], [192, -262], [214, -232], [6, -232]], dach); for (const px of [16, 204]) kasten(px - 7, -232, 14, 232, rand); kasten(4, -8, 212, 14, wandD);
    if (o.name) { kasten(286, -92, 12, 92, z.stamm); kasten(252, -134, 80, 46, M('#44598A'), 14); text(o.name, 292, -110, 18, '#fff', { osw: 1 }); }
  }, 0, s);
}
function zaun(x0, x1, y, h, f, kap) { kasten(x0, y - h * .72, x1 - x0, h * .11, f); kasten(x0, y - h * .32, x1 - x0, h * .11, f); for (let x = x0, i = 0; x < x1; x += h * .42, i++) { if (kap && rnd(i) < .16) continue; bei(x, y, () => viel([[0, 0], [0, -h * .85], [h * .11, -h], [h * .22, -h * .85], [h * .22, 0]], f), kap ? (rnd(i + 7) - .5) * .28 : 0); } }
function baum(x, y, s, z) { bei(x, y, () => { if (z.baum) { kasten(-16, -190, 32, 190, z.stamm); oval(0, -300, 130, 140, z.baum); oval(-70, -230, 80, 80, z.baum); oval(74, -236, 86, 84, toHex(z.baum, '#101028', .2)); oval(-34, -340, 46, 34, toHex(z.baum, '#ffffff', .14)); } else { const ast = (x, y, a, l, w) => { if (l < 26) return; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; strich([[x, y], [X, Y]], z.stamm, w); ast(X, Y, a - .5, l * .68, w * .62); ast(X, Y, a + .42, l * .7, w * .62); }; ast(0, 0, -1.57, 170, 36); } }, 0, s); }
function laterne(x, y, s, an) { bei(x, y, () => { kasten(-9, -470, 18, 470, '#2A2638'); kasten(-24, -20, 48, 20, '#2A2638', 6); strich([[0, -466], [0, -540], [74, -528]], '#2A2638', 14, 1); viel([[44, -530], [106, -530], [92, -556], [58, -556]], '#2A2638'); oval(75, -526, 22, 9, an ? '#FFE3A0' : '#8A8798'); if (an) { viel([[56, -524], [94, -524], [250, 0], [-100, 0]], 'rgba(255,215,140,.10)'); licht(75, -520, 170, '#FFD88A', .5); } }, 0, s); }
function strasse(t, zustand, o = {}) {
  const z = ZUST[zustand], g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, z.h1); g.addColorStop(1, z.h2); c.fillStyle = g; c.fillRect(-300, -300, W + 600, H + 600);
  if (zustand === 'lieb') for (let i = 0; i < 5; i++) { const x = ((i * 330 + t * 12) % 1500) - 200, y = 170 + rnd(i) * 330; oval(x, y, 130, 24, '#F5FAF7'); oval(x + 50, y - 22, 80, 22, '#F5FAF7'); }
  else { const r = zustand === 'kaputt' ? 190 : 74, mx = 800, my = zustand === 'kaputt' ? 330 : 240; licht(mx, my, r * 3, '#F4EBC8', .3); oval(mx, my, r, r, '#EFE6C4'); oval(mx - r * .3, my - r * .2, r * .2, r * .15, '#D9CFA8'); oval(mx + r * .35, my + r * .3, r * .15, r * .11, '#D9CFA8'); for (let i = 0; i < 40; i++) oval(rnd(i) * W, rnd(i + 50) * 700, 2.2, 2.2, `rgba(255,255,255,${.3 + .4 * Math.abs(Math.sin(t + i))})`); }
  if (o.umriss) { const u = toHex(z.h1, z.h2, .15); oval(760, 420, 52, 70, u); kasten(738, 470, 44, 90, u); viel([[690, 540], [830, 540], [880, 1200], [640, 1200]], u); strich([[700, 560], [650, 1000]], u, 26); strich([[822, 560], [872, 1000]], u, 26); }
  oval(200, 1190, 620, 210, toHex(z.gras, z.h2, .5)); oval(950, 1210, 560, 190, toHex(z.gras, z.h2, .38)); c.fillStyle = z.gras; c.fillRect(-300, 1130, W + 600, 300);
  baum(-10, 1160, 1, z); baum(545, 1150, 1.05, z); haus(265, 1190, .98, { zustand, wand: '#E3B65C', tuer: '#B5523F', dach: '#51607C', ...o.h1 }); haus(845, 1190, .98, { zustand, wand: '#D98C9A', name: 'BRUNO', ...o.h2 });
  c.fillStyle = z.grasD; c.fillRect(-300, 1190, W + 600, 130); zaun(-40, 1130, 1300, 118, z.zaun, zustand === 'kaputt'); c.fillStyle = z.weg; c.fillRect(-300, 1300, W + 600, 210); for (let i = -4; i < 9; i++) strich([[540 + (i - 2) * 170, 1300], [540 + (i - 2) * 230, 1510]], z.wegD, 5); if (zustand === 'kaputt') for (let i = 0; i < 6; i++) { const x = 80 + i * 180, y = 1350 + rnd(i) * 90; strich([[x, y], [x + 30, y + 24], [x + 18, y + 52], [x + 50, y + 70]], z.wegD, 5); }
  kasten(-300, 1510, W + 600, 22, toHex(z.weg, '#ffffff', .15)); c.fillStyle = z.str; c.fillRect(-300, 1532, W + 600, 700); for (let i = -1; i < 5; i++) kasten(i * 300 + 40, 1720, 170, 20, '#D8B23F'); laterne(80, 1330, 1.05, zustand !== 'lieb');
  if (zustand !== 'lieb') for (let i = 0; i < 12; i++) { const k = (t * .12 + rnd(i)) % 1, x = rnd(i + 5) * W + Math.sin(t + i) * 40; bei(x, k * 1500, () => oval(0, 0, 11, 6, ['#D9772B', '#C9A03A'][i % 2]), t * 2 + i); }
}

// ---------- Innenräume ----------
function kueche(t, o = {}) { // o.tuer 0..1 Kellertür offen, o.dunkel 0..1
  c.fillStyle = F.wand; c.fillRect(-300, -300, W + 600, 1500); for (let i = -4; i < 24; i++) kasten(i * 64, -300, 30, 1500, F.wandS); for (let i = 0; i < 40; i++) { const x = (i % 8) * 150 + (Math.floor(i / 8) % 2) * 75, y = Math.floor(i / 8) * 190 + 40; oval(x, y, 9, 13, '#43596D', .5); }
  kasten(-300, 1090, W + 600, 240, F.holz); kasten(-300, 1078, W + 600, 20, '#7A5550'); for (let i = -2; i < 9; i++) kasten(i * 170 + 20, 1120, 130, 180, F.holzS, 6); c.fillStyle = '#7B4A3C'; c.fillRect(-300, 1330, W + 600, 900);
  for (let r = 0; r < 7; r++) for (let i = -6; i < 7; i++) { const y0 = 1330 + 640 * Math.pow(r / 7, 1.5), y1 = 1330 + 640 * Math.pow((r + 1) / 7, 1.5), k0 = 1 + (y0 - 1330) / 640 * 1.2, k1 = 1 + (y1 - 1330) / 640 * 1.2; if ((r + i) % 2 === 0) viel([[540 + i * 130 * k0, y0], [540 + (i + 1) * 130 * k0, y0], [540 + (i + 1) * 130 * k1, y1], [540 + i * 130 * k1, y1]], '#C99A5E'); }
  // Fenster
  kasten(70, 470, 300, 340, '#D9CDBB', 8); kasten(90, 490, 260, 300, F.nacht); c.save(); c.beginPath(); c.rect(90, 490, 260, 300); c.clip(); licht(285, 560, 130, '#F4EBC8', .35); oval(285, 560, 34, 34, '#EFE6C4'); for (let i = 0; i < 5; i++) { const w = 70, hh = 90 + rnd(i) * 90; kasten(80 + i * 58, 790 - hh, w, hh, '#0C1026'); if (i % 2) kasten(100 + i * 58, 790 - hh + 24, 16, 20, '#FFCF7A'); } c.restore(); strich([[220, 490], [220, 790]], '#D9CDBB', 12); strich([[90, 640], [350, 640]], '#D9CDBB', 12); viel([[40, 440], [130, 440], [96, 830], [40, 850]], '#C46A35'); viel([[400, 440], [310, 440], [344, 830], [400, 850]], '#A8562A'); kasten(24, 428, 392, 18, '#7A5550', 9);
  // Kellertür
  const a = o.tuer || 0; kasten(690, 560, 300, 780, '#7A5550', 6); kasten(714, 584, 252, 756, '#07050C'); if (o.imKeller) { c.save(); c.beginPath(); c.rect(714, 584, 252, 756); c.clip(); o.imKeller(); c.restore(); }
  const b = 252 * (1 - a * .8), q = a * 46; viel([[714, 584], [714 + b, 584 - q], [714 + b, 1340 + q], [714, 1340]], '#4C6B57'); viel([[714 + b * .14, 640], [714 + b * .86, 640 - q * .8], [714 + b * .86, 900], [714 + b * .14, 900]], '#3D5747'); viel([[714 + b * .14, 960], [714 + b * .86, 960], [714 + b * .86, 1280 + q * .8], [714 + b * .14, 1280]], '#3D5747'); oval(714 + b * .9, 940, 13, 13, '#E8C24A');
  if (o.risse) for (let i = 0; i < 7; i++) { const r = i / 7 * 6.28; strich([[840, 800], [840 + Math.cos(r) * 70, 800 + Math.sin(r) * 90], [840 + Math.cos(r + .3) * 130 * o.risse, 800 + Math.sin(r + .3) * 220 * o.risse]], '#0B0810', 6); }
  bei(840, 505, () => { kasten(-112, -36, 224, 72, '#E9DDBF', 8); text('KELLER', 0, 3, 46, '#8E2B2B', { osw: 1 }); }, -.04);
  strich([[540, -300], [540, 170]], '#1A1420', 8); viel([[470, 230], [610, 230], [576, 160], [504, 160]], '#C46A35'); oval(540, 236, 34, 24, '#FFE9A8'); licht(540, 260, 900, '#FFC877', .30);
  if (o.dunkel) { c.fillStyle = `rgba(8,7,24,${.86 * o.dunkel})`; c.fillRect(-300, -300, W + 600, H + 600); }
}
function tisch(y, f = '#8A4F35') { kasten(-300, y, W + 600, 46, toHex(f, '#ffffff', .12)); c.fillStyle = f; c.fillRect(-300, y + 46, W + 600, 900); kasten(-300, y + 46, W + 600, 14, toHex(f, '#201030', .35)); }
function treppe(t, stufe, o = {}) { // Blick von oben hinunter: man sieht nur Trittflächen, unten ist es schwarz. stufe 0 = ganz unten, 13 = bei uns
  c.fillStyle = '#05040A'; c.fillRect(-300, -300, W + 600, H + 600); const n = 13, Y = k => 640 + 1480 * Math.pow(k, 1.9), B = k => 120 + 520 * Math.pow(k, 1.45);
  viel([[540 - B(0), Y(0)], [540 - B(1), Y(1)], [-300, 2200], [-300, -300], [330, 60]], '#15122A'); viel([[540 + B(0), Y(0)], [540 + B(1), Y(1)], [W + 300, 2200], [W + 300, -300], [750, 60]], '#100D20');
  viel([[540 - B(0), Y(0)], [540 + B(0), Y(0)], [750, 60], [330, 60]], '#07060E'); licht(540, 560, 420, '#6E86B0', .16);
  for (const d of [-1, 1]) strich([[540 + d * (B(0) + 26), Y(0) - 150], [540 + d * (B(1) + 260), Y(1) - 620]], d < 0 ? '#5B3F3C' : '#47302F', 26);
  const fig = () => { const k = cl(stufe / n); o.figur(540, Y(k) + 6, .33 + .72 * Math.pow(k, 1.45)); }; let da = !o.figur;
  for (let i = 0; i < n; i++) { const k = i / n, q = (i + 1) / n, h = .06 + .94 * Math.pow(k, .9), y = Y(k), y2 = Y(q); if (!da && i > stufe) { fig(); da = true; }
    viel([[540 - B(k), y], [540 + B(k), y], [540 + B(q), y2], [540 - B(q), y2]], toHex('#0C0A16', '#6E4B43', h)); kasten(540 - B(k), y - 2, 2 * B(k), 5 + 13 * k, toHex('#141022', '#A6765F', h)); kasten(540 - B(k) * .98, y - 2 - (4 + 12 * k), 1.96 * B(k), 4 + 12 * k, '#07050C'); }
  if (!da) fig(); licht(540, 2050, 1000, '#FFC877', .30);
}
function strahlen(t, f1, f2, x = 540, y = 960) { c.fillStyle = f1; c.fillRect(-300, -300, W + 600, H + 600); c.save(); c.translate(x, y); c.rotate(t * .12); for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); viel([[0, 0], [-150, -1900], [150, -1900]], f2); } c.restore(); }

// ---------- Kamera und Bild ----------
// zoom in Anteil pro Sekunde: .06 bis .08 im flachen Look. fx, fy = Punkt, auf den die Kamera zufährt.
const kamera = (t, o, fn) => { const z = (o.start || 1) * (1 + (o.zoom ?? .06) * t) * (1 + (o.stoss || 0)), w = o.wackel || 0; c.save(); c.translate(W / 2 + (rnd(Math.floor(t * 30)) - .5) * w, H / 2 + (rnd(Math.floor(t * 30) + 99) - .5) * w); c.rotate(o.dreh || 0); c.scale(z, z); c.translate(-(o.fx ?? 540), -(o.fy ?? 960)); fn(); c.restore(); };
const vignette = (st = .62) => { const g = c.createRadialGradient(540, 900, 480, 540, 960, 1260); g.addColorStop(0, 'rgba(10,5,20,0)'); g.addColorStop(1, `rgba(10,5,20,${st})`); c.fillStyle = g; c.fillRect(0, 0, W, H); };

// ---------- Einblendungen (nach der Kamera zeichnen, sie bewegen sich nicht mit) ----------
function uhr(titel, wert, t, seit = 9) { // links oben: 5 % vom Rand, 10 bis 18 % der Höhe
  c.font = '600 74px Oswald'; const a = c.measureText(wert).width; c.font = '600 28px Oswald'; const b = c.measureText(titel).width + 30, w = Math.max(a, b, 230) + 48, p = 1 + .22 * (1 - raus(seit / .25));
  kasten(52, 197, w, 150, 'rgba(16,9,22,.80)', 20); if (t % 1 < .6) oval(82, 235, 8, 8, F.rot); text(titel, 100, 234, 28, '#FF6A5C', { osw: 1, al: 'left' }); const um = /[ÄÖÜ]/.test(wert); bei(72, um ? 302 : 296, () => { c.shadowColor = 'rgba(255,60,50,.7)'; c.shadowBlur = 20; text(wert, 0, 2, um ? 62 : 74, F.rot, { osw: 1, al: 'left' }); c.shadowBlur = 0; }, 0, p);
}
function untertitel(s, t, a) { // *Wort* wird farbig. Mitte bei 75 % der Höhe
  const px = 54, teile = s.toUpperCase().split(/(\*[^*]+\*)/).filter(Boolean), k = weich((t - a) / .1); c.font = `800 ${px}px Montserrat`; const br = teile.map(x => c.measureText(x.replace(/\*/g, '')).width), ges = br.reduce((x, y) => x + y, 0), sk = Math.min(1, 860 / ges);
  c.save(); c.globalAlpha = k; bei(540, 1440, () => { for (const rand of [1, 0]) { let x = -ges / 2; teile.forEach((q, i) => { const f = q[0] === '*' ? F.lime : '#fff'; if (rand) text(q.replace(/\*/g, ''), x, 0, px, 'rgba(0,0,0,0)', { al: 'left', rand: 18 }); else text(q.replace(/\*/g, ''), x, 0, px, f, { al: 'left' }); x += br[i]; }); } }, 0, sk * mix(.92, 1, k)); c.restore();
}
function karte(t, titel, wort, sache) { strahlen(t, '#2C1B40', '#4A3148', 540, 930); const p = 1 + .14 * (1 - raus(t / .22)); bei(540, 930, () => { text(titel, 0, -375, 190, '#fff', { osw: 1, rand: 34 }); sache(); kasten(-370, 320, 740, 165, 'rgba(16,9,22,.72)', 82); text(wort, 0, 406, 112, F.gold, { osw: 1 }); }, 0, p * (1 + t * .03)); }
function knoepfe(t, l, r) { [[l, 300, '#2F9E68', 0], [r, 780, '#CF4B57', .12]].forEach(([s, x, f, d]) => { const k = feder((t - d) / .45); if (k <= 0) return; bei(x, 470, () => { kasten(-206, -70, 412, 140, '#160E1E', 70); kasten(-194, -58, 388, 116, f, 58); kasten(-170, -48, 340, 34, 'rgba(255,255,255,.22)', 17); text(s, 0, 5, 74, '#fff', { osw: 1 }); }, 0, k * (1 + .025 * Math.sin(t * 6 + x))); }); }
function dampf(x, y, t) { for (const d of [-1, 1]) for (let i = 0; i < 5; i++) { const k = (t * 1.4 + i / 5) % 1; oval(x + d * (40 + k * 190), y - k * 130, 16 + k * 42, 14 + k * 36, `rgba(255,240,230,${.6 * (1 - k)})`); } }

// ---------- Szenen aus Stimmen bauen ----------
// TEXTE = {id:{wer, text, dauer, zeiten, ut}}. ut = 'Unter Brunos *Kissen* | liegt ein *Euro.*' (| trennt Untertitel, * färbt)
// szene({sagt:[pause,'id',pause,'id',pause], mal, uhr, oben, laute:[[t,name,stärke]], stille:[a,b]}) rechnet Dauer, Mundzeiten und Untertitel aus.
function szene(o) {
  let t = 0; const zeilen = [], ut = [];
  for (const q of o.sagt || []) { if (typeof q === 'number') { t += q; continue; }
    const z = TEXTE[q], a = t, b = a + Math.max(.3, z.dauer - .3), teile = (z.ut || z.text).split('|').map(x => x.trim()); let suche = 0;
    const starts = teile.map(p => { const roh = p.replace(/\*/g, ''), i = Math.max(suche, z.text.indexOf(roh.split(' ')[0], suche)); suche = i + roh.length; return a + (z.zeiten?.[i] ?? 0); });
    teile.forEach((p, i) => ut.push([starts[i], i + 1 < teile.length ? starts[i + 1] : b + .35, p])); zeilen.push({ id: q, wer: z.wer, text: z.text, a, b, zeiten: z.zeiten?.map(x => x + a) }); t = b; }
  return { ...o, dauer: o.dauer ?? t, zeilen, ut: ut.map(([a, b, p], i) => [a, Math.min(b, ut[i + 1]?.[0] ?? b), p]) };
}
const wer = (t, s, w) => (s.zeilen || []).find(z => z.wer === w && t >= z.a && t <= z.b);
const mundVon = (t, s, w, ruhe = 'strich') => mundBei(t, wer(t, s, w), ruhe);
const offen = art => ({ klein: .3, oval: .55, breit: .5, auf: 1, schrei: 1 }[art] || 0);
const schnitt = (t, ...teile) => { let i = teile.length - 1; while (i && t < teile[i][0]) i--; teile[i][1](t - teile[i][0]); }; // schnitt(t,[0,fnA],[1.6,fnB])

// ---------- Ablauf ----------
// Folge = {szenen:[{dauer, uhr:[titel, wert], zeilen:[{wer,text,a,b}], ut:[[a,b,'TEXT *WORT*']], mal(t, sz)}]}
function spieler(folge) {
  let a = 0; for (const s of folge.szenen) { s.von = a; a += s.dauer; } folge.dauer = a;
  return T => { const s = folge.szenen.find(q => T < q.von + q.dauer) || folge.szenen.at(-1), i = folge.szenen.indexOf(s), t = T - s.von; c.save(); c.clearRect(0, 0, W, H); s.mal(t, s); if (s.vig !== 0) vignette(s.vig);
    if (s.uhr) { const u = typeof s.uhr === 'function' ? s.uhr(t) : s.uhr, v = folge.szenen[i - 1]?.uhr; uhr(u[0], u[1], T, u[2] ?? (Array.isArray(v) && v[1] === u[1] ? 9 : t)); }
    if (s.oben) s.oben(t, s); for (const [x, y, q] of s.ut || []) if (t >= x && t < y) untertitel(q, t, x); c.restore(); };
}
