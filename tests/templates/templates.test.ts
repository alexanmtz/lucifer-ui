import { describe, it, expect } from 'vitest';
import { SidebarLayout } from '../../src/templates/sidebar-layout.js';
import { HeaderFooterLayout } from '../../src/templates/header-footer.js';
import { Modal } from '../../src/templates/modal.js';
import { TwoColumn } from '../../src/templates/two-column.js';
import { WelcomePage } from '../../src/pages/welcome.js';
import { luciferTheme } from '../../src/themes/lucifer.js';
import { WizardLayout } from '../../src/templates/wizard-layout.js';

const theme = luciferTheme;

describe('templates', () => {
  it('SidebarLayout', () => {
    const r = SidebarLayout({
      sidebar: 'side',
      main: 'main content',
      title: 'App',
      theme,
      width: 60,
    });
    expect(r.plain).toContain('side');
    expect(r.plain).toContain('main content');
  });

  it('HeaderFooterLayout', () => {
    const r = HeaderFooterLayout({
      headerLeft: 'L',
      header: 'Mid',
      headerRight: 'R',
      footer: 'foot',
      children: 'body',
      theme,
      width: 40,
    });
    expect(r.plain).toContain('body');
    expect(r.plain).toContain('foot');
    const simple = HeaderFooterLayout({
      header: 'Only',
      children: 'c',
      theme,
    });
    expect(simple.plain).toContain('Only');
  });

  it('Modal', () => {
    const r = Modal({
      title: 'Confirm',
      body: 'Are you sure?',
      actions: '[Yes] [No]',
      theme,
    });
    expect(r.plain).toContain('Confirm');
    expect(r.plain).toContain('Are you sure?');
    expect(r.role).toBe('dialog');
  });

  it('TwoColumn', () => {
    const r = TwoColumn({
      left: 'LEFT',
      right: 'RIGHT',
      title: 'Compare',
      theme,
    });
    expect(r.plain).toContain('LEFT');
    expect(r.plain).toContain('RIGHT');
    expect(r.plain).toContain('Compare');
  });

  it('WelcomePage', () => {
    const r = WelcomePage({ theme });
    expect(r.plain).toMatch(/LUCIFER/i);
    expect(r.role).toBe('main');
  });
});

describe('WizardLayout', () => {
  it('renders steps and body', () => {
    const r = WizardLayout({
      title: 'Onboard',
      steps: [
        { id: 'a', label: 'A' },
        { id: 'b', label: 'B' },
      ],
      activeId: 'a',
      body: 'Hello',
      isFirst: true,
      theme: luciferTheme,
    });
    expect(r.plain).toContain('Hello');
    expect(r.plain).toContain('Onboard');
  });
});
