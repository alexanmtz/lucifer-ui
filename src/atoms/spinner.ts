import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

const FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

export interface SpinnerProps extends BaseProps {
  /** Frame index (0-based), cycles via modulo */
  frame?: number;
  label?: string;
  color?: string;
}

export function Spinner(props: SpinnerProps): RenderResult {
  const theme = resolveTheme(props);
  const { frame = 0, label, color, ariaLabel } = props;
  const glyph = FRAMES[((frame % FRAMES.length) + FRAMES.length) % FRAMES.length]!;
  const spin = style(glyph, { color: color ?? theme.colors.accent });
  const output = label
    ? `${spin} ${style(label, { color: theme.colors.textMuted })}`
    : spin;

  return makeResult(output, {
    ariaLabel: ariaLabel ?? label ?? 'loading',
    role: 'progressbar',
  });
}

export function spinnerFrames(): readonly string[] {
  return FRAMES;
}
