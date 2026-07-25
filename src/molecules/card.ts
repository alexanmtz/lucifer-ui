import type { BaseProps, BorderStyle, ComponentVariant, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { Box } from '../atoms/box.js';
import { Badge } from '../atoms/badge.js';
import { stripAnsi } from '../core/ansi.js';

export interface CardProps extends BaseProps {
  title: string;
  body: string;
  footer?: string;
  badge?: string;
  badgeVariant?: ComponentVariant;
  border?: BorderStyle;
  variant?: ComponentVariant;
}

export function Card(props: CardProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    title,
    body,
    footer,
    badge,
    badgeVariant = 'info',
    border = 'rounded',
    variant = 'default',
    width = 40,
    focused,
    ariaLabel,
  } = props;

  const titleLine = badge
    ? `${title}  ${stripAnsi(Badge({ label: badge, variant: badgeVariant, theme }).plain)}`
    : title;

  const parts = [body];
  if (footer) {
    parts.push('');
    parts.push(footer);
  }

  const result = Box({
    title: titleLine,
    children: parts.join('\n'),
    border,
    variant,
    width,
    focused,
    theme,
    padding: 1,
    ariaLabel: ariaLabel ?? title,
  });

  return makeResult(result.output, {
    ariaLabel: ariaLabel ?? title,
    role: 'region',
  });
}
