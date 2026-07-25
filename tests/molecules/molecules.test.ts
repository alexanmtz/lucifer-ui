import { describe, it, expect } from 'vitest';
import { Card } from '../../src/molecules/card.js';
import { FormField } from '../../src/molecules/form-field.js';
import { Menu } from '../../src/molecules/menu.js';
import { Alert } from '../../src/molecules/alert.js';
import { Tabs } from '../../src/molecules/tabs.js';
import { List } from '../../src/molecules/list.js';
import { Breadcrumb } from '../../src/molecules/breadcrumb.js';
import { InlineLoader } from '../../src/molecules/inline-loader.js';
import { Table } from '../../src/molecules/table.js';
import { StatusBar } from '../../src/molecules/status-bar.js';
import { Toast } from '../../src/molecules/toast.js';
import { Select } from '../../src/molecules/select.js';
import { LogView } from '../../src/molecules/log-view.js';
import { Stepper } from '../../src/molecules/stepper.js';
import { luciferTheme } from '../../src/themes/lucifer.js';

const theme = luciferTheme;

describe('molecules', () => {
  it('Card', () => {
    const r = Card({
      title: 'Title',
      body: 'Body text',
      footer: 'Footer',
      badge: 'NEW',
      theme,
      width: 36,
    });
    expect(r.plain).toContain('Title');
    expect(r.plain).toContain('Body text');
    expect(r.plain).toContain('Footer');
    expect(r.role).toBe('region');
  });

  it('FormField with help and error', () => {
    const help = FormField({ label: 'Name', helpText: 'required', theme });
    expect(help.plain).toContain('Name');
    expect(help.plain).toContain('required');
    const err = FormField({ label: 'X', error: 'bad', required: true, focused: true, theme });
    expect(err.plain).toContain('bad');
    expect(err.plain).toContain('*');
  });

  it('Menu selection', () => {
    const r = Menu({
      title: 'Nav',
      selectedId: 'b',
      items: [
        { id: 'a', label: 'A', shortcut: '1' },
        { id: 'b', label: 'B', description: 'desc' },
        { id: 'c', label: 'C', disabled: true },
      ],
      theme,
    });
    expect(r.plain).toContain('Nav');
    expect(r.plain).toContain('B');
    expect(r.role).toBe('menu');
  });

  it('Alert variants', () => {
    for (const variant of ['success', 'warning', 'error', 'info'] as const) {
      const r = Alert({ message: 'msg', variant, theme });
      expect(r.plain).toContain('msg');
      expect(r.role).toBe('alert');
    }
  });

  it('Tabs', () => {
    const r = Tabs({
      tabs: [
        { id: '1', label: 'One' },
        { id: '2', label: 'Two', disabled: true },
      ],
      activeId: '1',
      panel: 'Panel content',
      theme,
    });
    expect(r.plain).toContain('One');
    expect(r.plain).toContain('Panel content');
    expect(r.role).toBe('tablist');
  });

  it('List modes', () => {
    expect(
      List({
        items: [{ id: '1', label: 'Item', selected: true }],
        theme,
      }).plain,
    ).toContain('Item');
    expect(
      List({
        ordered: true,
        items: [{ id: '1', label: 'First' }],
        theme,
      }).plain,
    ).toContain('1.');
    expect(
      List({
        checkable: true,
        title: 'Tasks',
        items: [{ id: '1', label: 'Done', checked: true }],
        theme,
      }).plain,
    ).toContain('Done');
  });

  it('Breadcrumb', () => {
    const r = Breadcrumb({
      items: [
        { id: 'a', label: 'Home', href: '/' },
        { id: 'b', label: 'Page' },
      ],
      theme,
    });
    expect(r.plain).toContain('Home');
    expect(r.plain).toContain('Page');
    expect(r.role).toBe('navigation');
  });
});

describe('new molecules v0.2', () => {
  it('InlineLoader', () => {
    expect(InlineLoader({ label: 'Saving', theme }).plain).toContain('Saving');
    expect(InlineLoader({ done: true, doneLabel: 'OK', theme }).plain).toContain('OK');
  });

  it('Table', () => {
    const r = Table({
      columns: [
        { id: 'a', header: 'A', width: 6 },
        { id: 'b', header: 'B', width: 6, align: 'right' },
      ],
      rows: [{ a: 'x', b: 1 }],
      selectedRow: 0,
      theme,
    });
    expect(r.plain).toContain('A');
    expect(r.plain).toContain('x');
  });

  it('StatusBar Toast Select LogView Stepper', () => {
    expect(StatusBar({ left: 'L', center: 'C', right: 'R', width: 40, theme }).plain).toContain('L');
    expect(Toast({ message: 'Hi', variant: 'success', theme }).plain).toContain('Hi');
    expect(
      Select({
        label: 'T',
        value: 'a',
        open: true,
        options: [
          { id: 'a', label: 'A' },
          { id: 'b', label: 'B' },
        ],
        theme,
      }).plain,
    ).toContain('A');
    expect(
      LogView({
        title: 'Log',
        entries: [{ level: 'error', message: 'boom', time: '1' }],
        theme,
      }).plain,
    ).toContain('boom');
    expect(LogView({ entries: [], theme }).plain).toContain('no entries');
    expect(
      Stepper({
        steps: [
          { id: '1', label: 'One' },
          { id: '2', label: 'Two' },
        ],
        activeId: '2',
        theme,
      }).plain,
    ).toContain('Two');
    expect(
      Stepper({
        steps: [
          { id: '1', label: 'One' },
          { id: '2', label: 'Two' },
        ],
        activeId: '1',
        orientation: 'vertical',
        theme,
      }).plain,
    ).toContain('One');
  });
});
