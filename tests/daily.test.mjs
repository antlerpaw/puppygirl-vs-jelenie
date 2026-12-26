import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PVJ_MODES } from '../pvj-modes.js';
import { modeOfDay, dailyDateLabel, dailyShareText } from '../pvj-daily.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('#6 mode of the day is deterministic and same for everyone that day', () => {
  const a = modeOfDay(new Date(2026, 11, 26), PVJ_MODES);
  const b = modeOfDay(new Date(2026, 11, 26, 23, 59), PVJ_MODES);
  assert.equal(a.id, b.id);
  assert.ok(PVJ_MODES.includes(a));
  assert.equal(dailyDateLabel(new Date(2026, 11, 26)), '2026-12-26');
});

test('#6 crown card is live in the menu with hand-drawn crown, no AI art', () => {
  for (const id of ['dailycard','dailydate','dailyname','dailydesc','dailyplay','dailyshare']) {
    assert.ok(html.includes(`id="${id}"`), `missing #${id}`);
  }
  assert.match(html, /Hand-drawn crown/);
  assert.match(html, /modeOfDay\(new Date\(\), PVJ_MODES\)/);
});

test('#6 share card carries date, mode and deep link', () => {
  const mode = modeOfDay(new Date(2026, 11, 26), PVJ_MODES);
  const text = dailyShareText(new Date(2026, 11, 26), mode, 'https://antlerpaw.github.io/puppygirl-vs-jelenie/?mode=' + mode.id);
  assert.match(text, /2026-12-26/);
  assert.ok(text.includes(mode.name));
  assert.ok(text.includes('?mode=' + mode.id));
});
