import type { Theme, ThemeChangeListener } from './types.js';
import { luciferTheme } from '../themes/lucifer.js';
import { allThemes, getThemeById } from '../themes/index.js';

/**
 * Singleton theme manager — switch themes globally and subscribe to changes.
 */
class ThemeManager {
  private current: Theme = luciferTheme;
  private listeners = new Set<ThemeChangeListener>();
  private customThemes = new Map<string, Theme>();

  get theme(): Theme {
    return this.current;
  }

  get themeId(): string {
    return this.current.meta.id;
  }

  listThemes(): Theme[] {
    const builtins = allThemes();
    const customs = [...this.customThemes.values()];
    const ids = new Set(customs.map((t) => t.meta.id));
    return [...builtins.filter((t) => !ids.has(t.meta.id)), ...customs];
  }

  setTheme(idOrTheme: string | Theme): Theme {
    let next: Theme | undefined;
    if (typeof idOrTheme === 'string') {
      next = this.customThemes.get(idOrTheme) ?? getThemeById(idOrTheme);
      if (!next) {
        throw new Error(
          `Unknown theme "${idOrTheme}". Available: ${this.listThemes()
            .map((t) => t.meta.id)
            .join(', ')}`,
        );
      }
    } else {
      next = idOrTheme;
    }
    this.current = next;
    for (const listener of this.listeners) {
      listener(next);
    }
    return next;
  }

  registerTheme(theme: Theme, setActive = false): void {
    this.customThemes.set(theme.meta.id, theme);
    if (setActive) {
      this.setTheme(theme);
    }
  }

  unregisterTheme(id: string): boolean {
    return this.customThemes.delete(id);
  }

  cycle(direction: 1 | -1 = 1): Theme {
    const themes = this.listThemes();
    const idx = themes.findIndex((t) => t.meta.id === this.current.meta.id);
    const next = themes[(idx + direction + themes.length) % themes.length]!;
    return this.setTheme(next);
  }

  subscribe(listener: ThemeChangeListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  resolve(override?: Theme): Theme {
    return override ?? this.current;
  }
}

export const themeManager = new ThemeManager();

export function getTheme(override?: Theme): Theme {
  return themeManager.resolve(override);
}

export function setTheme(idOrTheme: string | Theme): Theme {
  return themeManager.setTheme(idOrTheme);
}

export function listThemes(): Theme[] {
  return themeManager.listThemes();
}

export function registerTheme(theme: Theme, setActive = false): void {
  themeManager.registerTheme(theme, setActive);
}

export function onThemeChange(listener: ThemeChangeListener): () => void {
  return themeManager.subscribe(listener);
}

export function cycleTheme(direction: 1 | -1 = 1): Theme {
  return themeManager.cycle(direction);
}
