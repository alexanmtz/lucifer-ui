import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';
import { Menu } from './menu.js';
import { truncateVisible } from '../core/ansi.js';

export interface SelectOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends BaseProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  open?: boolean;
  placeholder?: string;
}

export function Select(props: SelectProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    label,
    options,
    value,
    open = false,
    placeholder = 'Select…',
    focused,
    disabled,
    width = 32,
    ariaLabel,
  } = props;

  const selected = options.find((o) => o.id === value);
  const display = selected?.label ?? placeholder;
  const borderColor = focused ? theme.colors.borderFocus : theme.colors.border;
  const arrow = open ? '▲' : '▼';

  const field =
    style('[', { color: borderColor }) +
    style(truncateVisible(` ${display} `, width - 4), {
      color: selected ? theme.colors.text : theme.colors.textMuted,
      dim: disabled,
    }) +
    style(` ${arrow}`, { color: theme.colors.textMuted }) +
    style(']', { color: borderColor });

  const lines: string[] = [];
  if (label) {
    lines.push(style(label, { color: theme.colors.text, bold: true }));
  }
  lines.push(field);

  if (open && !disabled) {
    lines.push(
      Menu({
        items: options.map((o) => ({
          id: o.id,
          label: o.label,
          disabled: o.disabled,
        })),
        selectedId: value,
        theme,
        width,
      }).output,
    );
  }

  return makeResult(lines.join('\n'), {
    ariaLabel: ariaLabel ?? label ?? 'select',
    role: 'menu',
  });
}
