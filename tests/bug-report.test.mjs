import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const bug = readFileSync(new URL('../bug-report.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('bug report copies go to cwel and pedalator inboxes', () => {
  assert.match(bug, /fd\.append\('_cc', 'cwel67@muse\.ai,pedalator@muse\.ai'\)/);
  assert.match(html, /bug-report\.js\?v=6/);
});
