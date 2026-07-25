import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export interface ProgressProps extends BaseProps {
  /** 0–1 or 0–100 (auto-detected if > 1) */
  value: number;
  showPercent?: boolean;
  label?: string;
  filledChar?: string;
  emptyChar?: string;
}

export function Progress(props: ProgressProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    value,
    showPercent = true,
    label,
    width = 20,
    filledChar = '█',
    emptyChar = '░',
    ariaLabel,
  } = props;

  let ratio = value;
  if (ratio > 1) ratio = ratio / 100;
  ratio = Math.min(1, Math.max(0, ratio));

  const barW = Math.max(1, showPercent ? width - 5 : width);
  const filled = Math.round(ratio * barW);
  const empty = barW - filled;

  const bar =
    style(filledChar.repeat(filled), { color: theme.colors.primary }) +
    style(emptyChar.repeat(empty), { color: theme.colors.border });

  const pct = showPercent
    ? style(` ${Math.round(ratio * 100).toString().padStart(3)}%`, {
        color: theme.colors.textMuted,
      })
    : '';

  const labelPart = label
    ? style(label + ' ', { color: theme.colors.text }) 
    : '';

  const output = labelPart + bar + pct;

  return makeResult(output, {
    ariaLabel: ariaLabel ?? `progress ${Math.round(ratio * 100)}%`,
    role: 'progressbar',
  });
}
