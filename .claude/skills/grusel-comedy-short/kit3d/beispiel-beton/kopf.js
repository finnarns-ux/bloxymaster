// Folge "Beton": Ein Monster will Bruno fressen, und ein Betonmann steht die ganze Zeit daneben
import { buehne } from './buehne.js'; import { THREE, V, PI, kl, mix, wei, raus, rein, feder, stoss, rnd, rau, lippen } from './kern.js'; import { Grollo } from './monster.js'; import { Beton } from './beton.js'; import { Schuessel, Loeffel, Packung, Spritzer } from './requisiten.js';
const S = await (await fetch('stimmen.json')).json(), X = await buehne(), { b, h, ku, ga } = X, c = X.c, HP = PI / 2, s0 = X.s;
const G = Grollo(s0), C = Beton(s0), sb = Schuessel(s0), lo = Loeffel(s0), pa = Packung(s0), s1 = Spritzer(s0), s2 = Spritzer(s0, 22);
const WO = {}, W = (i, n) => { if (!WO[i]) { WO[i] = []; let neu = 1; for (const [ch, a] of S[i].b) { if (ch === ' ') neu = 1; else if (neu) { WO[i].push(a); neu = 0; } } } return WO[i][n] ?? S[i].dauer; };
let T = 0, sz = null; const st = i => T - (sz.st[i] ?? 99), L = i => lippen(S[i], st(i)), K = (p, l, fov, o) => ({ p, l, fov, ...o }), nach = i => st(i) - S[i].dauer, red = i => st(i) > -.06 && nach(i) < .06;
const kam = (a, z, k, o) => ({ ...a, p: a.p.map((v, i) => mix(v, z.p[i], k)), l: a.l.map((v, i) => mix(v, z.l[i], k)), fov: mix(a.fov, z.fov, k), roll: mix(a.roll || 0, z.roll || 0, k), ...o });
// ---------- Grundhaltungen ----------
const still = { o: 0, w: .35, r: 0, z: 0, e: 0 }, kau = () => ({ o: .06 + .06 * Math.sin(T * 9), w: .28 + .24 * Math.sin(T * 9 + 1.3), r: 0, z: 0, e: 0 }), TI = { x: -1.4, y: .375, z: .62, ry: .12 }, baum = (a = 1) => [[-.1, .03 + .02 * Math.sin(T * 5), .25 + .09 * a * Math.sin(T * 4), .25], [.1, .03 - .02 * Math.sin(T * 5), .25 - .09 * a * Math.sin(T * 4), .25]], rollen = k => { const a = PI * (1 - wei(k)); return [Math.cos(a) * .9, .25 + .75 * Math.sin(a)]; };
const OB = V(), ZI = V();
// Bruno auf dem Tisch mit Schüssel und Löffel. loe: 0 = Löffel in der Schüssel, 1 = am Mund, 2 = frei (hR gilt)
const bru = (o = {}) => { const l = o.loe ?? 0, hL = o.hL || [-.1, .34, .27], sch = o.schief2 || 0, zu = [[.13, .47, .3], [.15, .59, .36]], hR = l === 2 ? (o.hR || [.28, .2, .2]) : zu[0].map((v, i) => mix(v, zu[1][i], l)); b.setz(T, { ...TI, auf: [.46, .42], laune: -.35, mund: still, griff: [.55, .6], fuss: baum(.7), pol: [[-1, -.7, -.3], [.9, -.6, -.3]], ...o, hL, hR }); b.g.updateMatrixWorld(true);
  if (o.schuessel !== 0) { sb.visible = true; b.ob.localToWorld(OB.set(hL[0] + .1, hL[1] + .0, hL[2] + .1)); sb.position.copy(OB); sb.rotation.set(.05, 0, sch + .03 * Math.sin(T * 2)); sb.fl.visible = !o.leer; }
  if (o.loeffel !== 0) { lo.visible = true; const a = b.ob.localToWorld(V(hR[0] - .01, hR[1] + .055, hR[2] + .03)), z = o.lziel ? V(...o.lziel) : b.ob.localToWorld(l > .5 && l < 2 ? V(-.02, .585, .34) : V(hL[0] + .12, hL[1] + .06, hL[2] + .1)); lo.position.copy(a); lo.quaternion.setFromUnitVectors(V(0, 1, 0), z.sub(a).normalize()); lo.voll.visible = l > .2 && l < 2; } };
const essen = (u, tk = 1.5) => { const q = (u % tk) / tk; return stoss(q, .1, .35, .48, .7); };
const gro = (o = {}) => G.setz(T, { auf: [.86, .82], braue: { w: .4 }, wut: .25, laune: -.3, mund: still, ...o });
const CP = [-.2, 0, -.55], bet = (o = {}) => C.setz(T, { p: CP, ry: -.08, ...o });
const kue = (o = {}) => { h.g.visible = false; ku.setz(T, { da: 1, leer: 1, tuer: 1, ...o }); pa.visible = true; pa.position.set(-1.86, .835, .2); pa.rotation.y = .35; };
const KU = { hoch: 4.6 }, TAG = 0, hoch = [[-.78, 1.42, .28], [.78, 1.42, .28]], beben = u => .3 * Math.exp(-Math.max(0, u) * 7) * (u > 0 ? 1 : 0);
// Schleichen: Knie hoch, kurz einfrieren, leise aufsetzen
const schleich = ph => { const n = Math.floor(ph), f = wei((ph - n) / .72), li = n % 2, Q = .26, fu = [0, 0]; fu[li] = [li ? .24 : -.24, .3 * Math.sin(f * PI), mix(-Q, Q, f), .5 * Math.sin(f * PI)]; fu[1 - li] = [li ? -.24 : .24, 0, mix(Q, -Q, f), 0]; return { fuss: fu, tief: .05 - .05 * Math.sin(f * PI), neig: (li ? -1 : 1) * .1 * Math.sin(f * PI), lean: .12 }; };
