import { createTheme } from './base.js';

/**
 * Lucifer — the default dark theme.
 * Inspired by lucifer-msdos: near-black void, hellish crimson, teal answer box (#00aaab).
 */
export const luciferTheme = createTheme({
  meta: {
    id: 'lucifer',
    name: 'Lucifer',
    description: 'Dark MS-DOS void with crimson accents and teal highlights',
    mode: 'dark',
  },
  colors: {
    background: '#0a0000',
    surface: '#1a0a0a',
    surfaceAlt: '#2a1010',
    border: '#660000',
    borderFocus: '#ff3333',
    text: '#e8d5d5',
    textMuted: '#886666',
    textInverse: '#0a0000',
    primary: '#cc0000',
    primaryText: '#ffffff',
    secondary: '#00aaab',
    secondaryText: '#001111',
    accent: '#00aaab',
    accentText: '#001111',
    success: '#22aa44',
    warning: '#cc8800',
    error: '#ff2222',
    info: '#00aaab',
    link: '#44dddd',
    linkHover: '#88ffff',
    highlight: '#3a1515',
    disabled: '#331111',
    disabledText: '#664444',
  },
});
