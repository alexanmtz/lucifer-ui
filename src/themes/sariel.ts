import { createTheme } from './base.js';

/** Sariel — moon of God: cyan teal (echoes lucifer-msdos answer box) on night blue */
export const sarielTheme = createTheme({
  meta: {
    id: 'sariel',
    name: 'Sariel',
    description: 'Moon of God — cyan teal on night blue',
    mode: 'dark',
  },
  colors: {
    background: '#040c12',
    surface: '#0a1820',
    surfaceAlt: '#102430',
    border: '#1a4a58',
    borderFocus: '#00aaab',
    text: '#d0f0f4',
    textMuted: '#5a98a0',
    textInverse: '#040c12',
    primary: '#00aaab',
    primaryText: '#001111',
    secondary: '#0891b2',
    secondaryText: '#ffffff',
    accent: '#22d3ee',
    accentText: '#042f2e',
    success: '#2dd4bf',
    warning: '#fbbf24',
    error: '#f43f5e',
    info: '#38bdf8',
    link: '#67e8f9',
    linkHover: '#a5f3fc',
    highlight: '#0c2830',
    disabled: '#0a1820',
    disabledText: '#3a6870',
  },
});
