import { describe, it, expect } from 'vitest';
import { Text } from '../../src/atoms/text.js';
import { Box } from '../../src/atoms/box.js';
import { Button } from '../../src/atoms/button.js';
import { Input } from '../../src/atoms/input.js';
import { Badge } from '../../src/atoms/badge.js';
import { Divider } from '../../src/atoms/divider.js';
import { Link } from '../../src/atoms/link.js';
import { Icon, getIconGlyph, ICONS } from '../../src/atoms/icon.js';
import { Spinner, spinnerFrames } from '../../src/atoms/spinner.js';
import { Progress } from '../../src/atoms/progress.js';
import { Checkbox } from '../../src/atoms/checkbox.js';
import { Radio } from '../../src/atoms/radio.js';
import { Skeleton } from '../../src/atoms/skeleton.js';
import { StatusDot } from '../../src/atoms/status-dot.js';
import { CodeBlock } from '../../src/atoms/code-block.js';
import { Loader } from '../../src/atoms/loader.js';
import { luciferTheme } from '../../src/themes/lucifer.js';
import { stripAnsi } from '../../src/core/ansi.js';

const theme = luciferTheme;

describe('atoms', () => {
  describe('Text', () => {
    it('renders children', () => {
      const r = Text({ children: 'Hello', theme });
      expect(r.plain).toBe('Hello');
      expect(r.role).toBe('text');
    });

    it('wraps and truncates', () => {
      const w = Text({ children: 'one two three four five', wrap: true, maxWidth: 10, theme });
      expect(w.lines).toBeGreaterThan(1);
      const t = Text({ children: 'abcdefghij', truncate: true, maxWidth: 5, theme });
      expect(t.plain.length).toBeLessThanOrEqual(5);
    });

    it('aligns center and right', () => {
      const c = Text({ children: 'x', align: 'center', maxWidth: 5, theme });
      expect(c.plain.trim()).toBe('x');
      const r = Text({ children: 'x', align: 'right', maxWidth: 5, theme });
      expect(r.plain.endsWith('x')).toBe(true);
    });
  });

  describe('Box', () => {
    it('renders bordered box with title', () => {
      const r = Box({ title: 'T', children: 'body', theme, width: 20 });
      expect(r.plain).toContain('T');
      expect(r.plain).toContain('body');
      expect(r.role).toBe('region');
    });

    it('supports none border and height', () => {
      const r = Box({ children: 'x', border: 'none', theme });
      expect(r.plain).toContain('x');
      const h = Box({ children: 'a', height: 5, width: 16, theme });
      expect(h.lines).toBe(5);
    });

    it('focus changes border emphasis', () => {
      const a = Box({ children: 'x', focused: true, theme, width: 16 });
      const b = Box({ children: 'x', focused: false, theme, width: 16 });
      expect(a.output).not.toBe(b.output);
    });
  });

  describe('Button', () => {
    it('renders label', () => {
      const r = Button({ label: 'Go', theme });
      expect(r.plain).toContain('Go');
      expect(r.role).toBe('button');
    });

    it('focused and disabled states', () => {
      expect(Button({ label: 'F', focused: true, theme }).plain).toContain('«');
      expect(Button({ label: 'D', disabled: true, theme }).plain).toContain('D');
      expect(Button({ label: 'S', size: 'sm', theme }).plain).toContain('S');
      expect(Button({ label: 'L', size: 'lg', width: 20, theme }).plain).toContain('L');
    });
  });

  describe('Input', () => {
    it('placeholder and value', () => {
      expect(Input({ placeholder: 'name', theme }).plain).toContain('name');
      expect(Input({ value: 'abc', theme }).plain).toContain('abc');
    });

    it('password masks', () => {
      expect(Input({ value: 'secret', password: true, theme }).plain).toContain('•');
    });

    it('cursor when focused', () => {
      const r = Input({ value: 'a', focused: true, cursor: true, theme, width: 20 });
      expect(r.role).toBe('textbox');
      const empty = Input({ focused: true, cursor: true, placeholder: 'x', theme });
      expect(empty.plain.length).toBeGreaterThan(0);
    });
  });

  describe('Badge Divider Link', () => {
    it('badge', () => {
      expect(Badge({ label: 'NEW', theme }).plain.trim()).toBe('NEW');
    });

    it('divider with and without label', () => {
      expect(Divider({ width: 10, theme }).plain.length).toBe(10);
      expect(Divider({ label: 'or', width: 20, theme }).plain).toContain('or');
    });

    it('link with osc8 and focus', () => {
      const r = Link({ label: 'Home', href: 'https://example.com', theme });
      expect(r.role).toBe('link');
      expect(r.output).toContain('\u001b]8;;');
      const f = Link({ label: 'X', href: 'https://x.com', focused: true, showHref: true, theme });
      expect(f.plain).toContain('https://x.com');
      const d = Link({ label: 'D', href: 'https://x.com', disabled: true, theme });
      expect(d.output).not.toContain('\u001b]8;;https');
    });
  });

  describe('Icon Spinner Progress', () => {
    it('icons', () => {
      expect(Icon({ name: 'check', theme }).plain).toBe('✓');
      expect(getIconGlyph('star')).toBe('★');
      expect(Object.keys(ICONS).length).toBeGreaterThan(10);
    });

    it('spinner cycles frames', () => {
      expect(Spinner({ frame: 0, theme }).plain.length).toBeGreaterThan(0);
      expect(Spinner({ frame: 1, label: 'load', theme }).plain).toContain('load');
      expect(spinnerFrames().length).toBe(10);
    });

    it('progress bar', () => {
      const r = Progress({ value: 0.5, theme, width: 24 });
      expect(r.plain).toContain('50%');
      expect(Progress({ value: 75, label: 'HP', theme }).plain).toContain('HP');
      expect(Progress({ value: 1, showPercent: false, theme }).role).toBe('progressbar');
    });
  });
});

