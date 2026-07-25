import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';
import { padEndVisible, truncateVisible } from '../core/ansi.js';

export interface MenuItem {
  id: string;
  label: string;
  description?: string;
  disabled?: boolean;
  shortcut?: string;
}

export interface MenuProps extends BaseProps {
  items: MenuItem[];
  selectedId?: string;
  activeId?: string;
  title?: string;
}

export function Menu(props: MenuProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    items,
    selectedId,
    activeId,
    title,
    width = 36,
    ariaLabel,
  } = props;

  const lines: string[] = [];
  if (title) {
    lines.push(style(title, { color: theme.colors.primary, bold: true }));
    lines.push(style('─'.repeat(Math.min(width, 36)), { color: theme.colors.border }));
  }

  for (const item of items) {
    const isSelected = item.id === selectedId;
    const isActive = item.id === activeId;
    const prefix = isSelected ? theme.selectionPrefix : '  ';
    const shortcut = item.shortcut
      ? style(` [${item.shortcut}]`, { color: theme.colors.textMuted, dim: true })
      : '';
    let label = truncateVisible(item.label, width - prefix.length - 6);
    label = padEndVisible(label, Math.max(0, width - prefix.length - 6));

    const color = item.disabled
      ? theme.colors.disabledText
      : isSelected || isActive
        ? theme.colors.primaryText
        : theme.colors.text;

    const bg =
      isSelected || isActive
        ? theme.colors.primary
        : undefined;

    const line = style(prefix + label, {
      color,
      background: bg,
      bold: isSelected,
      dim: item.disabled,
    }) + (item.disabled ? '' : shortcut);

    lines.push(line);

    if (item.description && (isSelected || isActive)) {
      lines.push(
        style(`    ${truncateVisible(item.description, width - 4)}`, {
          color: theme.colors.textMuted,
          dim: true,
        }),
      );
    }
  }

  return makeResult(lines.join('\n'), {
    ariaLabel: ariaLabel ?? title ?? 'menu',
    role: 'menu',
  });
}
