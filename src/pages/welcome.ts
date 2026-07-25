import type { Theme } from '../core/types.js';
import { getTheme } from '../core/theme-manager.js';
import { HeaderFooterLayout } from '../templates/header-footer.js';
import { Card } from '../molecules/card.js';
import { Text } from '../atoms/text.js';
import { Button } from '../atoms/button.js';
import type { RenderResult } from '../core/types.js';
import { makeResult } from '../core/render.js';

export interface WelcomePageProps {
  theme?: Theme;
  width?: number;
}

export function WelcomePage(props: WelcomePageProps = {}): RenderResult {
  const theme = getTheme(props.theme);
  const width = props.width ?? 56;

  const brand = Text({
    children: 'L U C I F E R   U I',
    theme,
    bold: true,
    color: theme.colors.primary,
  }).output;

  const tagline = Text({
    children: 'Terminal design system — atoms to pages',
    theme,
    variant: 'muted',
  }).output;

  const card = Card({
    title: 'Quick start',
    body: 'npm i lucifer-ui\nnpx lucifer styleguide\n\nimport { Box, Button, setTheme } from "lucifer-ui"',
    badge: 'npm',
    theme,
    width: width - 8,
  }).output;

  const actions =
    Button({ label: 'Styleguide', focused: true, theme }).output +
    '  ' +
    Button({ label: 'Docs', variant: 'ghost', theme }).output;

  const layout = HeaderFooterLayout({
    headerLeft: 'lucifer-ui',
    header: 'Welcome',
    headerRight: theme.meta.name,
    footer: 'Inspired by https://github.com/alexanmtz/lucifer-msdos',
    children: [brand, tagline, '', card, '', actions].join('\n'),
    width,
    theme,
  });

  return makeResult(layout.output, {
    ariaLabel: 'Welcome page',
    role: 'main',
  });
}
