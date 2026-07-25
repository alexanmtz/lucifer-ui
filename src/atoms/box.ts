import type { BaseProps, BorderStyle, ComponentVariant, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { getBorderChars } from '../core/borders.js';
import { style, variantColors } from '../core/colorize.js';
import {
  padEndVisible,
  truncateVisible,
  visibleWidth,
} from '../core/ansi.js';

export interface BoxProps extends BaseProps {
  children?: string;
  title?: string;
  border?: BorderStyle;
  variant?: ComponentVariant;
  padding?: number;
  height?: number;
  fill?: boolean;
}

export function Box(props: BoxProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    children = '',
    title,
    border = 'single',
    variant = 'default',
    padding = 1,
    width,
    height,
    focused,
    ariaLabel,
  } = props;

  const vc = variantColors(theme, variant);
  const borderColor = focused ? theme.colors.borderFocus : vc.border;
  const chars = getBorderChars(border, theme.borders[border === 'none' ? 'single' : border]);

  const childLines = children.split('\n');
  const contentWidth =
    width !== undefined
      ? Math.max(0, width - (chars ? 2 : 0) - padding * 2)
      : Math.max(
          ...childLines.map((l) => visibleWidth(l)),
          title ? [...title].length + 2 : 0,
          1,
        );

  const paddedLines = childLines.map((line) => {
    let inner = truncateVisible(line, contentWidth);
    inner = padEndVisible(inner, contentWidth);
    return ' '.repeat(padding) + inner + ' '.repeat(padding);
  });

  if (height !== undefined && chars) {
    const innerHeight = height - 2;
    while (paddedLines.length < innerHeight) {
      paddedLines.push(' '.repeat(padding + contentWidth + padding));
    }
    if (paddedLines.length > innerHeight) {
      paddedLines.length = Math.max(0, innerHeight);
    }
  }

  if (!chars) {
    const body = paddedLines
      .map((l) => style(l, { color: theme.colors.text, background: vc.bg }))
      .join('\n');
    return makeResult(body, { ariaLabel: ariaLabel ?? title, role: 'region' });
  }

  const innerW = contentWidth + padding * 2;
  let topMid = chars.horizontal.repeat(innerW);
  if (title) {
    const label = ` ${title} `;
    const labelLen = [...label].length;
    if (labelLen < innerW) {
      topMid = label + chars.horizontal.repeat(innerW - labelLen);
    } else {
      topMid = label.slice(0, innerW);
    }
  }

  const top = style(chars.topLeft + topMid + chars.topRight, { color: borderColor });
  const bottom = style(
    chars.bottomLeft + chars.horizontal.repeat(innerW) + chars.bottomRight,
    { color: borderColor },
  );

  const mid = paddedLines.map((line) => {
    const plainLen = visibleWidth(line);
    const filled =
      plainLen < innerW ? line + ' '.repeat(innerW - plainLen) : line;
    return (
      style(chars.vertical, { color: borderColor }) +
      filled +
      style(chars.vertical, { color: borderColor })
    );
  });

  const output = [top, ...mid, bottom].join('\n');
  return makeResult(output, {
    ariaLabel: ariaLabel ?? title ?? 'box',
    role: 'region',
  });
}
