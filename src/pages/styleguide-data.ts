import type { Theme } from '../core/types.js';
import { Text } from '../atoms/text.js';
import { Box } from '../atoms/box.js';
import { Button } from '../atoms/button.js';
import { Input } from '../atoms/input.js';
import { Badge } from '../atoms/badge.js';
import { Divider } from '../atoms/divider.js';
import { Link } from '../atoms/link.js';
import { Icon } from '../atoms/icon.js';
import { Spinner } from '../atoms/spinner.js';
import { Progress } from '../atoms/progress.js';
import { Card } from '../molecules/card.js';
import { FormField } from '../molecules/form-field.js';
import { Menu } from '../molecules/menu.js';
import { Alert } from '../molecules/alert.js';
import { Tabs } from '../molecules/tabs.js';
import { List } from '../molecules/list.js';
import { Breadcrumb } from '../molecules/breadcrumb.js';
import { SidebarLayout } from '../templates/sidebar-layout.js';
import { HeaderFooterLayout } from '../templates/header-footer.js';
import { Modal } from '../templates/modal.js';
import { TwoColumn } from '../templates/two-column.js';

export type StoryCategory = 'atoms' | 'molecules' | 'templates' | 'pages' | 'themes';

export interface Story {
  id: string;
  name: string;
  category: StoryCategory;
  description: string;
  render: (theme: Theme) => string;
}

function section(title: string, body: string, theme: Theme): string {
  return (
    Text({ children: title, theme, bold: true, color: theme.colors.primary }).output +
    '\n' +
    Divider({ width: 56, theme }).output +
    '\n' +
    body
  );
}

