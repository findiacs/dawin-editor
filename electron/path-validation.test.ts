import { test } from 'node:test'
import assert from 'node:assert'
import { isValidPath } from './utils.ts'
import path from 'node:path'

test('isValidPath validates safe and unsafe paths', async (t) => {
  await t.test('allows valid absolute markdown paths', () => {
    const safePath = path.resolve('/user/docs/notes.md');
    assert.strictEqual(isValidPath(safePath), true);
  });

  await t.test('allows valid absolute txt paths', () => {
    const safePath = path.resolve('/user/docs/notes.txt');
    assert.strictEqual(isValidPath(safePath), true);
  });

  await t.test('denies relative paths', () => {
    assert.strictEqual(isValidPath('notes.md'), false);
  });

  await t.test('denies directory traversal', () => {
    const unsafePath = path.join(path.resolve('/user/docs'), '../../etc/passwd');
    // Note: path.join will resolve .. if it can, but if it includes .. it should be caught
    assert.strictEqual(isValidPath('/user/docs/../../etc/passwd'), false);
  });

  await t.test('denies disallowed extensions', () => {
    const unsafePath = path.resolve('/user/docs/config.json');
    assert.strictEqual(isValidPath(unsafePath), false);
  });

  await t.test('denies empty paths', () => {
    assert.strictEqual(isValidPath(''), false);
  });

  await t.test('denies non-string inputs', () => {
    assert.strictEqual(isValidPath(null as any), false);
    assert.strictEqual(isValidPath(undefined as any), false);
  });
});
