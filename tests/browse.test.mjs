import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PVJ_MODES, NEW_ERA_IDS, NEW_ERA_LABEL, isNewEraMode } from '../pvj-modes.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('browse all modes is paginated at 24 per page', () => {
  assert.match(html, /const PAGE_SIZE = 24/);
  for (const id of ['modepager','pageprev','pagenext','pageinfo','pagejump','pagego','dailybtn','randombtn']) {
    assert.ok(html.includes(`id="${id}"`), `missing #${id}`);
  }
  assert.ok(Math.ceil(PVJ_MODES.length / 24) > 1, 'catalog spans multiple pages');
  assert.match(html, /browseList\.slice\(browsePage \* PAGE_SIZE/);
});

test('new era handcrafted is a separate category', () => {
  assert.equal(NEW_ERA_LABEL, 'New era handcrafted');
  assert.equal(NEW_ERA_IDS.length, 132);
  assert.ok(NEW_ERA_IDS.every(id => isNewEraMode(id) && PVJ_MODES.some(m => m.id === id)));
  assert.ok(isNewEraMode('classic') && isNewEraMode('tiny-herd') && isNewEraMode('mountain-hut-soup') && !isNewEraMode('fire-station-bell-drill'));
  assert.match(html, /value="new-era"/);
  assert.match(html, /NEW ERA/);
  assert.match(html, /value="all"/);
});
