import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PVJ_MODES } from '../pvj-modes.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('browse all modes is paginated at 24 per page', () => {
  assert.match(html, /const PAGE_SIZE = 24/);
  for (const id of ['modepager','pageprev','pagenext','pageinfo','pagejump','pagego','dailybtn','randombtn']) {
    assert.ok(html.includes(`id="${id}"`), `missing #${id}`);
  }
  assert.ok(Math.ceil(PVJ_MODES.length / 24) > 1, 'catalog spans multiple pages');
  assert.match(html, /browseList\.slice\(browsePage \* PAGE_SIZE/);
});
