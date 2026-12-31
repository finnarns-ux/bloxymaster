// Musterblatt: jede Szene zeigt ein Teil des Baukastens (je 1 Sekunde)
const wand = () => { c.fillStyle = '#3B3150'; c.fillRect(0, 0, W, H); };
const FOLGE = { szenen: [
  { dauer: 1, vig: 0, mal: t => { wand(); Object.keys(GES).forEach((g, i) => { const x = 290 + (i % 2) * 500, y = 1290 + Math.floor(i / 2) * 460; c.save(); c.beginPath(); c.rect(x - 240, y - 1270, 480, 440); c.clip(); bruno(x, y, 1.42, { t: .5, ges: g, wut: g === 'wut' ? 1 : 0, ohneBeine: 1, schale: false }); c.restore(); text(g, x, y - 850, 40, '#fff', { rand: 12 }); }); } },
  { dauer: 1, vig: 0, mal: t => { wand(); ['strich', 'zu', 'klein', 'oval', 'breit', 'auf', 'schief', 'traurig', 'schrei'].forEach((m, i) => { const x = 200 + (i % 3) * 340, y = 350 + Math.floor(i / 3) * 560; oval(x, y, 130, 130, F.haut); bei(x, y, () => mund(m, 120)); text(m, x, y + 190, 40, '#fff'); }); } },
  { dauer: 1, mal: t => { wand(); bruno(300, 1750, 1.05, { t: .5 }); monster(760, 1750, 1.25, { t: .4 }); } },
  { dauer: 1, mal: t => { wand(); monster(300, 1700, 1, { t: .4, laune: -1, blick: [-.4, .4] }); monster(800, 1700, 1, { t: .4, laune: .6, kopftuch: 1 }); } },
  ...['lieb', 'nacht', 'kaputt'].map(z => ({ dauer: 1, mal: t => { strasse(t, z, { umriss: z === 'kaputt' }); bruno(560, 1500, .42, { t: .5 }); } })),
  { dauer: 1, mal: t => kueche(t, { tuer: 0 }) }, { dauer: 1, mal: t => treppe(t, 6, { figur: (x, y, s) => monster(x, y, s, { t }) }) },
  { dauer: 1, mal: t => karte(.6, 'RUNDE 2', 'SCHOKO', () => packung(10, 130, 1.5)) },
] };
