import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export type SpinnerKind = 'dots' | 'line' | 'arc';

const FRAMES: Record<SpinnerKind, readonly string[]> = {
  dots: ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'],
  line: ['-', '\\', '|', '/'],
  arc: ['◜', '◠', '◝', '◞', '◡', '◟'],
};

export interface SpinnerProps extends BaseProps {
  /** Frame index (0-based), cycles via modulo */
  frame?: number;
  label?: string;
  color?: string;
  kind?: SpinnerKind;
}

export function Spinner(props: SpinnerProps): RenderResult {
  const theme = resolveTheme(props);
  const { frame = 0, label, color, kind = 'dots', ariaLabel } = props;
  const frames = FRAMES[kind] ?? FRAMES.dots;
  const glyph = frames[((frame % frames.length) + frames.length) % frames.length]!;
  const spin = style(glyph, { color: color ?? theme.colors.accent });
  const output = label
    ? `${spin} ${style(label, { color: theme.colors.textMuted })}`
    : spin;

  return makeResult(output, {
    ariaLabel: ariaLabel ?? label ?? 'loading',
    role: 'progressbar',
  });
}

export function spinnerFrames(kind: SpinnerKind = 'dots'): readonly string[] {
  return FRAMES[kind] ?? FRAMES.dots;
}
