import chalk, { Chalk, type ChalkInstance } from 'chalk';
import type { ColorTokens, ComponentVariant, Theme } from './types.js';

/** Always-on chalk so styles work in pipes, CI, and tests */
const paint: ChalkInstance = new Chalk({ level: 3 });

/** Resolve a chalk instance for a hex/named color (fg) */
export function fg(color: string): ChalkInstance {
  if (color.startsWith('#')) {
    return paint.hex(color);
  }
  const named = (paint as unknown as Record<string, ChalkInstance>)[color];
  return named ?? paint.white;
}

export function bg(color: string): ChalkInstance {
  if (color.startsWith('#')) {
    return paint.bgHex(color);
  }
  const key = color.startsWith('bg') ? color : `bg${color[0]?.toUpperCase()}${color.slice(1)}`;
  const named = (paint as unknown as Record<string, ChalkInstance>)[key];
  return named ?? paint.bgBlack;
}

export function style(
  text: string,
  options: {
    color?: string;
    background?: string;
    bold?: boolean;
    dim?: boolean;
    italic?: boolean;
    underline?: boolean;
    inverse?: boolean;
  } = {},
): string {
  let c: ChalkInstance = paint;
  if (options.color) {
    c = options.color.startsWith('#') ? c.hex(options.color) : fg(options.color);
  }
  if (options.background) {
    c = options.background.startsWith('#')
      ? c.bgHex(options.background)
      : bg(options.background);
  }
  if (options.bold) c = c.bold;
  if (options.dim) c = c.dim;
  if (options.italic) c = c.italic;
  if (options.underline) c = c.underline;
  if (options.inverse) c = c.inverse;
  return c(text);
}

export function variantColors(
  theme: Theme,
  variant: ComponentVariant,
): { fg: string; bg: string; border: string } {
  const c = theme.colors;
  switch (variant) {
    case 'primary':
      return { fg: c.primaryText, bg: c.primary, border: c.primary };
    case 'secondary':
      return { fg: c.secondaryText, bg: c.secondary, border: c.secondary };
    case 'success':
      return { fg: c.textInverse, bg: c.success, border: c.success };
    case 'warning':
      return { fg: c.textInverse, bg: c.warning, border: c.warning };
    case 'error':
      return { fg: c.textInverse, bg: c.error, border: c.error };
    case 'info':
      return { fg: c.textInverse, bg: c.info, border: c.info };
    case 'muted':
      return { fg: c.textMuted, bg: c.surface, border: c.border };
    case 'ghost':
      return { fg: c.text, bg: c.background, border: c.border };
    case 'default':
    default:
      return { fg: c.text, bg: c.surface, border: c.border };
  }
}

export function colorToken(theme: Theme, token: keyof ColorTokens): string {
  return theme.colors[token];
}

export { chalk };
