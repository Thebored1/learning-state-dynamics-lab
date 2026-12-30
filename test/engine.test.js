'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const mod = { exports: {} };
new Function('module', scripts[0])(mod);
const E = mod.exports;
const data = JSON.parse(html.match(/id="dataset-json"[^>]*>([\s\S]*?)<\/script>/)[1]);

test('dataset is valid and labelled synthetic', () => {
  E.validateDataset(data);
  assert.match(data.provenance, /Newly generated demonstration data/);
});
test('interface script parses', () => { new Function(scripts[1]); });
test('identical inputs never change tier', () => {
  const { counts } = E.stability(data.trajectories, E.defaults);
  for (const k of ['h1', 'h2', 'h3']) assert.equal(counts[k].identical, 0);
});
test('H3 withholds a tier below three observations', () => {
  const events = [0, 1].map(day => ({ day, module: 'M', observed: 1, weight: 1 }));
  assert.equal(E.estimate(events).at(-1).h3.tier, 'Low confidence');
});
test('missing results do not change H2 evidence', () => {
  const p = E.estimate([{ day: 0, module: 'M', observed: null, weight: 1 }])[0];
  assert.equal(p.h2.value, E.defaults.prior);
});
test('cohort counts add up', () => {
  const s = E.compare(data.trajectories, E.defaults);
  for (const c of ['short', 'long']) for (const k of ['h1', 'h2', 'h3'])
    assert.equal(s[c][k].detected + s[c][k].notDetected, s[c].total);
});
