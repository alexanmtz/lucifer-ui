import { describe, it, expect } from 'vitest';
import { makeResult, stack, sideBySide, withFocusMarker, resolveTheme } from '../../src/core/render.js';
import { luciferTheme } from '../../src/themes/lucifer.js';
import { setTheme } from '../../src/core/theme-manager.js';

describe('render', () => {
  it('makeResult computes plain and lines', () => {
    const r = makeResult('a\nb', { role: 'text', ariaLabel: 'x' });
    expect(r.plain).toBe('a\nb');
    expect(r.lines).toBe(2);
    expect(r.role).toBe('text');
  });

  it('stack joins results', () => {
    const r = stack(makeResult('a'), 'b');
    expect(r.plain).toBe('a\nb');
  });

  it('sideBySide places columns', () => {
    const out = sideBySide('L', 'R', 2, 4);
    expect(out).toContain('L');
    expect(out).toContain('R');
  });

  it('withFocusMarker prefixes lines', () => {
    const out = withFocusMarker('hello\nworld', true, luciferTheme);
    expect(out.startsWith(luciferTheme.focusIndicator)).toBe(true);
    expect(withFocusMarker('x', false, luciferTheme)).toBe('x');
  });

  it('resolveTheme uses override or global', () => {
    setTheme('lucifer');
    expect(resolveTheme({}).meta.id).toBe('lucifer');
    expect(resolveTheme({ theme: luciferTheme }).meta.id).toBe('lucifer');
  });
});
