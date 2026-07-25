import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';
import { padEndVisible, truncateVisible, visibleWidth } from '../core/ansi.js';

export interface StatusBarProps extends BaseProps {
  left?: string;
  center?: string;
  right?: string;
}

export function StatusBar(props: StatusBarProps): RenderResult {
  const theme = resolveTheme(props);
  const { left = '', center = '', right = '', width = 60, ariaLabel } = props;

  const l = truncateVisible(left, Math.floor(width / 3));
  const r = truncateVisible(right, Math.floor(width / 3));
  const midBudget = Math.max(0, width - visibleWidth(l) - visibleWidth(r));
  const c = truncateVisible(center, midBudget);

  // Build: left | pad | center | pad | right  totaling width
  const used = visibleWidth(l) + visibleWidth(c) + visibleWidth(r);
  const gap = Math.max(0, width - used);
  const leftGap = Math.floor(gap / 2);
  const rightGap = gap - leftGap;

  const line =
    style(l, { color: theme.colors.text }) +
    ' '.repeat(leftGap) +
    style(c, { color: theme.colors.textMuted }) +
    ' '.repeat(rightGap) +
    style(r, { color: theme.colors.textMuted });

  const output = style(padEndVisible(line, width), {
    background: theme.colors.surface,
  });

  return makeResult(output, {
    ariaLabel: ariaLabel ?? 'status bar',
    role: 'contentinfo',
  });
}
