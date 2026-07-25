import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';
import { truncateVisible } from '../core/ansi.js';

export interface ListItem {
  id: string;
  label: string;
  selected?: boolean;
  checked?: boolean;
}

export interface ListProps extends BaseProps {
  items: ListItem[];
  ordered?: boolean;
  selectable?: boolean;
  checkable?: boolean;
  selectedId?: string;
  title?: string;
}

export function List(props: ListProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    items,
    ordered = false,
    checkable = false,
    selectedId,
    title,
    width = 40,
    ariaLabel,
  } = props;

  const lines: string[] = [];
  if (title) {
    lines.push(style(title, { color: theme.colors.text, bold: true }));
  }

  items.forEach((item, i) => {
    const isSel = item.id === selectedId || item.selected;
    let prefix: string;
    if (checkable) {
      prefix = item.checked ? theme.checkbox.checked : theme.checkbox.unchecked;
      prefix += ' ';
    } else if (ordered) {
      prefix = `${i + 1}. `;
    } else {
      prefix = `${theme.bullet} `;
    }

    if (isSel) {
      prefix = theme.selectionPrefix;
    }

    const label = truncateVisible(item.label, width - prefix.length);
    lines.push(
      style(prefix + label, {
        color: isSel ? theme.colors.accent : theme.colors.text,
        bold: isSel,
        background: isSel ? theme.colors.highlight : undefined,
      }),
    );
  });

  return makeResult(lines.join('\n'), {
    ariaLabel: ariaLabel ?? title ?? 'list',
    role: 'list',
  });
}
