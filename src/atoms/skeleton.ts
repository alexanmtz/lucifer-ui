import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export interface SkeletonProps extends BaseProps {
  /** Number of placeholder lines */
  lines?: number;
  /** Character used for the shimmer bar */
  char?: string;
}

export function Skeleton(props: SkeletonProps): RenderResult {
  const theme = resolveTheme(props);
  const { lines = 3, width = 32, char = '░', ariaLabel } = props;

  const rowWidths = [1, 0.85, 0.65, 0.9, 0.5];
  const out: string[] = [];
  for (let i = 0; i < lines; i++) {
    const ratio = rowWidths[i % rowWidths.length] ?? 1;
    const w = Math.max(4, Math.floor(width * ratio));
    out.push(style(char.repeat(w), { color: theme.colors.border, dim: true }));
  }

  return makeResult(out.join('\n'), {
    ariaLabel: ariaLabel ?? 'loading placeholder',
    role: 'progressbar',
  });
}
