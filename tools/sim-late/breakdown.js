/* Where do attempts and destroys happen? Per-band means per player (run until +20 or the 150 h cap).
 * Usage: node tools/sim-late/breakdown.js [runs=500] [lightRuns=100] [seed=20261118]
 */
'use strict';
const E = require('./lib/engine.js');
const P = require('./lib/profiles.js');

const runs = +process.argv[2] || 500;
const lightRuns = +process.argv[3] || 100;
const seed = +process.argv[4] || 20261118;
const CAP_H = 150;
const BANDS = [[0, 4], [5, 9], [10, 14], [15, 19]];

[[P.heavy, runs], [P.realistic, runs], [P.light, lightRuns]].forEach(([prof, n]) => {
  const att = Array(20).fill(0), dst = Array(20).fill(0), prot = Array(20).fill(0);
  const probe = { post(S, r) {
    att[r.from]++;
    if (r.outcome === 'destroy') dst[r.from]++;
    if (r.outcome === 'protected') prot[r.from]++;
  } };
  E.runMany(prof, probe, 'standard', n, seed, CAP_H);
  const band = arr => BANDS.map(([a, b]) => (arr.slice(a, b + 1).reduce((x, y) => x + y, 0) / n).toFixed(arr === att ? 0 : 1)).join(' / ');
  const tot = att.reduce((x, y) => x + y, 0), below = att.slice(0, 15).reduce((x, y) => x + y, 0);
  const dTot = dst.reduce((x, y) => x + y, 0), dBelow = dst.slice(0, 15).reduce((x, y) => x + y, 0);
  console.log(`${prof.name}: attempts/run by band +0~4 / +5~9 / +10~14 / +15~19 = ${band(att)}` +
    ` | destroys = ${band(dst)} | share below +15: attempts ${(100 * below / tot).toFixed(0)}%, destroys ${(100 * dBelow / dTot).toFixed(0)}%`);
});
