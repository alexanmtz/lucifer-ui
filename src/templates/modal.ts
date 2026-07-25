import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { Box } from '../atoms/box.js';
import { style } from '../core/colorize.js';
import { centerVisible } from '../core/ansi.js';

export interface ModalProps extends BaseProps {
  title: string;
  body: string;
  actions?: string;
  dimBackground?: boolean;
}

export function Modal(props: ModalProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    title,
    body,
    actions,
    width = 48,
    dimBackground = true,
    ariaLabel,
  } = props;

  const content = actions ? `${body}\n\n${actions}` : body;
  const box = Box({
    title,
    children: content,
    border: 'double',
    width,
    theme,
    focused: true,
    padding: 1,
    ariaLabel: ariaLabel ?? title,
  });

  const screenW = Math.max(width + 8, 60);
  const boxLines = box.output.split('\n');
  const centered = boxLines
    .map((line) => centerVisible(line, screenW))
    .join('\n');

  let output = centered;
  if (dimBackground) {
    const topPad = style('░'.repeat(screenW), { color: theme.colors.border, dim: true });
    output = topPad + '\n' + centered + '\n' + topPad;
  }

  return makeResult(output, {
    ariaLabel: ariaLabel ?? title,
    role: 'dialog',
  });
}
