import {
  setTheme,
  HeaderFooterLayout,
  Breadcrumb,
  List,
  StatusBar,
  Badge,
  Text,
  renderToStdout,
} from '../dist/index.js';

setTheme('azrael');

const body = [
  Breadcrumb({
    items: [
      { id: 'r', label: '/' },
      { id: 'h', label: 'home' },
      { id: 'p', label: 'projects' },
      { id: 'l', label: 'lucifer-ui' },
    ],
  }).output,
  '',
  List({
    title: 'Directory',
    items: [
      { id: '1', label: 'src/', selected: true },
      { id: '2', label: 'examples/' },
      { id: '3', label: 'package.json' },
      { id: '4', label: 'README.md' },
      { id: '5', label: 'site/' },
    ],
    width: 40,
  }).output,
  '',
  Text({ children: 'src/  — design system source', variant: 'muted' }).output,
  '',
  StatusBar({
    left: Badge({ label: 'dir', variant: 'info' }).plain.trim(),
    center: '5 items',
    right: 'utf-8',
    width: 48,
  }).output,
].join('\n');

renderToStdout(
  HeaderFooterLayout({
    header: 'files',
    headerRight: 'browser',
    footer: '↑↓ navigate · Enter open',
    children: body,
    width: 56,
  }),
);
