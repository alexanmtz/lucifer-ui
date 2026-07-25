/**
 * lucifer-ui — Terminal UI design library for Node.js
 *
 * Atomic design: atoms → molecules → templates → pages
 * Themes: lucifer (dark), god (light), and archangel variants
 */

// Core
export * from './core/types.js';
export * from './core/borders.js';
export * from './core/ansi.js';
export * from './core/colorize.js';
export {
  themeManager,
  getTheme,
  setTheme,
  listThemes,
  registerTheme,
  onThemeChange,
  cycleTheme,
} from './core/theme-manager.js';
export {
  FocusManager,
  getFocusManager,
  createFocusManager,
  createFocusable,
} from './core/focus.js';
export type { FocusEvent, FocusListener } from './core/focus.js';
export { makeResult, stack, sideBySide, withFocusMarker, resolveTheme } from './core/render.js';

// Themes
export {
  luciferTheme,
  godTheme,
  michaelTheme,
  gabrielTheme,
  raphaelTheme,
  urielTheme,
  azraelTheme,
  seraphielTheme,
  metatronTheme,
  sarielTheme,
  createTheme,
  defaultSpacing,
  allThemes,
  getThemeById,
  themeIds,
} from './themes/index.js';

// Atoms
export * from './atoms/index.js';

// Molecules
export * from './molecules/index.js';

// Templates
export * from './templates/index.js';

// Pages
export { WelcomePage } from './pages/welcome.js';
export { runStyleguide, buildStories } from './pages/styleguide.js';
export type { StyleguideOptions } from './pages/styleguide.js';
export type { Story, StoryCategory } from './pages/styleguide-data.js';

// Adapters
export { renderToStdout, renderToString, renderPlain } from './adapters/raw.js';
export { toInkProps, themeToInkStyles, inkAdapterInfo } from './adapters/ink.js';
export {
  themeToBlessedStyle,
  themeToBlessedTags,
  blessedAdapterInfo,
} from './adapters/blessed.js';
