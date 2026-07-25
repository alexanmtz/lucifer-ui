import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export interface RadioProps extends BaseProps {
  label: string;
  selected?: boolean;
}

export function Radio(props: RadioProps): RenderResult {
  const theme = resolveTheme(props);
  const { label, selected = false, focused, disabled, ariaLabel } = props;

  const glyph = selected ? theme.radio.selected : theme.radio.unselected;
  const mark = style(glyph, {
    color: disabled
      ? theme.colors.disabledText
      : selected
        ? theme.colors.primary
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
    ariaLabel: ariaLabel ?? `${label}, ${selected ? 'selected' : 'not selected'}`,
    role: 'radio',
  });
}
