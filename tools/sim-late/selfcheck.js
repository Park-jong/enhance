/* Tool self-check: the sim reads the game's own chance options and its engine hooks work, using the real rules.
 * Usage: node tools/sim-late/selfcheck.js
 */
'use strict';
const assert = require('assert');
const E = require('./lib/engine.js');
const P = require('./lib/profiles.js');
const { C, R, SV } = E;

const T = 1_800_000_000_000;
const fresh = lv => { const S = SV.defaultState(T); S.swords[0].lv = lv; S.best = lv; S.gold = 1e9; return S; };
const snapshot = () => JSON.stringify([C.RATE, C.BONUS_CAP, C.PITY_STEP, C.PITY_MAX, globalThis.SG.config.forceSuccess]);
const before = snapshot();
let n = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); n++; };

// G: tool chance options equal the game's (gauge-full / mastery state) - guards against option drift
{
  const S = fresh(17); const sw = R.activeSword(S);
  const i = R.gaugeIndex(17), m = R.masteryIndex(17);
  S.gauge[i] = C.GAUGE_N[i]; S.mastery[m] = 5;
  const opts = R.enhanceOpts(S);
  ok(opts.gaugeFull === true && opts.mastery === 5, 'enhanceOpts reflects gauge-full / mastery');
  ok(JSON.stringify(R.currentChances(S)) === JSON.stringify(R.chances(sw, opts)), 'game currentChances === chances(enhanceOpts)');
  const g = R.chances(sw, Object.assign({}, opts, { bless: false, anvilGrade: 0 })).succ;
  ok(g === 100, 'gauge-full state yields 100% in tool-side chance (got ' + g + ')');
  S.gauge[i] = 0;
  const withM = R.chances(sw, Object.assign({}, R.enhanceOpts(S), { bless: false, anvilGrade: 0 })).succ;
  ok(withM === R.chances(sw, { mastery: 5 }).succ && withM > C.RATE[17] || C.MASTERY_STEP[m] === 0, 'mastery counted in tool-side chance');
}

// H: engine hooks run (init, post), the real rules drive the run, and no game constant is changed by a run
{
  const seen = { init: 0, post: 0, badOutcome: 0 };
  const hooks = {
    init() { seen.init++; },
    post(S, r) { seen.post++; if (!r.outcome) seen.badOutcome++; },
  };
  const res = E.runMany(P.heavy, hooks, 'standard', 3, 1, 1);
  ok(res.length === 3 && seen.init === 3, 'runMany runs every player and calls init once per player');
  ok(seen.post > 0 && seen.badOutcome === 0, `post hook saw ${seen.post} real attempt results`);
  ok(snapshot() === before, 'game constants untouched by a run');
}

console.log(`selfcheck: ${n} checks passed`);
