import { describe, it, expect } from 'vitest';
import { getBorderChars, BORDER_STYLES } from '../../src/core/borders.js';

describe('borders', () => {
  it('returns chars for styles', () => {
    expect(getBorderChars('single')?.topLeft).toBe('┌');
    expect(getBorderChars('double')?.topLeft).toBe('╔');
    expect(getBorderChars('rounded')?.topLeft).toBe('╭');
    expect(getBorderChars('heavy')?.topLeft).toBe('┏');
    expect(getBorderChars('none')).toBeNull();
  });

  it('merges custom chars', () => {
    const c = getBorderChars('single', { horizontal: '=' });
    expect(c?.horizontal).toBe('=');
    expect(c?.vertical).toBe('│');
  });

  it('exports all border styles', () => {
    expect(Object.keys(BORDER_STYLES)).toEqual(['single', 'double', 'rounded', 'heavy']);
  });
});
