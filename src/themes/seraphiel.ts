import { createTheme } from './base.js';

/** Seraphiel — seraphim: rose gold and soft pink on warm dark */
export const seraphielTheme = createTheme({
  meta: {
    id: 'seraphiel',
    name: 'Seraphiel',
    description: 'Seraphim — rose gold and soft pink on warm dark',
    mode: 'dark',
  },
  colors: {
    background: '#14080c',
    surface: '#1e1016',
    surfaceAlt: '#2a1820',
    border: '#5c3040',
    borderFocus: '#f472b6',
    text: '#fce7f3',
    textMuted: '#b08090',
    textInverse: '#14080c',
    primary: '#ec4899',
    primaryText: '#ffffff',
    secondary: '#db2777',
    secondaryText: '#ffffff',
    accent: '#f9a8d4',
    accentText: '#14080c',
    success: '#4ade80',
    warning: '#fbbf24',
    error: '#fb7185',
    info: '#e879f9',
    link: '#f9a8d4',
    linkHover: '#fbcfe8',
    highlight: '#2a1420',
    disabled: '#1a0c12',
    disabledText: '#6a4050',
  },
});
