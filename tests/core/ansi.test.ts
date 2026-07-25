import { describe, it, expect } from 'vitest';
import {
  stripAnsi,
  visibleWidth,
  padEndVisible,
  padStartVisible,
  centerVisible,
  truncateVisible,
  wrapText,
  repeat,
  splitLines,
  joinLines,
} from '../../src/core/ansi.js';

describe('ansi', () => {
  it('strips ansi codes', () => {
    expect(stripAnsi('\u001b[31mred\u001b[0m')).toBe('red');
  });

  it('measures visible width', () => {
    expect(visibleWidth('\u001b[31mhi\u001b[0m')).toBe(2);
    expect(visibleWidth('hello')).toBe(5);
  });

  it('pads end/start/center', () => {
    expect(padEndVisible('a', 3)).toBe('a  ');
    expect(padStartVisible('a', 3)).toBe('  a');
    expect(centerVisible('a', 3)).toBe(' a ');
    expect(padEndVisible('abcd', 2)).toBe('abcd');
  });

  it('truncates with ellipsis', () => {
    expect(truncateVisible('hello world', 8)).toBe('hello w…');
    expect(truncateVisible('hi', 10)).toBe('hi');
    expect(truncateVisible('hello', 1)).toBe('…');
  });

  it('wraps text', () => {
    expect(wrapText('one two three four', 10)).toEqual(['one two', 'three four']);
    expect(wrapText('supercalifragilistic', 5)[0]).toHaveLength(5);
    expect(wrapText('', 10)).toEqual(['']);
  });

  it('repeat split join', () => {
    expect(repeat('-', 3)).toBe('---');
    expect(repeat('-', 0)).toBe('');
    expect(splitLines('a\nb')).toEqual(['a', 'b']);
    expect(joinLines(['a', 'b'])).toBe('a\nb');
  });
});
