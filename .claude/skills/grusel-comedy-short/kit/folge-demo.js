// Demo: Kurzfassung von "Der Anruf aus dem Keller". Die Stimmen fehlen noch, die Zeiten stehen schon fest.
const Z = (wer, text, a, b) => ({ wer, text, a, b });
const redet = (t, s, wer = 'Bruno') => (s.zeilen || []).find(z => z.wer === wer && t >= z.a && t <= z.b);
const mundVon = (t, s, ruhe) => mundBei(t, redet(t, s), ruhe);
const amTisch = (t, o = {}) => { bruno(o.x ?? 430, 1700, 1.12, { t, ohneBeine: 1, schale: { x: 0, y: -350, voll: o.voll ?? .7 }, ...o }); };
const zweite = () => { schale(905, 1330, .8, .35); packung(800, 1405, 1.05); }; // Hinweis: zweite Schüssel, ab dem ersten Bild
const FOLGE = { szenen: [
  { dauer: 3.6, uhr: ['STUFE', '0 VON 13'], ut: [[.2, 1.7, 'Der *Anruf* kommt'], [1.7, 3.4, 'aus Brunos *Keller.*']],
    mal: t => kamera(t, { zoom: .05, fx: 560, fy: 1000 }, () => { kueche(t); amTisch(t, { x: 380, blick: [t > 1.6 ? .9 : 0, 0], ges: 'normal' }); tisch(1400); zweite(); telefon(640, 1420, .95, t % 1.2 < .7 ? 1 : 0, t); schale(380, 1318, 1.12, .7); }) },
  { dauer: 2.2, uhr: ['STUFE', '0 VON 13'], zeilen: [Z('Bruno', 'Die Tür ist neu.', .55, 1.45)], ut: [[.5, 1.9, 'Die *Tür* ist neu.']],
    mal: (t, s) => kamera(t, { start: 1.75, zoom: .07, fx: 440, fy: 930 }, () => { kueche(t); amTisch(t, { x: 420, ges: 'skeptisch', blick: [t < 1.6 ? .9 : 0, 0], mund: mundVon(t, s) }); }) },
  { dauer: 2.6, uhr: t => ['STUFE', t < 1.1 ? '3 VON 13' : '4 VON 13', t < 1.1 ? t : t - 1.1], ut: [[.3, 2.2, 'Ich komme jetzt *hoch.*']],
    mal: t => kamera(t, { zoom: .07, fy: 800 }, () => treppe(t, t < 1.1 ? 3 : mix(3, 4, raus((t - 1.1) / .3)), { figur: (x, y, s) => monster(x, y, s, { t, armL: [-260, -420, -90], armR: [260, -420, 90] }) })) },
  { dauer: 2.1, uhr: ['STUFE', '7 VON 13'], zeilen: [Z('Bruno', 'Spart Strom.', .8, 1.5)], ut: [[.75, 1.9, 'Spart *Strom.*']], vig: .2,
    mal: (t, s) => { c.fillStyle = '#07060F'; c.fillRect(0, 0, W, H); kamera(t, { zoom: .05 }, () => { for (const d of [-1, 1]) { const k = Math.max(.5, blinzel(t + 2.2, 1)); c.save(); c.beginPath(); c.ellipse(540 + d * 82, 880, 62, 70, 0, 0, 7); c.clip(); oval(540 + d * 82, 880, 62, 70, F.weiss); oval(540 + d * 82, 890, 26, 29, '#120A16'); c.fillStyle = '#07060F'; c.fillRect(300, 800, 480, 10 + 140 * k); c.restore(); } if (redet(t, s)) bei(540, 1050, () => mund(mundVon(t, s), 90, '#2A2238')); }); } },
  { dauer: 2.7, uhr: ['STUFE', '12 VON 13'],
    mal: t => { const k = weich((t - .5) / .7), w = weich((t - 1.35) / .5); kamera(t, { start: 1.15, zoom: .06, fx: 640, fy: 1040 }, () => { kueche(t, { tuer: .55 * raus(t / .5), imKeller: () => { oval(800, 800, 20, 23, '#F6F2DC'); oval(870, 800, 20, 23, '#F6F2DC'); oval(796, 806, 5, 5, '#120A16'); oval(866, 806, 5, 5, '#120A16'); } }); amTisch(t, { x: 380, ges: t > 1.2 ? 'schock' : 'normal', blick: [.9, .4] }); tisch(1400); schale(905, 1330, .8, .35);
      const hx = mix(mix(930, 830, k), 930, w), hy = mix(mix(900, 1290, k), 1050, w), r = mix(0, 2.2, w); packung(mix(800, hx - 20, w), mix(1405, hy + 90, w), 1.05, r); strich([[900, 880], [mix(1010, 980, k), 1080], [hx + 20, hy]], '#3A3350', 44, 1); klaue(hx, hy, 1.15, 2.5, undefined, undefined, .8);
      if (w > .5) for (let i = 0; i < 26; i++) { const q = (t - 1.6 - rnd(i) * .5); if (q > 0) oval(hx - 90 + rnd(i + 8) * 120, hy + 90 + q * q * 900, 9, 6, ['#8A4B2A', '#A9653A'][i % 2]); } schale(380, 1318, 1.12, .7); }); } },
  { dauer: 2.6, uhr: ['STUFE', '12 VON 13'], zeilen: [Z('Bruno', 'Das war die mit Schoko.', .7, 1.9)], ut: [[.65, 2.3, 'Das war die mit *Schoko.*']],
    mal: (t, s) => { const w = weich((t - 1.2) / 1.4) * .55, zu = t > .9 && t % .5 < .12; kamera(t, { start: 1.9, zoom: .09, fx: 420, fy: 900 }, () => { kueche(t, { tuer: .55 }); amTisch(t, { x: 420, ges: 'schock', g: { brL: w * .7, brR: -w * .7, brH: -20 + 50 * w }, lid: [.05, zu ? .6 : .05], wut: w, mund: redet(t, s) ? mundVon(t, s) : 'traurig' }); }); } },
  { dauer: 2.0, zeilen: [Z('Bruno', 'Man fragt!', .15, 1.3)], ut: [[.1, 1.7, '*Man fragt!*']], vig: .35,
    mal: (t, s) => { strahlen(t * 2, '#7E1420', '#B3262B', 540, 900); kamera(t, { start: 1.35, zoom: .1, stoss: .12 * (1 - raus(t / .2)), wackel: 16 * (1 - t / 2.4), fy: 1000 }, () => { dampf(540, 800, t); bruno(540, 1640, 1.15, { t, ges: 'wut', wut: 1, ohren: 1, mund: t > .15 && t < 1.4 ? (Math.floor(t / .1) % 3 ? 'schrei' : 'auf') : 'traurig', schale: false, armL: [-235, -640, 60], armR: [235, -640, -60] }); }); } },
  { dauer: 2.4, uhr: t => ['STUFE', t < .5 ? '12 VON 13' : '11 VON 13', t < .5 ? 9 : t - .5], ut: [[.8, 2.1, 'Bitte *nicht.*']],
    mal: t => kamera(t, { zoom: .07, start: 1.1, fy: 860 }, () => treppe(t, mix(9, 7.6, raus((t - .5) / .25)), { figur: (x, y, s) => monster(x, y + 60, s * 1.1, { t, laune: -1, blick: [0, -.7], breit: 80, armL: [-120, -640, -160], armR: [120, -640, 160], nick: .04 * Math.sin(t * 30) }) })) },
  { dauer: 3.6, uhr: ['WER HAT MITGEGESSEN?', '2 SCHÜSSELN'], zeilen: [Z('Bruno', 'Wer isst, spült.', 2.1, 3.1)], ut: [[.1, 1.9, '*Schrank* oder *Decke?*'], [2.05, 3.5, 'Wer isst, *spült.*']],
    mal: (t, s) => kamera(t, { start: 1.05, zoom: .045, fx: 600, fy: 1050 }, () => { kueche(t); for (let i = 0; i < 4; i++) bei(470 + i * 85, 60 + (i % 2) * 50, () => { oval(0, 0, 17, 25, '#1D2C3B'); for (let k = 0; k < 4; k++) oval(-14 + k * 9, -32, 5, 8, '#1D2C3B'); }, .6); amTisch(t, { x: 380, ges: 'genervt', blick: [t < 1.9 ? .8 : 0, t < 1.9 ? .4 : 0], mund: mundVon(t, s) }); tisch(1400); zweite(); schale(380, 1318, 1.12, .5); }),
    oben: t => { if (t > .3) knoepfe(t - .3, 'SCHRANK', 'DECKE'); } },
] };
