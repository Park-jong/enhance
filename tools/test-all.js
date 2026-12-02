/* Runs every test suite in order and prints one summary line per suite. Run: node tools/test-all.js
 * Exit code is non-zero when any suite fails. A browser-strip run without Chrome/Edge prints SKIP and counts as a pass. */
'use strict';
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const FAILURE_TAIL_LINES = 40;
const SUITES = [
  { name: 'run-tests', file: 'tests/run-tests.js' },
  { name: 'smoke-dom', file: 'tests/smoke-dom.js' },
  { name: 'run-m1-qa', file: 'tests/run-m1-qa-tests.js' },
  { name: 'run-m1-round2', file: 'tests/run-m1-round2-tests.js' },
  { name: 'run-m1.1-qa', file: 'tests/run-m1.1-qa-tests.js' },
  { name: 'browser-strip', file: 'tests/browser-strip.js' },
  { name: 'sim-late selfcheck', file: 'tools/sim-late/selfcheck.js' },
];
const SKIP_MARK = /^SKIP:/m;
const PASS_COUNT = /(\d+) (?:checks )?passed/;
const MAX_BUFFER = 256 * 1024 * 1024;

function runSuite(suite) {
  const started = Date.now();
  const r = spawnSync(process.execPath, [suite.file], { cwd: ROOT, encoding: 'utf8', maxBuffer: MAX_BUFFER });
  const output = (r.stdout || '') + (r.stderr || '');
  const skipped = r.status === 0 && SKIP_MARK.test(output);
  const count = PASS_COUNT.exec(output);
  return {
    suite, output, skipped,
    ok: r.status === 0,
    passed: count ? Number(count[1]) : null,
    seconds: (Date.now() - started) / 1000,
  };
}

function summaryLine(res) {
  const verdict = res.skipped ? 'SKIP' : res.ok ? 'PASS' : 'FAIL';
  const count = res.passed === null ? '' : `${res.passed} passed`;
  return `${verdict.padEnd(5)}${res.suite.name.padEnd(20)}${count.padEnd(14)}${res.seconds.toFixed(1)}s`;
}

function main() {
  const started = Date.now();
  const failed = [];
  SUITES.forEach(suite => {
    const res = runSuite(suite);
    console.log(summaryLine(res));
    if (res.ok) return;
    failed.push(res);
    console.log(res.output.trimEnd().split('\n').slice(-FAILURE_TAIL_LINES).map(l => '    ' + l).join('\n'));
  });
  const total = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`${failed.length ? 'FAILED: ' + failed.map(f => f.suite.name).join(', ') : 'all suites passed'} (total ${total}s)`);
  process.exitCode = failed.length ? 1 : 0;
}

main();
