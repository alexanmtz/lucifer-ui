import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export type StatusDotStatus = 'online' | 'offline' | 'busy' | 'idle' | 'error' | 'success';

export interface StatusDotProps extends BaseProps {
  status?: StatusDotStatus;
  label?: string;
  char?: string;
}

const STATUS_COLOR: Record<StatusDotStatus, keyof import('../core/types.js').ColorTokens | 'primary'> = {
  online: 'success',
  success: 'success',
  offline: 'textMuted',
  idle: 'textMuted',
  busy: 'warning',
  error: 'error',
};

export function StatusDot(props: StatusDotProps): RenderResult {
  const theme = resolveTheme(props);
  const { status = 'online', label, char = '●', ariaLabel } = props;
  const token = STATUS_COLOR[status];
  const color =
    token === 'textMuted'
      ? theme.colors.textMuted
      : token === 'primary'
        ? theme.colors.primary
        : theme.colors[token as 'success' | 'warning' | 'error'];

  const dot = style(char, { color });
  const output = label
    ? `${dot} ${style(label, { color: theme.colors.text })}`
    : dot;

  return makeResult(output, {
    ariaLabel: ariaLabel ?? label ?? status,
    role: 'text',
  });
}