export function buildStories(): Story[] {
  return [
    // Atoms
    {
      id: 'atom-text',
      name: 'Text',
      category: 'atoms',
      description: 'Typography with variants, weight, and wrapping',
      render: (theme) =>
        section(
          'Text',
          [
            Text({ children: 'Default body text', theme }).output,
            Text({ children: 'Primary', theme, variant: 'primary', bold: true }).output,
            Text({ children: 'Muted secondary', theme, variant: 'muted' }).output,
            Text({ children: 'Success / Warning / Error', theme, variant: 'success' }).output,
            Text({
              children: Text({ children: 'Warning', theme, variant: 'warning' }).output +
                '  ' +
                Text({ children: 'Error', theme, variant: 'error' }).output,
              theme,
            }).plain.includes('Warning')
              ? Text({ children: 'Warning', theme, variant: 'warning' }).output +
                '  ' +
                Text({ children: 'Error', theme, variant: 'error' }).output
              : '',
            Text({
              children: 'Wrapped text that spans multiple lines when constrained by maxWidth.',
              theme,
              wrap: true,
              maxWidth: 40,
            }).output,
          ].join('\n'),
          theme,
        ),
    },
    {
      id: 'atom-box',
      name: 'Box',
      category: 'atoms',
      description: 'Bordered container with optional title',
      render: (theme) =>
        section(
          'Box',
          [
            Box({
              title: 'Single',
              children: 'Hello from a box\nSecond line',
              theme,
              width: 36,
            }).output,
            '',
            Box({
              title: 'Double',
              children: 'Double border style',
              border: 'double',
              theme,
              width: 36,
              focused: true,
            }).output,
          ].join('\n'),
          theme,
        ),
    },
    {
      id: 'atom-button',
      name: 'Button',
      category: 'atoms',
      description: 'Pressable actions with variants and sizes',
      render: (theme) =>
        section(
          'Button',
          [
            [
              Button({ label: 'Primary', theme }).output,
              Button({ label: 'Secondary', variant: 'secondary', theme }).output,
              Button({ label: 'Ghost', variant: 'ghost', theme }).output,
            ].join('  '),
            [
              Button({ label: 'Success', variant: 'success', theme }).output,
              Button({ label: 'Danger', variant: 'error', theme }).output,
              Button({ label: 'Disabled', disabled: true, theme }).output,
            ].join('  '),
            Button({ label: 'Focused', focused: true, theme }).output,
          ].join('\n\n'),
          theme,
        ),
    },
    {
      id: 'atom-input',
      name: 'Input',
      category: 'atoms',
      description: 'Text fields with placeholder and password mode',
      render: (theme) =>
        section(
          'Input',
          [
            Input({ placeholder: 'Enter your name…', theme, width: 32 }).output,
            Input({ value: 'servant', focused: true, cursor: true, theme, width: 32 }).output,
            Input({ value: 'secret', password: true, theme, width: 32 }).output,
          ].join('\n'),
          theme,
        ),
    },
    {
      id: 'atom-badge',
      name: 'Badge',
      category: 'atoms',
      description: 'Compact status labels',
      render: (theme) =>
        section(
          'Badge',
          [
            Badge({ label: 'NEW', theme }).output,
            ' ',
            Badge({ label: 'OK', variant: 'success', theme }).output,
            ' ',
            Badge({ label: 'WARN', variant: 'warning', theme }).output,
            ' ',
            Badge({ label: 'ERR', variant: 'error', theme }).output,
          ].join(''),
          theme,
        ),
    },
    {
      id: 'atom-divider',
      name: 'Divider',
      category: 'atoms',
      description: 'Horizontal rules with optional labels',
      render: (theme) =>
        section(
          'Divider',
          [
            Divider({ width: 40, theme }).output,
            Divider({ label: 'or', width: 40, theme }).output,
            Divider({ border: 'double', width: 40, theme }).output,
          ].join('\n'),
          theme,
        ),
    },
    {
      id: 'atom-link',
      name: 'Link',
      category: 'atoms',
      description: 'Accessible hyperlinks (OSC 8 + keyboard)',
      render: (theme) =>
        section(
          'Link',
          [
            Link({
              label: 'lucifer-msdos',
              href: 'https://github.com/alexanmtz/lucifer-msdos',
              theme,
            }).output,
            Link({
              label: 'Focused link',
              href: 'https://www.lucifer-msdos.com',
              focused: true,
              showHref: true,
              theme,
            }).output,
          ].join('\n'),
          theme,
        ),
    },
    {
      id: 'atom-icon',
      name: 'Icon',
      category: 'atoms',
      description: 'Unicode glyphs for status and navigation',
      render: (theme) =>
        section(
          'Icon',
          [
            Icon({ name: 'check', variant: 'success', theme }).output,
            Icon({ name: 'cross', variant: 'error', theme }).output,
            Icon({ name: 'warn', variant: 'warning', theme }).output,
            Icon({ name: 'info', variant: 'info', theme }).output,
            Icon({ name: 'star', theme }).output,
            Icon({ name: 'fire', theme }).output,
            Icon({ name: 'moon', theme }).output,
            Icon({ name: 'bolt', theme }).output,
          ].join('  '),
          theme,
        ),
    },
    {
      id: 'atom-spinner',
      name: 'Spinner',
      category: 'atoms',
      description: 'Loading indicator frames',
      render: (theme) =>
        section(
          'Spinner',
          [
            Spinner({ frame: 0, label: 'Summoning…', theme }).output,
            Spinner({ frame: 3, label: 'Loading souls', theme }).output,
            Spinner({ frame: 6, theme }).output,
          ].join('\n'),
          theme,
        ),
    },
    {
      id: 'atom-progress',
      name: 'Progress',
      category: 'atoms',
      description: 'Determinate progress bars',
      render: (theme) =>
        section(
          'Progress',
          [
            Progress({ value: 0.25, label: 'HP', theme, width: 28 }).output,
            Progress({ value: 0.7, label: 'MP', theme, width: 28 }).output,
            Progress({ value: 100, showPercent: true, theme, width: 28 }).output,
          ].join('\n'),
          theme,
        ),
    },
    // Molecules
    {
      id: 'mol-card',
      name: 'Card',
      category: 'molecules',
      description: 'Titled content panel with optional badge and footer',
      render: (theme) =>
        section(
          'Card',
          Card({
            title: 'Lucifer',
            body: 'An algorithm from hell.\nAsk wisely, servant.',
            footer: 'v0.1.0',
            badge: 'dark',
            theme,
            width: 40,
          }).output,
          theme,
        ),
    },
    {
      id: 'mol-form-field',
      name: 'FormField',
      category: 'molecules',
      description: 'Labeled input with help and error states',
      render: (theme) =>
        section(
          'FormField',
          [
            FormField({
              label: 'Question',
              value: 'What is my name?',
              helpText: 'Be polite to Lucifer',
              theme,
              width: 36,
            }).output,
            '',
            FormField({
              label: 'Password',
              value: '',
              error: 'Required field',
              required: true,
              focused: true,
              theme,
              width: 36,
              input: { placeholder: '••••••••' },
            }).output,
          ].join('\n'),
          theme,
        ),
    },
    {
      id: 'mol-menu',
      name: 'Menu',
      category: 'molecules',
      description: 'Selectable menu with shortcuts',
      render: (theme) =>
        section(
          'Menu',
          Menu({
            title: 'Styleguide',
            selectedId: 'atoms',
            items: [
              { id: 'atoms', label: 'Atoms', description: 'Primitive building blocks', shortcut: '1' },
              { id: 'molecules', label: 'Molecules', description: 'Composed components', shortcut: '2' },
              { id: 'templates', label: 'Templates', shortcut: '3' },
              { id: 'themes', label: 'Themes', shortcut: 't', disabled: false },
            ],
            theme,
            width: 40,
          }).output,
          theme,
        ),
    },
    {
      id: 'mol-alert',
      name: 'Alert',
      category: 'molecules',
      description: 'Status banners for feedback',
      render: (theme) =>
        section(
          'Alert',
          [
            Alert({ message: 'Answer accepted.', variant: 'success', theme, width: 44 }).output,
            '',
            Alert({ message: 'Lucifer ignores you.', variant: 'error', title: 'Denied', theme, width: 44 }).output,
            '',
            Alert({ message: 'Mask mode active.', variant: 'warning', theme, width: 44 }).output,
          ].join('\n'),
          theme,
        ),
    },
    {
      id: 'mol-tabs',
      name: 'Tabs',
      category: 'molecules',
      description: 'Tab list with active panel',
      render: (theme) =>
        section(
          'Tabs',
          Tabs({
            tabs: [
              { id: 'a', label: 'Overview' },
              { id: 'b', label: 'API' },
              { id: 'c', label: 'Themes' },
            ],
            activeId: 'a',
            panel: 'Welcome to the lucifer-ui styleguide.\nUse arrow keys to explore components.',
            theme,
            width: 48,
          }).output,
          theme,
        ),
    },
    {
      id: 'mol-list',
      name: 'List',
      category: 'molecules',
      description: 'Ordered, bulleted, and checkable lists',
      render: (theme) =>
        section(
          'List',
          [
            List({
              title: 'Servants',
              items: [
                { id: '1', label: 'Alexandre', selected: true },
                { id: '2', label: 'Einstein' },
                { id: '3', label: 'Sued' },
              ],
              theme,
            }).output,
            '',
            List({
              title: 'Tasks',
              checkable: true,
              items: [
                { id: 'a', label: 'Build atoms', checked: true },
                { id: 'b', label: 'Ship styleguide', checked: false },
              ],
              theme,
            }).output,
          ].join('\n'),
          theme,
        ),
    },
    {
      id: 'mol-breadcrumb',
      name: 'Breadcrumb',
      category: 'molecules',
      description: 'Hierarchical navigation trail',
      render: (theme) =>
        section(
          'Breadcrumb',
          Breadcrumb({
            items: [
              { id: 'home', label: 'Home', href: '/' },
              { id: 'atoms', label: 'Atoms', href: '/atoms' },
              { id: 'button', label: 'Button' },
            ],
            theme,
          }).output,
          theme,
        ),
    },
    // Templates
    {
      id: 'tpl-sidebar',
      name: 'SidebarLayout',
      category: 'templates',
      description: 'Sidebar + main content regions',
      render: (theme) =>
        section(
          'SidebarLayout',
          SidebarLayout({
            title: 'LUCIFER UI',
            sidebar: Menu({
              items: [
                { id: '1', label: 'Atoms' },
                { id: '2', label: 'Molecules' },
                { id: '3', label: 'Themes' },
              ],
              selectedId: '1',
              theme,
              width: 22,
            }).plain,
            main: Text({
              children: 'Main content area\nExplore components on the left.',
              theme,
            }).output,
            sidebarWidth: 26,
            width: 64,
            theme,
          }).output,
          theme,
        ),
    },
    {
      id: 'tpl-header-footer',
      name: 'HeaderFooterLayout',
      category: 'templates',
      description: 'Page chrome with header and footer',
      render: (theme) =>
        section(
          'HeaderFooterLayout',
          HeaderFooterLayout({
            headerLeft: 'lucifer-ui',
            header: 'Styleguide',
            headerRight: theme.meta.name,
            footer: 'Tab · navigate  |  t · theme  |  q · quit',
            children: Box({
              children: 'Content goes here.',
              theme,
              width: 48,
            }).output,
            width: 56,
            theme,
          }).output,
          theme,
        ),
    },
    {
      id: 'tpl-modal',
      name: 'Modal',
      category: 'templates',
      description: 'Centered dialog overlay',
      render: (theme) =>
        section(
          'Modal',
          Modal({
            title: 'Confirm',
            body: 'Do you serve Lucifer?',
            actions:
              Button({ label: 'Yes', theme }).output +
              '  ' +
              Button({ label: 'No', variant: 'ghost', theme }).output,
            width: 40,
            theme,
          }).output,
          theme,
        ),
    },
    {
      id: 'tpl-two-column',
      name: 'TwoColumn',
      category: 'templates',
      description: 'Equal or weighted two-column split',
      render: (theme) =>
        section(
          'TwoColumn',
          TwoColumn({
            title: 'Compare',
            left: Box({ title: 'Before', children: 'Plain terminal', theme, width: 28 }).output,
            right: Box({ title: 'After', children: 'lucifer-ui', theme, width: 28 }).output,
            leftWidth: 30,
            width: 64,
            theme,
          }).output,
          theme,
        ),
    },
    // Pages
    {
      id: 'page-welcome',
      name: 'Welcome',
      category: 'pages',
      description: 'Sample welcome page composition',
      render: (theme) => {
        const brand = Text({
          children: 'L U C I F E R',
          theme,
          bold: true,
          color: theme.colors.primary,
        }).output;
        const tagline = Text({
          children: 'Terminal UI design library',
          theme,
          variant: 'muted',
        }).output;
        const card = Card({
          title: 'Get started',
          body: 'npm i lucifer-ui\nnpx lucifer styleguide',
          badge: 'v0.1',
          theme,
          width: 44,
        }).output;
        return HeaderFooterLayout({
          header: 'Welcome',
          headerRight: theme.meta.name,
          footer: 'Inspired by lucifer-msdos',
          children: [brand, tagline, '', card].join('\n'),
          width: 56,
          theme,
        }).output;
      },
    },
    {
      id: 'page-form',
      name: 'Form Page',
      category: 'pages',
      description: 'Sample form page composition',
      render: (theme) =>
        HeaderFooterLayout({
          header: 'Ask Lucifer',
          footer: 'Enter · submit  |  Esc · cancel',
          children: [
            FormField({
              label: 'Your question',
              helpText: 'Start with kind words…',
              theme,
              width: 40,
              input: { placeholder: 'Dear Lucifer…' },
            }).output,
            '',
            FormField({
              label: 'Secret answer',
              theme,
              width: 40,
              input: { password: true, placeholder: 'mask mode' },
            }).output,
            '',
            Button({ label: 'Submit', focused: true, theme }).output +
              '  ' +
              Button({ label: 'Cancel', variant: 'ghost', theme }).output,
          ].join('\n'),
          width: 56,
          theme,
        }).output,
    },
    // Themes showcase
    {
      id: 'theme-swatches',
      name: 'Theme Swatches',
      category: 'themes',
      description: 'Color tokens for the active theme',
      render: (theme) => {
        const c = theme.colors;
        const keys = [
          'primary',
          'secondary',
          'accent',
          'success',
          'warning',
          'error',
          'info',
          'link',
        ] as const;
        const rows = keys.map((k) => {
          const swatch = styleBlock(c[k], '  ');
          return `${swatch} ${k.padEnd(10)} ${c[k]}`;
        });
        return section(
          `${theme.meta.name} (${theme.meta.mode})`,
          [
            Text({ children: theme.meta.description, theme, variant: 'muted' }).output,
            '',
            ...rows,
            '',
            Text({ children: 'Press [t] to cycle themes, [T] for previous', theme, dim: true }).output,
          ].join('\n'),
          theme,
        );
      },
    },
  ];
}

function styleBlock(hex: string, text: string): string {
  // local import-free chalk-like via ANSI truecolor
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `\u001b[48;2;${r};${g};${b}m${text}\u001b[0m`;
}

export const CATEGORY_ORDER: StoryCategory[] = [
  'atoms',
  'molecules',
  'templates',
  'pages',
  'themes',
];

export const CATEGORY_LABELS: Record<StoryCategory, string> = {
  atoms: 'Atoms',
  molecules: 'Molecules',
  templates: 'Templates',
  pages: 'Pages',
  themes: 'Themes',
};
