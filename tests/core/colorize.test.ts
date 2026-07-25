import { describe, it, expect } from 'vitest';
import { style, variantColors, colorToken, fg, bg } from '../../src/core/colorize.js';
import { luciferTheme } from '../../src/themes/lucifer.js';
import { stripAnsi } from '../../src/core/ansi.js';

describe('colorize', () => {
  it('styles text with color and modifiers', () => {
    const s = style('hi', { color: '#ff0000', bold: true, underline: true });
    expect(stripAnsi(s)).toBe('hi');
    expect(s).not.toBe('hi');
  });

  it('applies dim italic inverse', () => {
    expect(stripAnsi(style('x', { dim: true, italic: true, inverse: true }))).toBe('x');
  });

  it('variantColors maps variants', () => {
    expect(variantColors(luciferTheme, 'primary').bg).toBe(luciferTheme.colors.primary);
    expect(variantColors(luciferTheme, 'success').bg).toBe(luciferTheme.colors.success);
    expect(variantColors(luciferTheme, 'warning').bg).toBe(luciferTheme.colors.warning);
    expect(variantColors(luciferTheme, 'error').bg).toBe(luciferTheme.colors.error);
    expect(variantColors(luciferTheme, 'info').bg).toBe(luciferTheme.colors.info);
    expect(variantColors(luciferTheme, 'muted').fg).toBe(luciferTheme.colors.textMuted);
    expect(variantColors(luciferTheme, 'ghost').bg).toBe(luciferTheme.colors.background);
    expect(variantColors(luciferTheme, 'secondary').bg).toBe(luciferTheme.colors.secondary);
    expect(variantColors(luciferTheme, 'default').fg).toBe(luciferTheme.colors.text);
  });

  it('colorToken returns theme color', () => {
    expect(colorToken(luciferTheme, 'accent')).toBe(luciferTheme.colors.accent);
  });

  it('fg and bg helpers', () => {
    expect(typeof fg('#00aaab')).toBe('function');
    expect(typeof bg('#00aaab')).toBe('function');
    expect(stripAnsi(fg('red')('x'))).toBe('x');
  });
});
