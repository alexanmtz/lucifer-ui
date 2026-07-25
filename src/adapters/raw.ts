/**
 * Raw stdout integration — zero framework.
 *
 * @example
 * ```ts
 * import { renderToStdout, Box, setTheme } from 'lucifer-ui';
 * setTheme('sariel');
 * renderToStdout(Box({ title: 'Lucifer', children: 'Hello, servant.' }));
 * ```
 */

import type { RenderResult } from '../core/types.js';

export function renderToStdout(
  result: RenderResult | string,
  out: NodeJS.WritableStream = process.stdout,
): void {
  const text = typeof result === 'string' ? result : result.output;
  out.write(text.endsWith('\n') ? text : text + '\n');
}

export function renderToString(result: RenderResult | string): string {
  return typeof result === 'string' ? result : result.output;
}

export function renderPlain(result: RenderResult | string): string {
  return typeof result === 'string' ? result : result.plain;
}
