// Runs skill scripts with bad input and expects a clean exit 2, no stack trace.
// Run from the repository root: node --test tools/scripts.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

const run = (script, args, input = '') =>
  spawnSync('node', [script, ...args], { input, encoding: 'utf8' });

const rings = 'skills/aa-hexagonal/scripts/rings.mjs';
for (const flag of ['--key', '--allow', '--deny']) {
  test(`rings.mjs: ${flag} with no value exits 2 with usage`, () => {
    const r = run(rings, [flag], '{}');
    assert.equal(r.status, 2);
    assert.match(r.stderr, /usage|missing/i);
    assert.doesNotMatch(r.stderr, /TypeError|\n\s+at /);
  });
}

for (const flag of ['--allow', '--deny']) {
  test(`rings.mjs: ${flag} without '=' exits 2 and keeps the built-in lists`, () => {
    const r = run(rings, [flag, 'domain'], '{}');
    assert.equal(r.status, 2);
    assert.match(r.stderr, /usage/i);
  });
}

test('adr-budget.mjs: an unreadable file exits 2 with a message', () => {
  const r = run('skills/aa-madr/scripts/adr-budget.mjs', ['no/such/file.md']);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /no\/such\/file\.md/);
  assert.doesNotMatch(r.stderr, /\n\s+at /);
});
