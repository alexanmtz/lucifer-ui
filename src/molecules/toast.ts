import type { BaseProps, ComponentVariant, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';
import { truncateVisible } from '../core/ansi.js';

export interface ToastProps extends BaseProps {
  message: string;
  variant?: Extract<ComponentVariant, 'success' | 'warning' | 'error' | 'info' | 'default'>;
}

const ICONS: Record<string, string> = {
  success: '✓',
  warning: '⚠',
  error: '✗',
  info: 'ℹ',
  default: '•',
};

export function Toast(props: ToastProps): RenderResult {
  const theme = resolveTheme(props);
  const { message, variant = 'info', width = 48, ariaLabel } = props;

  const colorMap: Record<string, string> = {
    success: theme.colors.success,
    warning: theme.colors.warning,
    error: theme.colors.error,
    info: theme.colors.info,
    default: theme.colors.text,
  };
  const color = colorMap[variant] ?? theme.colors.text;
  const icon = ICONS[variant] ?? '•';
  const body = truncateVisible(`${icon} ${message}`, width);
  const output = style(` ${body} `, {
    color: theme.colors.textInverse,
    background: color,
    bold: true,
  });

  return makeResult(output, {
    ariaLabel: ariaLabel ?? message,
    role: 'alert',
  });
}
