import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { Spinner } from '../atoms/spinner.js';
import { style } from '../core/colorize.js';

export interface InlineLoaderProps extends BaseProps {
  label?: string;
  frame?: number;
  done?: boolean;
  doneLabel?: string;
}

export function InlineLoader(props: InlineLoaderProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    label = 'Working…',
    frame = 0,
    done = false,
    doneLabel = 'Done',
    ariaLabel,
  } = props;

  if (done) {
    const out =
      style('✓', { color: theme.colors.success, bold: true }) +
      ' ' +
      style(doneLabel, { color: theme.colors.success });
    return makeResult(out, {
      ariaLabel: ariaLabel ?? doneLabel,
      role: 'text',
    });
  }

  const spin = Spinner({ frame, theme }).output;
  const text = style(label, { color: theme.colors.textMuted });
  return makeResult(`${spin} ${text}`, {
    ariaLabel: ariaLabel ?? label,
    role: 'progressbar',
  });
}
