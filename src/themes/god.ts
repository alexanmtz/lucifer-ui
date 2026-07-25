import { createTheme } from './base.js';

/**
 * God — light celestial theme.
 * Soft parchment background, gold and sky-blue accents.
 */
export const godTheme = createTheme({
  meta: {
    id: 'god',
    name: 'God',
    description: 'Light celestial parchment with gold and sky accents',
    mode: 'light',
  },
  colors: {
    background: '#faf8f0',
    surface: '#ffffff',
    surfaceAlt: '#f0ece0',
    border: '#d4c4a0',
    borderFocus: '#c9a227',
    text: '#1a1a2e',
    textMuted: '#6b6b7b',
    textInverse: '#ffffff',
    primary: '#c9a227',
    primaryText: '#1a1a2e',
    secondary: '#4a7cbb',
    secondaryText: '#ffffff',
    accent: '#e8c547',
    accentText: '#1a1a2e',
    success: '#2d8a4e',
    warning: '#d97706',
    error: '#c0392b',
    info: '#3b82f6',
    link: '#2563eb',
    linkHover: '#1d4ed8',
    highlight: '#fff3c4',
    disabled: '#e5e5e5',
    disabledText: '#9ca3af',
  },
});
