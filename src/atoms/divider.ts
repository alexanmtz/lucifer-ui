import type { BaseProps, BorderStyle, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';
import { getBorderChars } from '../core/borders.js';

export interface DividerProps extends BaseProps {
  label?: string;
  border?: Exclude<BorderStyle, 'none'>;
  char?: string;
}

export function Divider(props: DividerProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    label,
    border = 'single',
    char,
    width = 40,
    ariaLabel,
  } = props;

  const chars = getBorderChars(border)!;
  const lineChar = char ?? chars.horizontal;
  const color = theme.colors.border;

  if (!label) {
    return makeResult(style(lineChar.repeat(width), { color }), {
      ariaLabel: ariaLabel ?? 'separator',
      role: 'separator',
    });
  }

  const labelStr = ` ${label} `;
  const labelLen = [...labelStr].length;
  const remaining = Math.max(0, width - labelLen);
  const left = Math.floor(remaining / 2);
  const right = remaining - left;
  const output =
    style(lineChar.repeat(left), { color }) +
    style(labelStr, { color: theme.colors.textMuted }) +
    style(lineChar.repeat(right), { color });

  return makeResult(output, {
    ariaLabel: ariaLabel ?? label,
    role: 'separator',
  });
}
