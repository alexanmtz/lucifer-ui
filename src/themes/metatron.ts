import { createTheme } from './base.js';

/** Metatron — divine scribe: amber gold on deep bronze dark */
export const metatronTheme = createTheme({
  meta: {
    id: 'metatron',
    name: 'Metatron',
    description: 'Divine scribe — amber gold on deep bronze',
    mode: 'dark',
  },
  colors: {
    background: '#100c04',
    surface: '#1a1408',
    surfaceAlt: '#241c0c',
    border: '#5c4a18',
    borderFocus: '#fbbf24',
    text: '#fef3c7',
    textMuted: '#a89050',
    textInverse: '#100c04',
    primary: '#d97706',
    primaryText: '#ffffff',
    secondary: '#b45309',
    secondaryText: '#ffffff',
    accent: '#fcd34d',
    accentText: '#100c04',
    success: '#65a30d',
    warning: '#eab308',
    error: '#dc2626',
    info: '#f59e0b',
    link: '#fcd34d',
    linkHover: '#fde68a',
    highlight: '#2a2008',
    disabled: '#1a1408',
    disabledText: '#6a5830',
  },
});