describe('new atoms v0.2', () => {
  it('Checkbox', () => {
    const on = Checkbox({ label: 'Remember', checked: true, theme });
    expect(on.plain).toContain('Remember');
    expect(on.role).toBe('checkbox');
    const off = Checkbox({ label: 'X', checked: false, focused: true, theme });
    expect(off.plain).toContain('X');
    expect(Checkbox({ label: 'D', disabled: true, theme }).plain).toContain('D');
  });

  it('Radio', () => {
    const r = Radio({ label: 'A', selected: true, theme });
    expect(r.plain).toContain('A');
    expect(r.role).toBe('radio');
  });

  it('Skeleton Loader StatusDot CodeBlock', () => {
    expect(Skeleton({ lines: 2, width: 20, theme }).lines).toBe(2);
    expect(Loader({ label: 'Wait', value: 0.5, theme }).plain).toContain('Wait');
    expect(Loader({ label: 'I', block: false, theme }).plain).toContain('I');
    expect(StatusDot({ status: 'online', label: 'Up', theme }).plain).toContain('Up');
    expect(StatusDot({ status: 'error', theme }).plain.length).toBeGreaterThan(0);
    const code = CodeBlock({ code: 'const x = 1;', title: 'ts', lineNumbers: true, theme });
    expect(code.plain).toContain('const');
    expect(CodeBlock({ code: 'a', border: false, theme }).plain).toContain('a');
  });

  it('Progress variants and indeterminate', () => {
    expect(Progress({ value: 50, variant: 'success', theme }).plain).toContain('%');
    expect(Progress({ indeterminate: true, frame: 2, theme }).ariaLabel).toContain('indeterminate');
    expect(Progress({ value: 0.5, size: 'sm', theme }).plain.length).toBeGreaterThan(0);
  });

  it('Spinner kinds', () => {
    expect(Spinner({ kind: 'line', frame: 1, theme }).plain.length).toBeGreaterThan(0);
    expect(Spinner({ kind: 'arc', frame: 0, label: 'x', theme }).plain).toContain('x');
    expect(spinnerFrames('line').length).toBeGreaterThan(1);
  });
});
