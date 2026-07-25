import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { Text } from '../atoms/text.js';
import { Input, type InputProps } from '../atoms/input.js';
import { style } from '../core/colorize.js';

export interface FormFieldProps extends BaseProps {
  label: string;
  input?: Omit<InputProps, 'theme' | 'focused' | 'disabled'>;
  value?: string;
  error?: string;
  required?: boolean;
  helpText?: string;
}

export function FormField(props: FormFieldProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    label,
    value,
    error,
    required,
    helpText,
    focused,
    disabled,
    width,
    ariaLabel,
    input = {},
  } = props;

  const req = required ? style(' *', { color: theme.colors.error }) : '';
  const labelLine = Text({
    children: label,
    theme,
    bold: true,
    color: focused ? theme.colors.borderFocus : theme.colors.text,
  }).output + req;

  const inputResult = Input({
    ...input,
    value: value ?? input.value,
    focused,
    disabled,
    width: width ?? input.width ?? 30,
    theme,
    ariaLabel: ariaLabel ?? label,
  });

  const lines = [labelLine, inputResult.output];

  if (error) {
    lines.push(style(`  ⚠ ${error}`, { color: theme.colors.error }));
  } else if (helpText) {
    lines.push(style(`  ${helpText}`, { color: theme.colors.textMuted, dim: true }));
  }

  return makeResult(lines.join('\n'), {
    ariaLabel: ariaLabel ?? label,
    role: 'textbox',
  });
}
