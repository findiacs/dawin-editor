import { test, describe } from 'node:test';
import assert from 'node:assert';
import { formatShortcutKey } from './tiptap-utils.ts';

describe('formatShortcutKey', () => {
  describe('isMac = true', () => {
    test('formats special keys to symbols', () => {
      assert.strictEqual(formatShortcutKey('mod', true), '⌘');
      assert.strictEqual(formatShortcutKey('command', true), '⌘');
      assert.strictEqual(formatShortcutKey('meta', true), '⌘');
      assert.strictEqual(formatShortcutKey('ctrl', true), '⌃');
      assert.strictEqual(formatShortcutKey('alt', true), '⌥');
      assert.strictEqual(formatShortcutKey('shift', true), '⇧');
      assert.strictEqual(formatShortcutKey('backspace', true), 'Del');
      assert.strictEqual(formatShortcutKey('delete', true), '⌦');
      assert.strictEqual(formatShortcutKey('enter', true), '⏎');
      assert.strictEqual(formatShortcutKey('escape', true), '⎋');
      assert.strictEqual(formatShortcutKey('capslock', true), '⇪');
    });

    test('is case-insensitive for special keys', () => {
      assert.strictEqual(formatShortcutKey('MOD', true), '⌘');
      assert.strictEqual(formatShortcutKey('Command', true), '⌘');
      assert.strictEqual(formatShortcutKey('Shift', true), '⇧');
    });

    test('capitalizes regular keys by default', () => {
      assert.strictEqual(formatShortcutKey('k', true), 'K');
      assert.strictEqual(formatShortcutKey('a', true), 'A');
    });

    test('does not capitalize regular keys when capitalize is false', () => {
      assert.strictEqual(formatShortcutKey('k', true, false), 'k');
      assert.strictEqual(formatShortcutKey('a', true, false), 'a');
    });
  });

  describe('isMac = false', () => {
    test('capitalizes first letter of regular keys by default', () => {
      assert.strictEqual(formatShortcutKey('ctrl', false), 'Ctrl');
      assert.strictEqual(formatShortcutKey('shift', false), 'Shift');
      assert.strictEqual(formatShortcutKey('alt', false), 'Alt');
      assert.strictEqual(formatShortcutKey('k', false), 'K');
    });

    test('does not capitalize keys when capitalize is false', () => {
      assert.strictEqual(formatShortcutKey('ctrl', false, false), 'ctrl');
      assert.strictEqual(formatShortcutKey('shift', false, false), 'shift');
      assert.strictEqual(formatShortcutKey('k', false, false), 'k');
    });

    test('does not use Mac symbols', () => {
      assert.notStrictEqual(formatShortcutKey('mod', false), '⌘');
      assert.notStrictEqual(formatShortcutKey('ctrl', false), '⌃');
    });
  });
});
