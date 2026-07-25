/**
 * Lightweight ANSI helpers — strip codes, measure visible width, pad.
 */

const ANSI_RE =
  // eslint-disable-next-line no-control-regex
  /[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g;

export function stripAnsi(str: string): string {
  return str.replace(ANSI_RE, '');
}

/** Visible column width (approx; treats each code point as 1 col) */
export function visibleWidth(str: string): number {
  return [...stripAnsi(str)].length;
}

export function padEndVisible(str: string, width: number, fill = ' '): string {
  const v = visibleWidth(str);
  if (v >= width) return str;
  return str + fill.repeat(width - v);
}

export function padStartVisible(str: string, width: number, fill = ' '): string {
  const v = visibleWidth(str);
  if (v >= width) return str;
  return fill.repeat(width - v) + str;
}

export function centerVisible(str: string, width: number, fill = ' '): string {
  const v = visibleWidth(str);
  if (v >= width) return str;
  const left = Math.floor((width - v) / 2);
  const right = width - v - left;
  return fill.repeat(left) + str + fill.repeat(right);
}

export function truncateVisible(str: string, width: number, ellipsis = '…'): string {
  const plain = stripAnsi(str);
  if ([...plain].length <= width) return str;
  if (width <= ellipsis.length) return ellipsis.slice(0, width);
  const cut = [...plain].slice(0, width - ellipsis.length).join('') + ellipsis;
  // If original had no ANSI, return cut; otherwise best-effort plain truncate
  if (str === plain) return cut;
  return cut;
}

export function repeat(char: string, n: number): string {
  if (n <= 0) return '';
  return char.repeat(n);
}

export function splitLines(str: string): string[] {
  return str.split(/\r?\n/);
}

export function joinLines(lines: string[]): string {
  return lines.join('\n');
}

/** Wrap plain text to a max width (word-aware) */
export function wrapText(text: string, width: number): string[] {
  if (width <= 0) return [text];
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!word) continue;
    if (!current) {
      if ([...word].length <= width) {
        current = word;
      } else {
        // Hard-break long words
        const chars = [...word];
        while (chars.length > width) {
          lines.push(chars.splice(0, width).join(''));
        }
        current = chars.join('');
      }
      continue;
    }
    if ([...current].length + 1 + [...word].length <= width) {
      current += ' ' + word;
    } else {
      lines.push(current);
      if ([...word].length <= width) {
        current = word;
      } else {
        const chars = [...word];
        while (chars.length > width) {
          lines.push(chars.splice(0, width).join(''));
        }
        current = chars.join('');
      }
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}
