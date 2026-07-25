import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';
import { padEndVisible, truncateVisible, visibleWidth } from '../core/ansi.js';

export interface InputProps extends BaseProps {
  value?: string;
  placeholder?: string;
  password?: boolean;
  cursor?: boolean;
  maxLength?: number;
}

export function Input(props: InputProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    value = '',
    placeholder = '',
    password = false,
    cursor = false,
    focused,
    disabled,
    width = 24,
    ariaLabel,
  } = props;

  const innerW = Math.max(1, width - 2);
  let display: string;
  if (!value && placeholder) {
    display = style(truncateVisible(placeholder, innerW), {
      color: theme.colors.textMuted,
      dim: true,
    });
  } else {
    const raw = password ? '•'.repeat(value.length) : value;
    display = style(truncateVisible(raw, innerW), {
      color: disabled ? theme.colors.disabledText : theme.colors.text,
    });
  }

  if (cursor && focused && value) {
    // show block cursor at end if fits
    const vlen = password ? value.length : visibleWidth(value);
    if (vlen < innerW) {
      display =
        style(password ? '•'.repeat(value.length) : value, {
          color: theme.colors.text,
        }) + style('█', { color: theme.colors.accent });
    }
  } else if (cursor && focused && !value) {
    display = style('█', { color: theme.colors.accent, dim: true }) +
      style(truncateVisible(placeholder.slice(1) || '', Math.max(0, innerW - 1)), {
        color: theme.colors.textMuted,
        dim: true,
      });
  }

  const borderColor = focused ? theme.colors.borderFocus : theme.colors.border;
  const left = style('[', { color: borderColor });
  const right = style(']', { color: borderColor });
  const output = left + padEndVisible(display, innerW) + right;

  return makeResult(output, {
    ariaLabel: ariaLabel ?? (placeholder || 'input'),
    role: 'textbox',
  });
}
