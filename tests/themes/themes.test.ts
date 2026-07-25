import { describe, it, expect } from 'vitest';
import {
  allThemes,
  getThemeById,
  themeIds,
  luciferTheme,
  godTheme,
  createTheme,
} from '../../src/themes/index.js';

describe('themes', () => {
  it('exports 10 themes', () => {
    expect(allThemes()).toHaveLength(10);
    expect(themeIds()).toHaveLength(10);
  });

  it('lucifer is dark with teal accent from msdos', () => {
    expect(luciferTheme.meta.mode).toBe('dark');
    expect(luciferTheme.colors.accent.toLowerCase()).toBe('#00aaab');
  });

  it('god is light', () => {
    expect(godTheme.meta.mode).toBe('light');
  });

  it('getThemeById works', () => {
    expect(getThemeById('michael')?.meta.name).toBe('Michael');
    expect(getThemeById('nope')).toBeUndefined();
  });

  it('each theme has required color tokens', () => {
    for (const t of allThemes()) {
      expect(t.colors.background).toMatch(/^#/);
      expect(t.colors.primary).toMatch(/^#/);
      expect(t.borders.single.topLeft).toBeTruthy();
      expect(t.checkbox.checked).toBeTruthy();
      expect(t.radio.selected).toBeTruthy();
    }
  });

  it('createTheme fills defaults', () => {
    const t = createTheme({
      meta: { id: 'x', name: 'X', description: 'd', mode: 'dark' },
      colors: luciferTheme.colors,
    });
    expect(t.spacing.md).toBe(4);
    expect(t.focusIndicator).toBeTruthy();
  });
});
