/* Shared game script loader for the test runners: the script order comes from index.html / test.html,
 * so adding a js file to a page never requires editing a runner. Paths are repo-relative ("js/rules.js"). */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const SCRIPT_TAG = /<script src="([^"]+)"><\/script>/g;

/** Ordered <script src> list of a page. opts.dir ('js' | 'assets') keeps one folder; opts.exclude drops listed paths. */
function scripts(page = 'index.html', opts = {}) {
  const exclude = opts.exclude || [];
  const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
  return [...html.matchAll(SCRIPT_TAG)].map(m => m[1])
    .filter(src => !opts.dir || src.startsWith(opts.dir + '/'))
    .filter(src => !exclude.includes(src));
}

/** The rule modules node tests share with the browser: every script before the first assets/ script
 * (pages list rule modules first, then assets, then screen modules). A page's leading test-mode.js is included. */
function ruleScripts(page = 'index.html', opts = {}) {
  const all = scripts(page, { exclude: opts.exclude });
  const firstAsset = all.findIndex(src => src.startsWith('assets/'));
  return firstAsset < 0 ? all : all.slice(0, firstAsset);
}

/** New VM context with the globals the rule modules expect (globalThis points at itself, as in a browser). */
function newContext(extra = {}) {
  const ctx = Object.assign({ console, Math, Date, JSON, Object, Array, Number, String, Set, Map, Error }, extra);
  ctx.globalThis = ctx;
  return vm.createContext(ctx);
}

/** Runs repo-relative scripts in ctx in order. opts.patch = { 'js/constants.js': src => src } rewrites a source first. */
function loadScripts(ctx, list, opts = {}) {
  const patch = opts.patch || {};
  list.forEach(src => {
    const text = fs.readFileSync(path.join(ROOT, src), 'utf8');
    vm.runInContext(patch[src] ? patch[src](text) : text, ctx, { filename: src });
  });
  return ctx;
}

module.exports = { ROOT, scripts, ruleScripts, newContext, loadScripts };
