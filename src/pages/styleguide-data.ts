import type { Theme } from '../core/types.js';
import type { Story, StoryCategory, StoryKey } from './styleguide-types.js';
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
import { Checkbox } from '../atoms/checkbox.js';
import { Radio } from '../atoms/radio.js';
import { Skeleton } from '../atoms/skeleton.js';
import { StatusDot } from '../atoms/status-dot.js';
import { CodeBlock } from '../atoms/code-block.js';
import { Loader } from '../atoms/loader.js';
import { Card } from '../molecules/card.js';
import { FormField } from '../molecules/form-field.js';
import { Menu } from '../molecules/menu.js';
import { Alert } from '../molecules/alert.js';
import { Tabs } from '../molecules/tabs.js';
import { List } from '../molecules/list.js';
import { Breadcrumb } from '../molecules/breadcrumb.js';
import { InlineLoader } from '../molecules/inline-loader.js';
import { Table } from '../molecules/table.js';
import { StatusBar } from '../molecules/status-bar.js';
import { Toast } from '../molecules/toast.js';
import { Select } from '../molecules/select.js';
import { LogView } from '../molecules/log-view.js';
import { Stepper } from '../molecules/stepper.js';
import { SidebarLayout } from '../templates/sidebar-layout.js';
import { HeaderFooterLayout } from '../templates/header-footer.js';
import { Modal } from '../templates/modal.js';
import { TwoColumn } from '../templates/two-column.js';
import { WizardLayout } from '../templates/wizard-layout.js';

export type { Story, StoryCategory, StoryContext, StoryKey, StoryAction } from './styleguide-types.js';

function section(title: string, body: string, theme: Theme): string {
  return (
    Text({ children: title, theme, bold: true, color: theme.colors.primary }).output +
    '\n' +
    Divider({ width: 56, theme }).output +
    '\n' +
    body
  );
}

function printable(key: StoryKey): string | null {
  if (key.name === 'space') return ' ';
  if (key.name === 'backspace') return null;
  if (key.sequence && key.sequence.length === 1 && !key.ctrl) {
    const ch = key.sequence;
    if (ch >= ' ' && ch !== '\x7f') return ch;
  }
  return null;
}

