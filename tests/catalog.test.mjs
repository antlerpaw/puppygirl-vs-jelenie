// Puppygirl vs Jelenie mode-catalog quality tests (Antler & Paw Labs).
// Run: npm test   (node --test tests/)
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PVJ_MODES, modeConfig} from '../pvj-modes.js';

const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('modes are unique, English-slugged and explained', () => {
  assert.ok(PVJ_MODES.length >= 58, `expected at least 58 modes, got ${PVJ_MODES.length}`);
  for (const key of ['id', 'name', 'desc']) {
    const values = PVJ_MODES.map((m) => m[key]);
    assert.equal(new Set(values).size, values.length, `duplicate ${key}`);
  }
  for (const m of PVJ_MODES) {
    assert.match(m.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, `bad id ${m.id}`);
    assert.ok(m.desc.trim().length >= 20, `${m.id}: desc too short`);
  }
});

test('mode params stay in playable ranges', () => {
  for (const m of PVJ_MODES) {
    const c = modeConfig(m.id);
    assert.ok(Number.isInteger(c.deer) && c.deer >= 1 && c.deer <= 12, `${m.id}: deer`);
    assert.ok(c.hearts >= 1 && c.hearts <= 12, `${m.id}: hearts`);
    assert.ok(c.boneCount >= 1 && c.boneCount <= 12, `${m.id}: boneCount`);
    assert.ok(c.dashCd >= 0.5 && c.dashCd <= 4, `${m.id}: dashCd`);
    assert.ok(c.playerSpeed >= 0.5 && c.playerSpeed <= 1.6, `${m.id}: playerSpeed`);
    assert.ok(c.deerSpeed >= 0.5 && c.deerSpeed <= 1.6, `${m.id}: deerSpeed`);
    assert.ok(c.chargeEvery >= 0.4 && c.chargeEvery <= 2.5, `${m.id}: chargeEvery`);
    assert.ok(c.goldenChance >= 0 && c.goldenChance <= 1, `${m.id}: goldenChance`);
    if (c.survival) assert.equal(c.bonesToWin, Infinity, `${m.id}: survival is endless`);
    else assert.ok(c.bonesToWin >= 5 && c.bonesToWin <= 30, `${m.id}: bonesToWin`);
  }
});

test('modeConfig falls back to classic defaults for unknown ids', () => {
  const c = modeConfig('no-such-mode');
  assert.equal(c.deer, 5);
  assert.equal(c.hearts, 5);
  assert.equal(c.bonesToWin, 12);
});

test('README catalog is in sync with pvj-modes.js', () => {
  const readme = read('README.md');
  const heading = readme.match(/## 📖 Mode catalog \((\d+) modes/);
  assert.ok(heading, 'README has a mode catalog heading');
  assert.equal(Number(heading[1]), PVJ_MODES.length,
    'catalog count drifted - run: node tools/gen-catalog.mjs');
  const catalog = readme.slice(heading.index, readme.indexOf('\n## News', heading.index));
  const rows = [...catalog.matchAll(/^\| (\d+) \| .*? \| `([^`]+)` \|/gm)];
  assert.equal(rows.length, PVJ_MODES.length, 'catalog row count');
  assert.deepEqual(rows.map((r) => r[2]), PVJ_MODES.map((m) => m.id), 'catalog ids in order');
  rows.forEach((r, i) => assert.equal(Number(r[1]), i + 1, 'catalog numbering'));
  for (const m of PVJ_MODES)
    assert.ok(catalog.includes(`?mode=${m.id})`), `catalog missing play link for ${m.id}`);
});

test('index.html wires the catalog, search and random mode', () => {
  const html = read('index.html');
  assert.ok(html.includes("./pvj-modes.js"), 'imports pvj-modes.js');
  assert.ok(html.includes('id="randombtn"'), 'has a random mode button');
  assert.ok(html.includes('PVJ_MODES.length'), 'mode count is dynamic, not hardcoded');
});
