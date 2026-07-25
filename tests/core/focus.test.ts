import { describe, it, expect, vi } from 'vitest';
import {
  FocusManager,
  createFocusable,
  createFocusManager,
  getFocusManager,
} from '../../src/core/focus.js';

describe('FocusManager', () => {
  it('registers and focuses nodes', () => {
    const fm = new FocusManager();
    const a = createFocusable('a', 'button', 'A');
    const b = createFocusable('b', 'link', 'B', { href: 'https://x.com' });
    fm.register(a);
    fm.register(b);
    expect(fm.size).toBe(2);
    expect(fm.current?.id).toBe('a');
    expect(fm.next()).toBe(true);
    expect(fm.currentId).toBe('b');
    expect(fm.prev()).toBe(true);
    expect(fm.currentId).toBe('a');
  });

  it('skips disabled nodes', () => {
    const fm = new FocusManager();
    fm.register(createFocusable('a', 'button', 'A'));
    fm.register(createFocusable('b', 'button', 'B', { disabled: true }));
    fm.register(createFocusable('c', 'button', 'C'));
    fm.focus('a');
    fm.next();
    expect(fm.currentId).toBe('c');
  });

  it('activates current node', () => {
    const fn = vi.fn();
    const fm = new FocusManager();
    fm.register(createFocusable('a', 'button', 'A', { activate: fn }));
    expect(fm.activate()).toBe(true);
    expect(fn).toHaveBeenCalled();
  });

  it('handles keyboard keys', () => {
    const fm = new FocusManager();
    fm.register(createFocusable('a', 'button', 'A'));
    fm.register(createFocusable('b', 'button', 'B'));
    expect(fm.handleKey('\t', { name: 'tab' })).toBe(true);
    expect(fm.currentId).toBe('b');
    expect(fm.handleKey('\t', { name: 'tab', shift: true })).toBe(true);
    expect(fm.currentId).toBe('a');
    expect(fm.handleKey('\r', { name: 'return' })).toBe(true);
    expect(fm.handleKey(' ', { name: 'space' })).toBe(true);
    expect(fm.handleKey('x', { name: 'x' })).toBe(false);
  });

  it('handles arrow navigation and link open', () => {
    const fn = vi.fn();
    const fm = new FocusManager();
    fm.register(createFocusable('a', 'link', 'A', { href: 'https://x', activate: fn }));
    fm.register(createFocusable('b', 'button', 'B'));
    expect(fm.handleKey('', { name: 'down' })).toBe(true);
    expect(fm.currentId).toBe('b');
    expect(fm.handleKey('', { name: 'up' })).toBe(true);
    expect(fm.handleKey('o', { name: 'o' })).toBe(true);
    expect(fn).toHaveBeenCalled();
  });

  it('unregister and clear', () => {
    const fm = new FocusManager();
    fm.register(createFocusable('a', 'button', 'A'));
    fm.register(createFocusable('b', 'button', 'B'));
    fm.unregister('a');
    expect(fm.size).toBe(1);
    fm.clear();
    expect(fm.size).toBe(0);
    expect(fm.current).toBeNull();
  });

  it('focus first/last and isFocused', () => {
    const fm = new FocusManager();
    fm.register(createFocusable('a', 'button', 'A'));
    fm.register(createFocusable('b', 'button', 'B'));
    expect(fm.focusLast()).toBe(true);
    expect(fm.isFocused('b')).toBe(true);
    expect(fm.focusFirst()).toBe(true);
    expect(fm.isFocused('a')).toBe(true);
    expect(fm.focus('missing')).toBe(false);
  });

  it('subscribe emits events', () => {
    const events: string[] = [];
    const fm = new FocusManager();
    const unsub = fm.subscribe((e) => events.push(e.type));
    fm.register(createFocusable('a', 'button', 'A'));
    fm.register(createFocusable('b', 'button', 'B'));
    fm.next();
    unsub();
    expect(events).toContain('focus');
  });

  it('createFocusManager and getFocusManager', () => {
    expect(createFocusManager()).toBeInstanceOf(FocusManager);
    expect(getFocusManager()).toBeInstanceOf(FocusManager);
  });

  it('re-register updates node', () => {
    const fm = new FocusManager();
    fm.register(createFocusable('a', 'button', 'A'));
    fm.register(createFocusable('a', 'button', 'A2'));
    expect(fm.size).toBe(1);
    expect(fm.current?.label).toBe('A2');
  });
});