export function buildStories(): Story[] {
  return [
    {
      id: 'atom-text',
      name: 'Text',
      category: 'atoms',
      description: 'Typography with variants, weight, and wrapping',
      code: `Text({ children: 'Hello', variant: 'primary', bold: true })`,
      render: (ctx) =>
        section(
          'Text',
          [
            Text({ children: 'Default body text', theme: ctx.theme }).output,
            Text({ children: 'Primary', theme: ctx.theme, variant: 'primary', bold: true }).output,
            Text({ children: 'Muted secondary', theme: ctx.theme, variant: 'muted' }).output,
            Text({ children: 'Success', theme: ctx.theme, variant: 'success' }).output,
            Text({ children: 'Warning', theme: ctx.theme, variant: 'warning' }).output +
              '  ' +
              Text({ children: 'Error', theme: ctx.theme, variant: 'error' }).output,
            Text({
              children: 'Wrapped text that spans multiple lines when constrained by maxWidth.',
              theme: ctx.theme,
              wrap: true,
              maxWidth: 40,
            }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'atom-box',
      name: 'Box',
      category: 'atoms',
      description: 'Bordered container with optional title',
      code: `Box({ title: 'Single', children: 'Hello', width: 36 })`,
      render: (ctx) =>
        section(
          'Box',
          [
            Box({
              title: 'Single',
              children: 'Hello from a box\nSecond line',
              theme: ctx.theme,
              width: 36,
            }).output,
            '',
            Box({
              title: 'Double',
              children: 'Double border style',
              border: 'double',
              theme: ctx.theme,
              width: 36,
              focused: true,
            }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'atom-button',
      name: 'Button',
      category: 'atoms',
      description: 'Pressable actions — interact to open a confirm dialog',
      code: `Button({ label: 'Primary', focused: true })\n// Enter in interact mode opens Modal`,
      interactive: true,
      initialState: { modalOpen: false, last: '' },
      render: (ctx) => {
        const modalOpen = Boolean(ctx.state.modalOpen);
        const last = String(ctx.state.last ?? '');
        const buttons = [
          [
            Button({ label: 'Primary', theme: ctx.theme, focused: !modalOpen }).output,
            Button({ label: 'Secondary', variant: 'secondary', theme: ctx.theme }).output,
            Button({ label: 'Ghost', variant: 'ghost', theme: ctx.theme }).output,
          ].join('  '),
          [
            Button({ label: 'Success', variant: 'success', theme: ctx.theme }).output,
            Button({ label: 'Danger', variant: 'error', theme: ctx.theme }).output,
          ].join('  '),
          Text({
            children: last ? `Last action: ${last}` : 'Press Enter to activate Primary → Modal',
            theme: ctx.theme,
            variant: 'muted',
          }).output,
        ].join('\n\n');

        if (modalOpen) {
          return section(
            'Button',
            Modal({
              title: 'Confirm',
              body: 'Do you serve Lucifer?',
              actions:
                Button({ label: 'Yes', theme: ctx.theme, focused: true }).output +
                '  ' +
                Button({ label: 'No', variant: 'ghost', theme: ctx.theme }).output,
              width: 40,
              theme: ctx.theme,
            }).output,
            ctx.theme,
          );
        }
        return section('Button', buttons, ctx.theme);
      },
      onKey: (key, ctx) => {
        const modalOpen = Boolean(ctx.state.modalOpen);
        if (modalOpen) {
          if (key.name === 'return' || key.sequence === 'y' || key.name === 'y') {
            ctx.action('confirm', { choice: 'yes' });
            ctx.setState({ modalOpen: false, last: 'yes' });
            return;
          }
          if (key.sequence === 'n' || key.name === 'n' || key.name === 'escape') {
            ctx.action('confirm', { choice: 'no' });
            ctx.setState({ modalOpen: false, last: 'no' });
            return;
          }
          return;
        }
        if (key.name === 'return' || key.name === 'space') {
          ctx.action('click', { label: 'Primary' });
          ctx.setState({ modalOpen: true });
        }
      },
    },
    {
      id: 'atom-input',
      name: 'Input',
      category: 'atoms',
      description: 'Type into the field in interact mode (Backspace deletes)',
      code: `Input({ value: 'servant', focused: true, cursor: true, width: 32 })`,
      interactive: true,
      initialState: { value: '' },
      render: (ctx) => {
        const value = String(ctx.state.value ?? '');
        return section(
          'Input',
          [
            Input({
              value,
              placeholder: 'Type here…',
              focused: true,
              cursor: true,
              theme: ctx.theme,
              width: 32,
            }).output,
            '',
            Input({ value: 'secret', password: true, theme: ctx.theme, width: 32 }).output,
            '',
            Text({
              children: `value: ${JSON.stringify(value)}`,
              theme: ctx.theme,
              variant: 'muted',
            }).output,
          ].join('\n'),
          ctx.theme,
        );
      },
      onKey: (key, ctx) => {
        let value = String(ctx.state.value ?? '');
        if (key.name === 'backspace') {
          value = value.slice(0, -1);
          ctx.setState({ value });
          ctx.action('change', { value });
          return;
        }
        const ch = printable(key);
        if (ch !== null) {
          value += ch;
          ctx.setState({ value });
          ctx.action('change', { value });
        }
      },
    },
    {
      id: 'atom-badge',
      name: 'Badge',
      category: 'atoms',
      description: 'Compact status labels',
      code: `Badge({ label: 'NEW', variant: 'success' })`,
      render: (ctx) =>
        section(
          'Badge',
          [
            Badge({ label: 'NEW', theme: ctx.theme }).output,
            ' ',
            Badge({ label: 'OK', variant: 'success', theme: ctx.theme }).output,
            ' ',
            Badge({ label: 'WARN', variant: 'warning', theme: ctx.theme }).output,
            ' ',
            Badge({ label: 'ERR', variant: 'error', theme: ctx.theme }).output,
          ].join(''),
          ctx.theme,
        ),
    },
    {
      id: 'atom-divider',
      name: 'Divider',
      category: 'atoms',
      description: 'Horizontal rules with optional labels',
      code: `Divider({ label: 'or', width: 40 })`,
      render: (ctx) =>
        section(
          'Divider',
          [
            Divider({ width: 40, theme: ctx.theme }).output,
            Divider({ label: 'or', width: 40, theme: ctx.theme }).output,
            Divider({ border: 'double', width: 40, theme: ctx.theme }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'atom-link',
      name: 'Link',
      category: 'atoms',
      description: 'Accessible hyperlinks (OSC 8 + keyboard)',
      code: `Link({ label: 'lucifer-msdos', href: 'https://github.com/alexanmtz/lucifer-msdos' })`,
      render: (ctx) =>
        section(
          'Link',
          [
            Link({
              label: 'lucifer-msdos',
              href: 'https://github.com/alexanmtz/lucifer-msdos',
              theme: ctx.theme,
            }).output,
            Link({
              label: 'Focused link',
              href: 'https://www.lucifer-msdos.com',
              focused: true,
              showHref: true,
              theme: ctx.theme,
            }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'atom-icon',
      name: 'Icon',
      category: 'atoms',
      description: 'Unicode glyphs for status and navigation',
      code: `Icon({ name: 'check', variant: 'success' })`,
      render: (ctx) =>
        section(
          'Icon',
          [
            Icon({ name: 'check', variant: 'success', theme: ctx.theme }).output,
            Icon({ name: 'cross', variant: 'error', theme: ctx.theme }).output,
            Icon({ name: 'warn', variant: 'warning', theme: ctx.theme }).output,
            Icon({ name: 'info', variant: 'info', theme: ctx.theme }).output,
            Icon({ name: 'star', theme: ctx.theme }).output,
            Icon({ name: 'fire', theme: ctx.theme }).output,
            Icon({ name: 'moon', theme: ctx.theme }).output,
            Icon({ name: 'bolt', theme: ctx.theme }).output,
          ].join('  '),
          ctx.theme,
        ),
    },
    {
      id: 'atom-spinner',
      name: 'Spinner',
      category: 'atoms',
      description: 'Loading indicator frames (dots / line / arc)',
      code: `Spinner({ frame: 0, label: 'Summoning…', kind: 'dots' })`,
      render: (ctx) =>
        section(
          'Spinner',
          [
            Spinner({ frame: 0, label: 'dots', kind: 'dots', theme: ctx.theme }).output,
            Spinner({ frame: 1, label: 'line', kind: 'line', theme: ctx.theme }).output,
            Spinner({ frame: 2, label: 'arc', kind: 'arc', theme: ctx.theme }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'atom-progress',
      name: 'Progress',
      category: 'atoms',
      description: 'Determinate and indeterminate progress bars',
      code: `Progress({ value: 0.7, label: 'HP', variant: 'success' })\nProgress({ indeterminate: true, frame: 3 })`,
      render: (ctx) =>
        section(
          'Progress',
          [
            Progress({ value: 0.25, label: 'HP', theme: ctx.theme, width: 28 }).output,
            Progress({ value: 0.7, label: 'MP', variant: 'success', theme: ctx.theme, width: 28 }).output,
            Progress({ value: 100, variant: 'warning', theme: ctx.theme, width: 28 }).output,
            Progress({
              indeterminate: true,
              frame: 4,
              label: '…',
              theme: ctx.theme,
              width: 28,
            }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'atom-checkbox',
      name: 'Checkbox',
      category: 'atoms',
      description: 'Toggle with Space / Enter in interact mode',
      code: `Checkbox({ label: 'Remember me', checked: true })`,
      interactive: true,
      initialState: { checked: false },
      render: (ctx) => {
        const checked = Boolean(ctx.state.checked);
        return section(
          'Checkbox',
          [
            Checkbox({
              label: 'Remember me',
              checked,
              focused: true,
              theme: ctx.theme,
            }).output,
            Checkbox({ label: 'Disabled', checked: true, disabled: true, theme: ctx.theme }).output,
          ].join('\n'),
          ctx.theme,
        );
      },
      onKey: (key, ctx) => {
        if (key.name === 'space' || key.name === 'return') {
          const checked = !Boolean(ctx.state.checked);
          ctx.setState({ checked });
          ctx.action('toggle', { checked });
        }
      },
    },
    {
      id: 'atom-radio',
      name: 'Radio',
      category: 'atoms',
      description: 'Single-select options — use 1/2/3 in interact mode',
      code: `Radio({ label: 'Option A', selected: true })`,
      interactive: true,
      initialState: { selected: 'a' },
      render: (ctx) => {
        const selected = String(ctx.state.selected ?? 'a');
        return section(
          'Radio',
          [
            Radio({ label: 'Option A', selected: selected === 'a', focused: selected === 'a', theme: ctx.theme }).output,
            Radio({ label: 'Option B', selected: selected === 'b', focused: selected === 'b', theme: ctx.theme }).output,
            Radio({ label: 'Option C', selected: selected === 'c', focused: selected === 'c', theme: ctx.theme }).output,
          ].join('\n'),
          ctx.theme,
        );
      },
      onKey: (key, ctx) => {
        if (key.sequence === '1' || key.sequence === 'a') {
          ctx.setState({ selected: 'a' });
          ctx.action('select', { id: 'a' });
        } else if (key.sequence === '2' || key.sequence === 'b') {
          ctx.setState({ selected: 'b' });
          ctx.action('select', { id: 'b' });
        } else if (key.sequence === '3' || key.sequence === 'c') {
          ctx.setState({ selected: 'c' });
          ctx.action('select', { id: 'c' });
        }
      },
    },
    {
      id: 'atom-skeleton',
      name: 'Skeleton',
      category: 'atoms',
      description: 'In-place loading placeholders',
      code: `Skeleton({ lines: 3, width: 40 })`,
      render: (ctx) =>
        section('Skeleton', Skeleton({ lines: 4, width: 40, theme: ctx.theme }).output, ctx.theme),
    },
    {
      id: 'atom-status-dot',
      name: 'StatusDot',
      category: 'atoms',
      description: 'Online / busy / error indicators',
      code: `StatusDot({ status: 'online', label: 'Connected' })`,
      render: (ctx) =>
        section(
          'StatusDot',
          [
            StatusDot({ status: 'online', label: 'Online', theme: ctx.theme }).output,
            StatusDot({ status: 'busy', label: 'Busy', theme: ctx.theme }).output,
            StatusDot({ status: 'offline', label: 'Offline', theme: ctx.theme }).output,
            StatusDot({ status: 'error', label: 'Error', theme: ctx.theme }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'atom-code-block',
      name: 'CodeBlock',
      category: 'atoms',
      description: 'Bordered multi-line code panel',
      code: `CodeBlock({ code: "Button({ label: 'Go' })", title: 'Usage' })`,
      render: (ctx) =>
        section(
          'CodeBlock',
          CodeBlock({
            code: "import { Button } from 'lucifer-ui';\n\nButton({ label: 'Serve' });",
            title: 'example',
            language: 'ts',
            lineNumbers: true,
            theme: ctx.theme,
            width: 48,
          }).output,
          ctx.theme,
        ),
    },
    {
      id: 'atom-loader',
      name: 'Loader',
      category: 'atoms',
      description: 'General loading block with optional progress',
      code: `Loader({ label: 'Summoning…', value: 0.4, frame: 2 })`,
      render: (ctx) =>
        section(
          'Loader',
          [
            Loader({ label: 'Summoning souls…', frame: 2, value: 0.45, theme: ctx.theme, width: 40 }).output,
            '',
            Loader({ label: 'Inline…', frame: 5, block: false, theme: ctx.theme }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    // Molecules
    {
      id: 'mol-card',
      name: 'Card',
      category: 'molecules',
      description: 'Titled content panel with optional badge and footer',
      code: `Card({ title: 'Lucifer', body: 'Ask wisely.', badge: 'dark' })`,
      render: (ctx) =>
        section(
          'Card',
          Card({
            title: 'Lucifer',
            body: 'An algorithm from hell.\nAsk wisely, servant.',
            footer: 'v0.2.0',
            badge: 'dark',
            theme: ctx.theme,
            width: 40,
          }).output,
          ctx.theme,
        ),
    },
    {
      id: 'mol-form-field',
      name: 'FormField',
      category: 'molecules',
      description: 'Labeled input — type in interact mode',
      code: `FormField({ label: 'Question', helpText: 'Be polite', value: '…' })`,
      interactive: true,
      initialState: { value: '' },
      render: (ctx) => {
        const value = String(ctx.state.value ?? '');
        return section(
          'FormField',
          [
            FormField({
              label: 'Question',
              value,
              helpText: 'Be polite to Lucifer',
              focused: true,
              theme: ctx.theme,
              width: 36,
              input: { placeholder: 'Dear Lucifer…', cursor: true },
            }).output,
            '',
            FormField({
              label: 'Password',
              error: value ? undefined : 'Required field',
              required: true,
              theme: ctx.theme,
              width: 36,
              input: { placeholder: '••••••••', password: true },
            }).output,
          ].join('\n'),
          ctx.theme,
        );
      },
      onKey: (key, ctx) => {
        let value = String(ctx.state.value ?? '');
        if (key.name === 'backspace') {
          value = value.slice(0, -1);
          ctx.setState({ value });
          ctx.action('change', { value });
          return;
        }
        if (key.name === 'return') {
          ctx.action('submit', { value });
          return;
        }
        const ch = printable(key);
        if (ch !== null) {
          value += ch;
          ctx.setState({ value });
          ctx.action('change', { value });
        }
      },
    },
    {
      id: 'mol-menu',
      name: 'Menu',
      category: 'molecules',
      description: '↑↓ to move, Enter to select (interact mode)',
      code: `Menu({ title: 'Nav', selectedId: 'atoms', items: [...] })`,
      interactive: true,
      initialState: { selectedId: 'atoms' },
      render: (ctx) => {
        const selectedId = String(ctx.state.selectedId ?? 'atoms');
        return section(
          'Menu',
          Menu({
            title: 'Styleguide',
            selectedId,
            items: [
              { id: 'atoms', label: 'Atoms', description: 'Primitives', shortcut: '1' },
              { id: 'molecules', label: 'Molecules', description: 'Composed', shortcut: '2' },
              { id: 'templates', label: 'Templates', shortcut: '3' },
              { id: 'themes', label: 'Themes', shortcut: 't' },
            ],
            theme: ctx.theme,
            width: 40,
          }).output,
          ctx.theme,
        );
      },
      onKey: (key, ctx) => {
        const ids = ['atoms', 'molecules', 'templates', 'themes'];
        let idx = ids.indexOf(String(ctx.state.selectedId ?? 'atoms'));
        if (key.name === 'up') {
          idx = (idx - 1 + ids.length) % ids.length;
          ctx.setState({ selectedId: ids[idx] });
          ctx.action('highlight', { id: ids[idx] });
        } else if (key.name === 'down') {
          idx = (idx + 1) % ids.length;
          ctx.setState({ selectedId: ids[idx] });
          ctx.action('highlight', { id: ids[idx] });
        } else if (key.name === 'return') {
          ctx.action('select', { id: ids[idx] });
        }
      },
    },
    {
      id: 'mol-alert',
      name: 'Alert',
      category: 'molecules',
      description: 'Status banners for feedback',
      code: `Alert({ message: 'Answer accepted.', variant: 'success' })`,
      render: (ctx) =>
        section(
          'Alert',
          [
            Alert({ message: 'Answer accepted.', variant: 'success', theme: ctx.theme, width: 44 }).output,
            '',
            Alert({
              message: 'Lucifer ignores you.',
              variant: 'error',
              title: 'Denied',
              theme: ctx.theme,
              width: 44,
            }).output,
            '',
            Alert({ message: 'Mask mode active.', variant: 'warning', theme: ctx.theme, width: 44 }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'mol-tabs',
      name: 'Tabs',
      category: 'molecules',
      description: '← → to switch tabs in interact mode',
      code: `Tabs({ tabs: [...], activeId: 'a', panel: '…' })`,
      interactive: true,
      initialState: { activeId: 'a' },
      render: (ctx) => {
        const activeId = String(ctx.state.activeId ?? 'a');
        const panels: Record<string, string> = {
          a: 'Welcome to the lucifer-ui styleguide.\nUse arrow keys to explore components.',
          b: 'API: every component returns { output, plain, role }.',
          c: 'Ten celestial themes — press t to cycle.',
        };
        return section(
          'Tabs',
          Tabs({
            tabs: [
              { id: 'a', label: 'Overview' },
              { id: 'b', label: 'API' },
              { id: 'c', label: 'Themes' },
            ],
            activeId,
            panel: panels[activeId] ?? '',
            theme: ctx.theme,
            width: 48,
          }).output,
          ctx.theme,
        );
      },
      onKey: (key, ctx) => {
        const ids = ['a', 'b', 'c'];
        let idx = ids.indexOf(String(ctx.state.activeId ?? 'a'));
        if (key.name === 'left') {
          idx = (idx - 1 + ids.length) % ids.length;
          ctx.setState({ activeId: ids[idx] });
          ctx.action('tab', { id: ids[idx] });
        } else if (key.name === 'right') {
          idx = (idx + 1) % ids.length;
          ctx.setState({ activeId: ids[idx] });
          ctx.action('tab', { id: ids[idx] });
        }
      },
    },
    {
      id: 'mol-list',
      name: 'List',
      category: 'molecules',
      description: 'Ordered, bulleted, and checkable lists',
      code: `List({ items: [{ id: '1', label: 'Alexandre', selected: true }] })`,
      render: (ctx) =>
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
              theme: ctx.theme,
            }).output,
            '',
            List({
              title: 'Tasks',
              checkable: true,
              items: [
                { id: 'a', label: 'Build atoms', checked: true },
                { id: 'b', label: 'Ship styleguide', checked: false },
              ],
              theme: ctx.theme,
            }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'mol-breadcrumb',
      name: 'Breadcrumb',
      category: 'molecules',
      description: 'Hierarchical navigation trail',
      code: `Breadcrumb({ items: [{ id: 'home', label: 'Home' }, ...] })`,
      render: (ctx) =>
        section(
          'Breadcrumb',
          Breadcrumb({
            items: [
              { id: 'home', label: 'Home', href: '/' },
              { id: 'atoms', label: 'Atoms', href: '/atoms' },
              { id: 'button', label: 'Button' },
            ],
            theme: ctx.theme,
          }).output,
          ctx.theme,
        ),
    },
    {
      id: 'mol-inline-loader',
      name: 'InlineLoader',
      category: 'molecules',
      description: 'In-place loading line',
      code: `InlineLoader({ label: 'Saving…', frame: 2 })`,
      render: (ctx) =>
        section(
          'InlineLoader',
          [
            InlineLoader({ label: 'Saving…', frame: 2, theme: ctx.theme }).output,
            InlineLoader({ done: true, doneLabel: 'Saved', theme: ctx.theme }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'mol-table',
      name: 'Table',
      category: 'molecules',
      description: 'Columnar data with selection',
      code: `Table({ columns: [...], rows: [...], selectedRow: 0 })`,
      render: (ctx) =>
        section(
          'Table',
          Table({
            columns: [
              { id: 'name', header: 'Name', width: 12 },
              { id: 'role', header: 'Role', width: 12 },
              { id: 'score', header: 'Score', width: 8, align: 'right' },
            ],
            rows: [
              { name: 'Lucifer', role: 'Host', score: 99 },
              { name: 'Einstein', role: 'Alias', score: 42 },
              { name: 'Sued', role: 'Alias', score: 7 },
            ],
            selectedRow: 0,
            theme: ctx.theme,
          }).output,
          ctx.theme,
        ),
    },
    {
      id: 'mol-status-bar',
      name: 'StatusBar',
      category: 'molecules',
      description: 'Bottom chrome with left / center / right',
      code: `StatusBar({ left: 'READY', center: 'lucifer-ui', right: 'utf-8' })`,
      render: (ctx) =>
        section(
          'StatusBar',
          StatusBar({
            left: 'READY',
            center: 'styleguide',
            right: ctx.theme.meta.id,
            width: 56,
            theme: ctx.theme,
          }).output,
          ctx.theme,
        ),
    },
    {
      id: 'mol-toast',
      name: 'Toast',
      category: 'molecules',
      description: 'Transient feedback strip',
      code: `Toast({ message: 'Saved!', variant: 'success' })`,
      render: (ctx) =>
        section(
          'Toast',
          [
            Toast({ message: 'Saved successfully', variant: 'success', theme: ctx.theme }).output,
            Toast({ message: 'Connection lost', variant: 'error', theme: ctx.theme }).output,
            Toast({ message: 'Mask mode on', variant: 'warning', theme: ctx.theme }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    {
      id: 'mol-select',
      name: 'Select',
      category: 'molecules',
      description: 'Space opens, ↑↓ move, Enter chooses',
      code: `Select({ label: 'Theme', options: [...], value: 'lucifer', open: true })`,
      interactive: true,
      initialState: { value: 'lucifer', open: false },
      render: (ctx) => {
        const value = String(ctx.state.value ?? 'lucifer');
        const open = Boolean(ctx.state.open);
        return section(
          'Select',
          Select({
            label: 'Theme',
            value,
            open,
            focused: true,
            options: [
              { id: 'lucifer', label: 'Lucifer' },
              { id: 'god', label: 'God' },
              { id: 'sariel', label: 'Sariel' },
            ],
            theme: ctx.theme,
            width: 28,
          }).output,
          ctx.theme,
        );
      },
      onKey: (key, ctx) => {
        const ids = ['lucifer', 'god', 'sariel'];
        let open = Boolean(ctx.state.open);
        let value = String(ctx.state.value ?? 'lucifer');
        let idx = ids.indexOf(value);
        if (key.name === 'space') {
          open = !open;
          ctx.setState({ open });
          ctx.action('toggle', { open });
          return;
        }
        if (!open) return;
        if (key.name === 'up') {
          idx = (idx - 1 + ids.length) % ids.length;
          ctx.setState({ value: ids[idx] });
          ctx.action('highlight', { id: ids[idx] });
        } else if (key.name === 'down') {
          idx = (idx + 1) % ids.length;
          ctx.setState({ value: ids[idx] });
          ctx.action('highlight', { id: ids[idx] });
        } else if (key.name === 'return') {
          ctx.setState({ open: false, value: ids[idx] });
          ctx.action('change', { value: ids[idx] });
        }
      },
    },
    {
      id: 'mol-log-view',
      name: 'LogView',
      category: 'molecules',
      description: 'Scroll-style log with levels (also powers Actions panel)',
      code: `LogView({ title: 'Actions', entries: [{ level: 'action', message: 'click' }] })`,
      render: (ctx) =>
        section(
          'LogView',
          LogView({
            title: 'Build',
            entries: [
              { level: 'info', message: 'Starting build', time: '10:01' },
              { level: 'success', message: 'Compiled atoms', time: '10:02' },
              { level: 'warn', message: 'Peer dep ink optional', time: '10:02' },
              { level: 'action', message: 'click { label: "Deploy" }', time: '10:03' },
              { level: 'error', message: 'Network timeout', time: '10:04' },
            ],
            theme: ctx.theme,
            width: 48,
          }).output,
          ctx.theme,
        ),
    },
    {
      id: 'mol-stepper',
      name: 'Stepper',
      category: 'molecules',
      description: 'Wizard step indicator',
      code: `Stepper({ steps: [...], activeId: 'two' })`,
      render: (ctx) =>
        section(
          'Stepper',
          [
            Stepper({
              steps: [
                { id: 'one', label: 'Account' },
                { id: 'two', label: 'Details' },
                { id: 'three', label: 'Confirm' },
              ],
              activeId: 'two',
              theme: ctx.theme,
            }).output,
            '',
            Stepper({
              steps: [
                { id: 'one', label: 'Account' },
                { id: 'two', label: 'Details' },
                { id: 'three', label: 'Confirm' },
              ],
              activeId: 'two',
              orientation: 'vertical',
              theme: ctx.theme,
            }).output,
          ].join('\n'),
          ctx.theme,
        ),
    },
    // Templates
    {
      id: 'tpl-sidebar',
      name: 'SidebarLayout',
      category: 'templates',
      description: 'Sidebar + main content regions',
      code: `SidebarLayout({ title: 'App', sidebar: '…', main: '…' })`,
      render: (ctx) =>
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
              theme: ctx.theme,
              width: 22,
            }).plain,
            main: Text({
              children: 'Main content area\nExplore components on the left.',
              theme: ctx.theme,
            }).output,
            sidebarWidth: 26,
            width: 64,
            theme: ctx.theme,
          }).output,
          ctx.theme,
        ),
    },
    {
      id: 'tpl-header-footer',
      name: 'HeaderFooterLayout',
      category: 'templates',
      description: 'Page chrome with header and footer',
      code: `HeaderFooterLayout({ header: 'Styleguide', children: '…' })`,
      render: (ctx) =>
        section(
          'HeaderFooterLayout',
          HeaderFooterLayout({
            headerLeft: 'lucifer-ui',
            header: 'Styleguide',
            headerRight: ctx.theme.meta.name,
            footer: 'Tab · navigate  |  t · theme  |  q · quit',
            children: Box({
              children: 'Content goes here.',
              theme: ctx.theme,
              width: 48,
            }).output,
            width: 56,
            theme: ctx.theme,
          }).output,
          ctx.theme,
        ),
    },
    {
      id: 'tpl-modal',
      name: 'Modal',
      category: 'templates',
      description: 'Y / N to confirm in interact mode',
      code: `Modal({ title: 'Confirm', body: 'Do you serve?', actions: '…' })`,
      interactive: true,
      initialState: { result: '' },
      render: (ctx) => {
        const result = String(ctx.state.result ?? '');
        return section(
          'Modal',
          [
            Modal({
              title: 'Confirm',
              body: 'Do you serve Lucifer?',
              actions:
                Button({ label: 'Yes (y)', theme: ctx.theme, focused: true }).output +
                '  ' +
                Button({ label: 'No (n)', variant: 'ghost', theme: ctx.theme }).output,
              width: 40,
              theme: ctx.theme,
            }).output,
            result
              ? '\n' +
                Alert({
                  message: `You chose: ${result}`,
                  variant: result === 'yes' ? 'success' : 'warning',
                  theme: ctx.theme,
                  width: 40,
                }).output
              : '',
          ].join('\n'),
          ctx.theme,
        );
      },
      onKey: (key, ctx) => {
        if (key.sequence === 'y' || key.name === 'y' || key.name === 'return') {
          ctx.setState({ result: 'yes' });
          ctx.action('confirm', { choice: 'yes' });
        } else if (key.sequence === 'n' || key.name === 'n') {
          ctx.setState({ result: 'no' });
          ctx.action('confirm', { choice: 'no' });
        }
      },
    },
    {
      id: 'tpl-two-column',
      name: 'TwoColumn',
      category: 'templates',
      description: 'Equal or weighted two-column split',
      code: `TwoColumn({ left: '…', right: '…' })`,
      render: (ctx) =>
        section(
          'TwoColumn',
          TwoColumn({
            title: 'Compare',
            left: Box({ title: 'Before', children: 'Plain terminal', theme: ctx.theme, width: 28 }).output,
            right: Box({ title: 'After', children: 'lucifer-ui', theme: ctx.theme, width: 28 }).output,
            leftWidth: 30,
            width: 64,
            theme: ctx.theme,
          }).output,
          ctx.theme,
        ),
    },
    {
      id: 'tpl-wizard',
      name: 'WizardLayout',
      category: 'templates',
      description: 'Multi-step flow chrome',
      code: `WizardLayout({ steps: [...], activeId: 'two', body: '…' })`,
      render: (ctx) =>
        section(
          'WizardLayout',
          WizardLayout({
            title: 'Onboarding',
            steps: [
              { id: 'one', label: 'Account' },
              { id: 'two', label: 'Details' },
              { id: 'three', label: 'Done' },
            ],
            activeId: 'two',
            body: Text({ children: 'Enter your details below.', theme: ctx.theme }).output,
            theme: ctx.theme,
            width: 56,
          }).output,
          ctx.theme,
        ),
    },
    // Pages
    {
      id: 'page-welcome',
      name: 'Welcome',
      category: 'pages',
      description: 'Sample welcome page composition',
      code: `HeaderFooterLayout({ header: 'Welcome', children: Card({...}) })`,
      render: (ctx) => {
        const brand = Text({
          children: 'L U C I F E R',
          theme: ctx.theme,
          bold: true,
          color: ctx.theme.colors.primary,
        }).output;
        const tagline = Text({
          children: 'Terminal UI design library',
          theme: ctx.theme,
          variant: 'muted',
        }).output;
        const card = Card({
          title: 'Get started',
          body: 'npm i lucifer-ui\nnpx lucifer styleguide',
          badge: 'v0.2',
          theme: ctx.theme,
          width: 44,
        }).output;
        return HeaderFooterLayout({
          header: 'Welcome',
          headerRight: ctx.theme.meta.name,
          footer: 'Inspired by lucifer-msdos',
          children: [brand, tagline, '', card].join('\n'),
          width: 56,
          theme: ctx.theme,
        }).output;
      },
    },
    {
      id: 'page-form',
      name: 'Form Page',
      category: 'pages',
      description: 'Sample form page composition',
      code: `HeaderFooterLayout + FormField + Button`,
      render: (ctx) =>
        HeaderFooterLayout({
          header: 'Ask Lucifer',
          footer: 'Enter · submit  |  Esc · cancel',
          children: [
            FormField({
              label: 'Your question',
              helpText: 'Start with kind words…',
              theme: ctx.theme,
              width: 40,
              input: { placeholder: 'Dear Lucifer…' },
            }).output,
            '',
            FormField({
              label: 'Secret answer',
              theme: ctx.theme,
              width: 40,
              input: { password: true, placeholder: 'mask mode' },
            }).output,
            '',
            Button({ label: 'Submit', focused: true, theme: ctx.theme }).output +
              '  ' +
              Button({ label: 'Cancel', variant: 'ghost', theme: ctx.theme }).output,
          ].join('\n'),
          width: 56,
          theme: ctx.theme,
        }).output,
    },
    // Themes
    {
      id: 'theme-swatches',
      name: 'Theme Swatches',
      category: 'themes',
      description: 'Color tokens for the active theme',
      code: `setTheme('lucifer') // cycle with t in the styleguide`,
      render: (ctx) => {
        const c = ctx.theme.colors;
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
          `${ctx.theme.meta.name} (${ctx.theme.meta.mode})`,
          [
            Text({ children: ctx.theme.meta.description, theme: ctx.theme, variant: 'muted' }).output,
            '',
            ...rows,
            '',
            Text({
              children: 'Press [t] to cycle themes, [T] for previous',
              theme: ctx.theme,
              dim: true,
            }).output,
          ].join('\n'),
          ctx.theme,
        );
      },
    },
  ];
}

function styleBlock(hex: string, text: string): string {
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
