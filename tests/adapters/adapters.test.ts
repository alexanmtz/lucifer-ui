import { describe, it, expect } from 'vitest';
import { renderToString, renderPlain, renderToStdout } from '../../src/adapters/raw.js';
import { toInkProps, themeToInkStyles, inkAdapterInfo } from '../../src/adapters/ink.js';
import {
  themeToBlessedStyle,
  themeToBlessedTags,
  blessedAdapterInfo,
} from '../../src/adapters/blessed.js';
import { makeResult } from '../../src/core/render.js';
import { luciferTheme } from '../../src/themes/lucifer.js';
import { Writable } from 'node:stream';

describe('adapters', () => {
  it('raw adapter', () => {
    const r = makeResult('hello');
    expect(renderToString(r)).toBe('hello');
    expect(renderPlain(r)).toBe('hello');
    expect(renderToString('x')).toBe('x');
    expect(renderPlain('y')).toBe('y');

    let data = '';
    const out = new Writable({
      write(chunk, _e, cb) {
        data += chunk.toString();
        cb();
      },
    });
    renderToStdout(r, out);
    expect(data).toBe('hello\n');
  });

  it('ink adapter', () => {
    const r = makeResult('ink');
    expect(toInkProps(r)).toEqual({ children: 'ink' });
    const styles = themeToInkStyles(luciferTheme);
    expect(styles.primary).toBe(luciferTheme.colors.primary);
    expect(inkAdapterInfo.name).toBe('ink');
  });

  it('blessed adapter', () => {
    const s = themeToBlessedStyle(luciferTheme);
    expect(s.style?.fg).toBe(luciferTheme.colors.text);
    expect(s.style?.border?.fg).toBe(luciferTheme.colors.border);
    const tags = themeToBlessedTags(luciferTheme);
    expect(tags.accent).toBe(luciferTheme.colors.accent);
    expect(blessedAdapterInfo.name).toBe('blessed');
  });
});
