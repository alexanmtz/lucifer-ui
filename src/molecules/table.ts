import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';
import { padEndVisible, truncateVisible, visibleWidth } from '../core/ansi.js';

export interface TableColumn {
  id: string;
  header: string;
  width?: number;
  align?: 'left' | 'right' | 'center';
}

export interface TableProps extends BaseProps {
  columns: TableColumn[];
  rows: Array<Record<string, string | number>>;
  selectedRow?: number;
  showBorder?: boolean;
}

function alignCell(text: string, width: number, align: 'left' | 'right' | 'center'): string {
  const t = truncateVisible(String(text), width);
  const v = visibleWidth(t);
  if (v >= width) return t;
  const pad = width - v;
  if (align === 'right') return ' '.repeat(pad) + t;
  if (align === 'center') {
    const l = Math.floor(pad / 2);
    return ' '.repeat(l) + t + ' '.repeat(pad - l);
  }
  return padEndVisible(t, width);
}

export function Table(props: TableProps): RenderResult {
  const theme = resolveTheme(props);
  const { columns, rows, selectedRow, showBorder = true, width, ariaLabel } = props;

  const cols = columns.map((c) => ({
    ...c,
    width: c.width ?? Math.max(c.header.length, 8),
    align: c.align ?? 'left',
  }));

  const totalW =
    width ??
    cols.reduce((s, c) => s + c.width, 0) + (showBorder ? cols.length + 1 : cols.length - 1);

  const sep = showBorder
    ? style(
        '├' + cols.map((c) => '─'.repeat(c.width)).join('┼') + '┤',
        { color: theme.colors.border },
      )
    : style(cols.map((c) => '─'.repeat(c.width)).join('─┬─'), { color: theme.colors.border });

  const headerCells = cols.map((c) =>
    style(alignCell(c.header, c.width, c.align), {
      color: theme.colors.primary,
      bold: true,
    }),
  );

  const headerLine = showBorder
    ? style('│', { color: theme.colors.border }) +
      headerCells.join(style('│', { color: theme.colors.border })) +
      style('│', { color: theme.colors.border })
    : headerCells.join(' ');

  const top = showBorder
    ? style(
        '┌' + cols.map((c) => '─'.repeat(c.width)).join('┬') + '┐',
        { color: theme.colors.border },
      )
    : null;
  const bottom = showBorder
    ? style(
        '└' + cols.map((c) => '─'.repeat(c.width)).join('┴') + '┘',
        { color: theme.colors.border },
      )
    : null;

  const body = rows.map((row, ri) => {
    const selected = ri === selectedRow;
    const cells = cols.map((c) => {
      const raw = row[c.id] ?? '';
      const cell = alignCell(String(raw), c.width, c.align);
      return style(cell, {
        color: selected ? theme.colors.accent : theme.colors.text,
        background: selected ? theme.colors.highlight : undefined,
        bold: selected,
      });
    });
    if (showBorder) {
      return (
        style('│', { color: theme.colors.border }) +
        cells.join(style('│', { color: theme.colors.border })) +
        style('│', { color: theme.colors.border })
      );
    }
    return cells.join(' ');
  });

  const lines = [
    ...(top ? [top] : []),
    headerLine,
    sep,
    ...body,
    ...(bottom ? [bottom] : []),
  ];

  // silence unused totalW for lint if width not constraining
  void totalW;

  return makeResult(lines.join('\n'), {
    ariaLabel: ariaLabel ?? 'table',
    role: 'region',
  });
}
