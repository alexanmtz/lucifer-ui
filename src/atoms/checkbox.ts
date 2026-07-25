import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export interface CheckboxProps extends BaseProps {
  label: string;
  checked?: boolean;
}

export function Checkbox(props: CheckboxProps): RenderResult {
  const theme = resolveTheme(props);
  const { label, checked = false, focused, disabled, ariaLabel } = props;

  const box = checked ? theme.checkbox.checked : theme.checkbox.unchecked;
  const mark = style(box, {
    color: disabled
      ? theme.colors.disabledText
      : checked
        ? theme.colors.success
        : theme.colors.textMuted,
    bold: focused,
  });
  const text = style(` ${label}`, {
    color: disabled ? theme.colors.disabledText : theme.colors.text,
    bold: focused,
    dim: disabled,
    underline: focused,
  });
  const focus = focused ? style(theme.focusIndicator, { color: theme.colors.borderFocus }) : '';

  return makeResult(focus + mark + text, {
    ariaLabel: ariaLabel ?? `${label}, ${checked ? 'checked' : 'unchecked'}`,
    role: 'checkbox',
  });
}
