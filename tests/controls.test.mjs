import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('typing in form fields is not eaten by game keys (bug #402/#357)', () => {
  assert.match(html, /const typingTarget = e => \{ const t = e\.target;/);
  assert.match(html, /t\.tagName === 'INPUT' \|\| t\.tagName === 'TEXTAREA' \|\| t\.tagName === 'SELECT' \|\| t\.isContentEditable/);
  assert.match(html, /addEventListener\('keydown', e => \{\n  if \(typingTarget\(e\)\) return;/);
  // keyup still clears, so a key held before focusing a field cannot stick
  assert.match(html, /addEventListener\('keyup', e => \{ keys\[e\.code\] = false; \}\);/);
});
