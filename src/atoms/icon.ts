import type { BaseProps, ComponentVariant, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style, variantColors } from '../core/colorize.js';

export type IconName =
  | 'check'
  | 'cross'
  | 'warn'
  | 'info'
  | 'arrow-right'
  | 'arrow-left'
  | 'arrow-up'
  | 'arrow-down'
  | 'star'
  | 'heart'
  | 'fire'
  | 'moon'
  | 'sun'
  | 'bolt'
  | 'dot'
  | 'spinner-0'
  | 'spinner-1'
  | 'spinner-2'
  | 'spinner-3';

const ICONS: Record<IconName, string> = {
  check: '✓',
  cross: '✗',
  warn: '⚠',
  info: 'ℹ',
  'arrow-right': '→',
  'arrow-left': '←',
  'arrow-up': '↑',
  'arrow-down': '↓',
  star: '★',
  heart: '♥',
  fire: '🔥',
  moon: '☾',
  sun: '☀',
  bolt: '⚡',
  dot: '•',
  'spinner-0': '⠋',
  'spinner-1': '⠙',
  'spinner-2': '⠹',
  'spinner-3': '⠸',
};

export interface IconProps extends BaseProps {
  name: IconName;
  variant?: ComponentVariant;
  color?: string;
}

export function Icon(props: IconProps): RenderResult {
  const theme = resolveTheme(props);
  const { name, variant = 'default', color, ariaLabel } = props;
  const glyph = ICONS[name] ?? '•';
  const vc = variantColors(theme, variant);
  const fg = color ?? (variant === 'default' ? theme.colors.text : vc.fg);
  const output = style(glyph, { color: fg });
  return makeResult(output, {
    ariaLabel: ariaLabel ?? name,
    role: 'text',
  });
}

export function getIconGlyph(name: IconName): string {
  return ICONS[name] ?? '•';
}

export { ICONS };
