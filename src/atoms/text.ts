import type { BaseProps, ComponentVariant, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style, variantColors } from '../core/colorize.js';
import { wrapText, truncateVisible } from '../core/ansi.js';

export interface TextProps extends BaseProps {
  children: string;
  variant?: ComponentVariant;
  bold?: boolean;
  dim?: boolean;
  italic?: boolean;
  underline?: boolean;
  color?: string;
  align?: 'left' | 'center' | 'right';
  wrap?: boolean;
  maxWidth?: number;
  truncate?: boolean;
}

export function Text(props: TextProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    children,
    variant = 'default',
    bold,
    dim,
    italic,
    underline,
    color,
    align = 'left',
    wrap = false,
    maxWidth,
    truncate = false,
    ariaLabel,
  } = props;

  const vc = variantColors(theme, variant);
  const fg = color ?? (variant === 'default' ? theme.colors.text : vc.fg);
  let content = children;

  if (maxWidth !== undefined) {
    if (wrap) {
      content = wrapText(content, maxWidth).join('\n');
    } else if (truncate) {
      content = content
        .split('\n')
        .map((line) => truncateVisible(line, maxWidth))
        .join('\n');
    }
  }

  if (align !== 'left' && maxWidth) {
    content = content
      .split('\n')
      .map((line) => {
        const plain = line;
        const len = [...plain].length;
        const pad = Math.max(0, maxWidth - len);
        if (align === 'center') {
          const l = Math.floor(pad / 2);
          return ' '.repeat(l) + plain + ' '.repeat(pad - l);
        }
        return ' '.repeat(pad) + plain;
      })
      .join('\n');
  }

  const output = content
    .split('\n')
    .map((line) =>
      style(line, {
        color: fg,
        bold,
        dim: dim || props.disabled,
        italic,
        underline,
      }),
    )
    .join('\n');

  return makeResult(output, {
    ariaLabel: ariaLabel ?? children,
    role: 'text',
  });
}
