import type { BorderChars, BorderStyle } from './types.js';

export const BORDER_STYLES: Record<Exclude<BorderStyle, 'none'>, BorderChars> = {
  single: {
    topLeft: '┌',
    topRight: '┐',
    bottomLeft: '└',
    bottomRight: '┘',
    horizontal: '─',
    vertical: '│',
    cross: '┼',
    tDown: '┬',
    tUp: '┴',
    tRight: '├',
    tLeft: '┤',
  },
  double: {
    topLeft: '╔',
    topRight: '╗',
    bottomLeft: '╚',
    bottomRight: '╝',
    horizontal: '═',
    vertical: '║',
    cross: '╬',
    tDown: '╦',
    tUp: '╩',
    tRight: '╠',
    tLeft: '╣',
  },
  rounded: {
    topLeft: '╭',
    topRight: '╮',
    bottomLeft: '╰',
    bottomRight: '╯',
    horizontal: '─',
    vertical: '│',
    cross: '┼',
    tDown: '┬',
    tUp: '┴',
    tRight: '├',
    tLeft: '┤',
  },
  heavy: {
    topLeft: '┏',
    topRight: '┓',
    bottomLeft: '┗',
    bottomRight: '┛',
    horizontal: '━',
    vertical: '┃',
    cross: '╋',
    tDown: '┳',
    tUp: '┻',
    tRight: '┣',
    tLeft: '┫',
  },
};

export function getBorderChars(
  style: BorderStyle,
  custom?: Partial<BorderChars>,
): BorderChars | null {
  if (style === 'none') return null;
  const base = BORDER_STYLES[style];
  return custom ? { ...base, ...custom } : base;
}
