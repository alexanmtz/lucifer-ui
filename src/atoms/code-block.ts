import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { Box } from './box.js';
import { style } from '../core/colorize.js';
import { padEndVisible, truncateVisible } from '../core/ansi.js';

export interface CodeBlockProps extends BaseProps {
  code: string;
  title?: string;
  language?: string;
  /** Show line numbers */
  lineNumbers?: boolean;
  border?: boolean;
}

export function CodeBlock(props: CodeBlockProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    code,
    title,
    language,
    lineNumbers = false,
    border = true,
    width = 56,
    ariaLabel,
  } = props;

  const rawLines = code.replace(/\r\n/g, '\n').split('\n');
  const numWidth = String(Math.max(rawLines.length, 1)).length;
  const innerW = border ? Math.max(8, width - 4) : width;

  const bodyLines = rawLines.map((line, i) => {
    if (lineNumbers) {
      const n = style(String(i + 1).padStart(numWidth), {
        color: theme.colors.textMuted,
        dim: true,
      });
      return truncateVisible(
        `${n} ${style(line.length ? line : ' ', { color: theme.colors.text })}`,
        innerW,
      );
    }
    return truncateVisible(style(line.length ? line : ' ', { color: theme.colors.accent }), innerW);
  });

  const boxTitle =
    title ?? (language ? language : undefined) ?? (border ? 'code' : undefined);

  if (!border) {
    const heading = boxTitle
      ? style(boxTitle, { color: theme.colors.textMuted, dim: true })
      : null;
    const lines = heading ? [heading, ...bodyLines] : bodyLines;
    return makeResult(lines.join('\n'), {
      ariaLabel: ariaLabel ?? boxTitle ?? 'code',
      role: 'region',
    });
  }

  const padded =
    bodyLines.length === 0
      ? [padEndVisible('', innerW)]
      : bodyLines.map((l) => padEndVisible(l, innerW));

  const box = Box({
    title: boxTitle,
    children: padded.join('\n'),
    border: 'single',
    width,
    theme,
    padding: 1,
    ariaLabel: ariaLabel ?? boxTitle ?? 'code',
  });

  return makeResult(box.output, {
    ariaLabel: ariaLabel ?? boxTitle ?? 'code',
    role: 'region',
  });
}
