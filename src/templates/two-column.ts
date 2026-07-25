import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult, sideBySide } from '../core/render.js';
import { style } from '../core/colorize.js';

export interface TwoColumnProps extends BaseProps {
  left: string;
  right: string;
  leftWidth?: number;
  gap?: number;
  title?: string;
}

export function TwoColumn(props: TwoColumnProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    left,
    right,
    leftWidth,
    gap = 3,
    title,
    width = 80,
    ariaLabel,
  } = props;

  const lw = leftWidth ?? Math.floor((width - gap) / 2);
  let output = sideBySide(left, right, gap, lw);

  if (title) {
    output =
      style(title, { color: theme.colors.primary, bold: true }) +
      '\n' +
      style('─'.repeat(width), { color: theme.colors.border }) +
      '\n' +
      output;
  }

  return makeResult(output, {
    ariaLabel: ariaLabel ?? title ?? 'two column layout',
    role: 'region',
  });
}
