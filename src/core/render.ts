import type { BaseProps, RenderResult, Theme } from './types.js';
import { getTheme } from './theme-manager.js';
import { joinLines, stripAnsi } from './ansi.js';

export function resolveTheme(props: BaseProps): Theme {
  return getTheme(props.theme);
}

export function makeResult(
  output: string,
  extras: Partial<Pick<RenderResult, 'ariaLabel' | 'role'>> = {},
): RenderResult {
  const plain = stripAnsi(output);
  return {
    output,
    plain,
    lines: plain.length === 0 ? 0 : plain.split(/\r?\n/).length,
    ...extras,
  };
}

export function stack(...results: Array<RenderResult | string>): RenderResult {
  const parts = results.map((r) => (typeof r === 'string' ? r : r.output));
  return makeResult(joinLines(parts));
}

export function sideBySide(
  left: string,
  right: string,
  gap = 2,
  leftWidth?: number,
): string {
  const leftLines = left.split('\n');
  const rightLines = right.split('\n');
  const max = Math.max(leftLines.length, rightLines.length);
  const lw =
    leftWidth ??
    Math.max(...leftLines.map((l) => [...stripAnsi(l)].length), 0);
  const pad = ' '.repeat(gap);
  const out: string[] = [];
  for (let i = 0; i < max; i++) {
    const l = leftLines[i] ?? '';
    const r = rightLines[i] ?? '';
    const lPlainLen = [...stripAnsi(l)].length;
    const padLeft = l + ' '.repeat(Math.max(0, lw - lPlainLen));
    out.push(padLeft + pad + r);
  }
  return out.join('\n');
}

export function withFocusMarker(
  content: string,
  focused: boolean,
  theme: Theme,
): string {
  if (!focused) return content;
  const marker = theme.focusIndicator;
  const lines = content.split('\n');
  return lines.map((line) => `${marker}${line}`).join('\n');
}
