import { createTheme } from './base.js';

/** Raphael — healing: forest greens and soft jade */
export const raphaelTheme = createTheme({
  meta: {
    id: 'raphael',
    name: 'Raphael',
    description: 'Healing — forest greens and soft jade',
    mode: 'dark',
  },
  colors: {
    background: '#0a140c',
    surface: '#101c14',
    surfaceAlt: '#182820',
    border: '#2a4a34',
    borderFocus: '#4ade80',
    text: '#d4edda',
    textMuted: '#6a9a78',
    textInverse: '#0a140c',
    primary: '#22c55e',
    primaryText: '#052e16',
    secondary: '#16a34a',
    secondaryText: '#ffffff',
    accent: '#86efac',
    accentText: '#052e16',
    success: '#4ade80',
    warning: '#eab308',
    error: '#ef4444',
    info: '#2dd4bf',
    link: '#6ee7b7',
    linkHover: '#a7f3d0',
    highlight: '#143020',
    disabled: '#152018',
    disabledText: '#4a6a54',
  },
});
