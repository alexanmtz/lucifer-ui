import type { Theme } from '../core/types.js';
import { luciferTheme } from './lucifer.js';
import { godTheme } from './god.js';
import { michaelTheme } from './michael.js';
import { gabrielTheme } from './gabriel.js';
import { raphaelTheme } from './raphael.js';
import { urielTheme } from './uriel.js';
import { azraelTheme } from './azrael.js';
import { seraphielTheme } from './seraphiel.js';
import { metatronTheme } from './metatron.js';
import { sarielTheme } from './sariel.js';

export { luciferTheme } from './lucifer.js';
export { godTheme } from './god.js';
export { michaelTheme } from './michael.js';
export { gabrielTheme } from './gabriel.js';
export { raphaelTheme } from './raphael.js';
export { urielTheme } from './uriel.js';
export { azraelTheme } from './azrael.js';
export { seraphielTheme } from './seraphiel.js';
export { metatronTheme } from './metatron.js';
export { sarielTheme } from './sariel.js';
export { createTheme, defaultSpacing } from './base.js';

const THEME_MAP: Record<string, Theme> = {
  lucifer: luciferTheme,
  god: godTheme,
  michael: michaelTheme,
  gabriel: gabrielTheme,
  raphael: raphaelTheme,
  uriel: urielTheme,
  azrael: azraelTheme,
  seraphiel: seraphielTheme,
  metatron: metatronTheme,
  sariel: sarielTheme,
};

export function allThemes(): Theme[] {
  return Object.values(THEME_MAP);
}

export function getThemeById(id: string): Theme | undefined {
  return THEME_MAP[id];
}

export function themeIds(): string[] {
  return Object.keys(THEME_MAP);
}
