import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult, sideBySide } from '../core/render.js';
import { style } from '../core/colorize.js';
import { padEndVisible } from '../core/ansi.js';
import { getBorderChars } from '../core/borders.js';

export interface SidebarLayoutProps extends BaseProps {
  sidebar: string;
  main: string;
  sidebarWidth?: number;
  title?: string;
}

export function SidebarLayout(props: SidebarLayoutProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    sidebar,
    main,
    sidebarWidth = 28,
    width = 80,
    title,
    ariaLabel,
  } = props;

  const chars = getBorderChars('single')!;

  const sideLines = sidebar.split('\n').map((l) =>
    padEndVisible(l, sidebarWidth - 2),
  );
  const mainLines = main.split('\n');

  const sideBordered = sideLines.map((l) => {
    const fill = padEndVisible(l, sidebarWidth - 2);
    return (
      style(chars.vertical, { color: theme.colors.border }) +
      fill +
      style(chars.vertical, { color: theme.colors.border })
    );
  });

  const top =
    style(chars.topLeft + chars.horizontal.repeat(sidebarWidth - 2) + chars.topRight, {
      color: theme.colors.border,
    });
  const bottom =
    style(chars.bottomLeft + chars.horizontal.repeat(sidebarWidth - 2) + chars.bottomRight, {
      color: theme.colors.border,
    });

  const sideBlock = [top, ...sideBordered, bottom].join('\n');
  const mainBlock = mainLines.join('\n');

  let output = sideBySide(sideBlock, mainBlock, 1, sidebarWidth);
  if (title) {
    const header = style(title, { color: theme.colors.primary, bold: true });
    const rule = style(chars.horizontal.repeat(width), { color: theme.colors.border });
    output = header + '\n' + rule + '\n' + output;
  }

  return makeResult(output, {
    ariaLabel: ariaLabel ?? title ?? 'sidebar layout',
    role: 'region',
  });
}
