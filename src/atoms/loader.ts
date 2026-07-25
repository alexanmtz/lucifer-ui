import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { Spinner } from './spinner.js';
import { Progress } from './progress.js';
import { Box } from './box.js';
import { style } from '../core/colorize.js';

export interface LoaderProps extends BaseProps {
  label?: string;
  /** Spinner frame index */
  frame?: number;
  /** Optional determinate progress 0–1 or 0–100 */
  value?: number;
  /** Block (boxed) vs inline strip */
  block?: boolean;
}

export function Loader(props: LoaderProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    label = 'Loading…',
    frame = 0,
    value,
    block = true,
    width = 40,
    ariaLabel,
  } = props;

  const spin = Spinner({ frame, theme }).output;
  const title = style(label, { color: theme.colors.textMuted });
  const lines: string[] = [`${spin} ${title}`];

  if (value !== undefined) {
    lines.push(
      Progress({
        value,
        width: Math.max(12, width - 4),
        theme,
        showPercent: true,
      }).output,
    );
  }

  const body = lines.join('\n');

  if (!block) {
    return makeResult(body, {
      ariaLabel: ariaLabel ?? label,
      role: 'progressbar',
    });
  }

  const box = Box({
    children: body,
    width,
    theme,
    border: 'single',
    padding: 1,
    ariaLabel: ariaLabel ?? label,
  });

  return makeResult(box.output, {
    ariaLabel: ariaLabel ?? label,
    role: 'progressbar',
  });
}
