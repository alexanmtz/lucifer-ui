import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';
import { centerVisible, padEndVisible } from '../core/ansi.js';

export interface HeaderFooterLayoutProps extends BaseProps {
  header?: string;
  footer?: string;
  children: string;
  headerLeft?: string;
  headerRight?: string;
}

export function HeaderFooterLayout(props: HeaderFooterLayoutProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    header,
    footer,
    children,
    headerLeft,
    headerRight,
    width = 80,
    ariaLabel,
  } = props;

  const lines: string[] = [];

  if (headerLeft || headerRight || header) {
    let headerLine: string;
    if (headerLeft || headerRight) {
      const left = headerLeft ?? '';
      const right = headerRight ?? '';
      const mid = header ?? '';
      const leftS = style(left, { color: theme.colors.textMuted });
      const rightS = style(right, { color: theme.colors.textMuted });
      const midS = style(mid, { color: theme.colors.primary, bold: true });
      // approximate layout
      const leftPlain = left;
      const rightPlain = right;
      const midPlain = mid;
      const space = Math.max(1, width - leftPlain.length - rightPlain.length - midPlain.length);
      const lpad = Math.floor(space / 2);
      const rpad = space - lpad;
      headerLine =
        leftS +
        ' '.repeat(lpad) +
        midS +
        ' '.repeat(rpad) +
        rightS;
    } else {
      headerLine = style(centerVisible(header ?? '', width), {
        color: theme.colors.primary,
        bold: true,
      });
    }
    lines.push(headerLine);
    lines.push(style('═'.repeat(width), { color: theme.colors.border }));
  }

  lines.push(children);

  if (footer) {
    lines.push(style('─'.repeat(width), { color: theme.colors.border }));
    lines.push(
      style(padEndVisible(footer, width), {
        color: theme.colors.textMuted,
        dim: true,
      }),
    );
  }

  return makeResult(lines.join('\n'), {
    ariaLabel: ariaLabel ?? 'page layout',
    role: 'main',
  });
}
