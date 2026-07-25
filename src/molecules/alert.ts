import type { BaseProps, ComponentVariant, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { Box } from '../atoms/box.js';
import { style } from '../core/colorize.js';

export interface AlertProps extends BaseProps {
  message: string;
  title?: string;
  variant?: Extract<ComponentVariant, 'success' | 'warning' | 'error' | 'info' | 'default'>;
}

const ICONS: Record<string, string> = {
  success: '✓',
  warning: '⚠',
  error: '✗',
  info: 'ℹ',
  default: '•',
};

export function Alert(props: AlertProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    message,
    title,
    variant = 'info',
    width = 48,
    ariaLabel,
  } = props;

  const icon = ICONS[variant] ?? '•';
  const colorMap: Record<string, string> = {
    success: theme.colors.success,
    warning: theme.colors.warning,
    error: theme.colors.error,
    info: theme.colors.info,
    default: theme.colors.text,
  };
  const color = colorMap[variant] ?? theme.colors.text;
  const heading = title ?? variant.charAt(0).toUpperCase() + variant.slice(1);
  const header = style(`${icon} ${heading}`, { color, bold: true });
  const body = `${header}\n${message}`;

  const box = Box({
    children: body,
    border: 'single',
    width,
    theme,
    padding: 1,
    ariaLabel: ariaLabel ?? `${variant}: ${message}`,
  });

  return makeResult(box.output, {
    ariaLabel: ariaLabel ?? `${variant}: ${message}`,
    role: 'alert',
  });
}
