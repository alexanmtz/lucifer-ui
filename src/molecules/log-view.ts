import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';
import { truncateVisible } from '../core/ansi.js';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'success' | 'action';

export interface LogEntry {
  id?: string;
  level?: LogLevel;
  message: string;
  time?: string;
}

export interface LogViewProps extends BaseProps {
  entries: LogEntry[];
  title?: string;
  maxEntries?: number;
}

const LEVEL_STYLE: Record<LogLevel, { glyph: string; token: string }> = {
  debug: { glyph: '·', token: 'textMuted' },
  info: { glyph: 'ℹ', token: 'info' },
  warn: { glyph: '⚠', token: 'warning' },
  error: { glyph: '✗', token: 'error' },
  success: { glyph: '✓', token: 'success' },
  action: { glyph: '▸', token: 'accent' },
};

export function LogView(props: LogViewProps): RenderResult {
  const theme = resolveTheme(props);
  const { entries, title, maxEntries = 12, width = 56, ariaLabel } = props;

  const slice = entries.slice(-maxEntries);
  const lines: string[] = [];

  if (title) {
    lines.push(style(title, { color: theme.colors.primary, bold: true }));
  }

  if (slice.length === 0) {
    lines.push(style('(no entries)', { color: theme.colors.textMuted, dim: true }));
  }

  for (const entry of slice) {
    const level = entry.level ?? 'info';
    const meta = LEVEL_STYLE[level];
    const color =
      meta.token === 'textMuted'
        ? theme.colors.textMuted
        : meta.token === 'accent'
          ? theme.colors.accent
          : theme.colors[meta.token as 'info' | 'warning' | 'error' | 'success'];
    const time = entry.time
      ? style(`${entry.time} `, { color: theme.colors.textMuted, dim: true })
      : '';
    const glyph = style(meta.glyph, { color });
    const msg = style(truncateVisible(entry.message, width - 8), {
      color: theme.colors.text,
    });
    lines.push(`${time}${glyph} ${msg}`);
  }

  return makeResult(lines.join('\n'), {
    ariaLabel: ariaLabel ?? title ?? 'log',
    role: 'list',
  });
}
