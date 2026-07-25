import { describe, it, expect } from 'vitest';
import { Card } from '../../src/molecules/card.js';
import { FormField } from '../../src/molecules/form-field.js';
import { Menu } from '../../src/molecules/menu.js';
import { Alert } from '../../src/molecules/alert.js';
import { Tabs } from '../../src/molecules/tabs.js';
import { List } from '../../src/molecules/list.js';
import { Breadcrumb } from '../../src/molecules/breadcrumb.js';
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
