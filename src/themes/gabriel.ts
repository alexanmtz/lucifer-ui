import { createTheme } from './base.js';

/** Gabriel — messenger: silver moonlight on charcoal */
export const gabrielTheme = createTheme({
  meta: {
    id: 'gabriel',
    name: 'Gabriel',
    description: 'Messenger — silver moonlight on charcoal',
    mode: 'dark',
  },
  colors: {
    background: '#12141a',
    surface: '#1c1f28',
    surfaceAlt: '#262a36',
    border: '#4a5060',
    borderFocus: '#c0c8d8',
    text: '#e8ecf4',
    textMuted: '#8890a0',
    textInverse: '#12141a',
    primary: '#a8b0c0',
    primaryText: '#12141a',
    secondary: '#6b7a99',
    secondaryText: '#e8ecf4',
    accent: '#d0d8e8',
    accentText: '#12141a',
    success: '#86efac',
    warning: '#fcd34d',
    error: '#fca5a5',
    info: '#93c5fd',
    link: '#bfdbfe',
    linkHover: '#e0f2fe',
    highlight: '#2a3040',
    disabled: '#222630',
    disabledText: '#5a6070',
  },
});
