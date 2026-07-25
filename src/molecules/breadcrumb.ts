import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export interface BreadcrumbItem {
  id: string;
  label: string;
  href?: string;
}

export interface BreadcrumbProps extends BaseProps {
  items: BreadcrumbItem[];
  separator?: string;
}

export function Breadcrumb(props: BreadcrumbProps): RenderResult {
  const theme = resolveTheme(props);
  const { items, separator = ' › ', ariaLabel } = props;

  const parts = items.map((item, i) => {
    const isLast = i === items.length - 1;
    if (isLast) {
      return style(item.label, { color: theme.colors.text, bold: true });
    }
    return style(item.label, {
      color: theme.colors.link,
      underline: Boolean(item.href),
    });
  });

  const sep = style(separator, { color: theme.colors.textMuted });
  const output = parts.join(sep);

  return makeResult(output, {
    ariaLabel: ariaLabel ?? items.map((i) => i.label).join(' / '),
    role: 'navigation',
  });
}
