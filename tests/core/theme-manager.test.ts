import { describe, it, expect, beforeEach } from 'vitest';
import {
  themeManager,
  setTheme,
  getTheme,
  listThemes,
  registerTheme,
  cycleTheme,
  onThemeChange,
} from '../../src/core/theme-manager.js';
import { createTheme } from '../../src/themes/base.js';
import { luciferTheme } from '../../src/themes/lucifer.js';

describe('themeManager', () => {
  beforeEach(() => {
    setTheme('lucifer');
  });

  it('defaults to lucifer', () => {
    expect(getTheme().meta.id).toBe('lucifer');
    expect(themeManager.themeId).toBe('lucifer');
  });

  it('lists 10 builtin themes', () => {
    const themes = listThemes();
    expect(themes.length).toBeGreaterThanOrEqual(10);
    const ids = themes.map((t) => t.meta.id);
    expect(ids).toContain('lucifer');
    expect(ids).toContain('god');
    expect(ids).toContain('michael');
    expect(ids).toContain('sariel');
  });

  it('switches theme by id', () => {
    setTheme('god');
    expect(getTheme().meta.mode).toBe('light');
    setTheme('raphael');
    expect(getTheme().meta.name).toBe('Raphael');
  });

  it('throws on unknown theme', () => {
    expect(() => setTheme('beelzebub')).toThrow(/Unknown theme/);
  });

  it('registers custom theme', () => {
    const custom = createTheme({
      meta: { id: 'custom', name: 'Custom', description: 'x', mode: 'dark' },
      colors: { ...luciferTheme.colors, primary: '#123456' },
    });
    registerTheme(custom, true);
    expect(getTheme().meta.id).toBe('custom');
    expect(themeManager.unregisterTheme('custom')).toBe(true);
  });

  it('cycles themes', () => {
    setTheme('lucifer');
    const next = cycleTheme(1);
    expect(next.meta.id).not.toBe('lucifer');
    cycleTheme(-1);
    expect(getTheme().meta.id).toBe('lucifer');
  });

  it('notifies subscribers', () => {
    const seen: string[] = [];
    const unsub = onThemeChange((t) => seen.push(t.meta.id));
    setTheme('gabriel');
    unsub();
    setTheme('uriel');
    expect(seen).toEqual(['gabriel']);
  });

  it('setTheme with Theme object', () => {
    setTheme(luciferTheme);
    expect(getTheme().meta.id).toBe('lucifer');
  });
});
