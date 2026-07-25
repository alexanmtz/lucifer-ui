import type { BaseProps, ComponentSize, ComponentVariant, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export interface ProgressProps extends BaseProps {
  /** 0–1 or 0–100 (auto-detected if > 1) */
  value?: number;
  showPercent?: boolean;
  label?: string;
  filledChar?: string;
  emptyChar?: string;
  /** Color variant for the filled segment */
  variant?: Extract<ComponentVariant, 'primary' | 'success' | 'warning' | 'error' | 'info' | 'default'>;
  /** Animated indeterminate bar when true */
  indeterminate?: boolean;
  /** Frame for indeterminate animation */
  frame?: number;
  size?: ComponentSize;
}

function variantColor(
  theme: ReturnType<typeof resolveTheme>,
  variant: ProgressProps['variant'],
): string {
  switch (variant) {
    case 'success':
      return theme.colors.success;
    case 'warning':
      return theme.colors.warning;
    case 'error':
      return theme.colors.error;
    case 'info':
      return theme.colors.info;
    case 'default':
      return theme.colors.text;
    case 'primary':
    default:
      return theme.colors.primary;
  }
}

const SIZE_BAR: Record<ComponentSize, number> = {
  sm: 12,
  md: 20,
  lg: 32,
};

export function Progress(props: ProgressProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    value = 0,
    showPercent = true,
    label,
    width,
    filledChar = '█',
    emptyChar = '░',
    variant = 'primary',
    indeterminate = false,
    frame = 0,
    size = 'md',
    ariaLabel,
  } = props;

  const barW = Math.max(1, width ?? SIZE_BAR[size]);
  const fillColor = variantColor(theme, variant);

  let bar: string;
  let ratio = 0;

  if (indeterminate) {
    const window = Math.max(2, Math.floor(barW / 4));
    const pos = ((frame % (barW + window)) + (barW + window)) % (barW + window);
    const chars: string[] = [];
    for (let i = 0; i < barW; i++) {
      const on = i >= pos - window && i < pos;
      chars.push(
        on
          ? style(filledChar, { color: fillColor })
          : style(emptyChar, { color: theme.colors.border }),
      );
    }
    bar = chars.join('');
  } else {
    ratio = value;
    if (ratio > 1) ratio = ratio / 100;
    ratio = Math.min(1, Math.max(0, ratio));
    const filled = Math.round(ratio * barW);
    const empty = barW - filled;
    bar =
      style(filledChar.repeat(filled), { color: fillColor }) +
      style(emptyChar.repeat(empty), { color: theme.colors.border });
  }

  const pct =
    showPercent && !indeterminate
      ? style(` ${Math.round(ratio * 100).toString().padStart(3)}%`, {
          color: theme.colors.textMuted,
        })
      : indeterminate
        ? style(' …', { color: theme.colors.textMuted })
        : '';

  const labelPart = label ? style(label + ' ', { color: theme.colors.text }) : '';
  const output = labelPart + bar + pct;

  return makeResult(output, {
    ariaLabel:
      ariaLabel ??
      (indeterminate
        ? `progress indeterminate${label ? `: ${label}` : ''}`
        : `progress ${Math.round(ratio * 100)}%`),
    role: 'progressbar',
  });
}
