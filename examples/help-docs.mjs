/**
 * Interactive help docs browser — node examples/help-docs.mjs [--demo]
 */
import {
  setTheme,
  SidebarLayout,
  Menu,
  Text,
  Breadcrumb,
  StatusBar,
  Divider,
  renderToStdout,
} from '../dist/index.js';
import readline from 'node:readline';

const demo = process.argv.includes('--demo');
setTheme('gabriel');

const topics = [
  { id: 'start', label: 'Getting started', body: 'npm i lucifer-ui\nnpx lucifer styleguide' },
  { id: 'atoms', label: 'Atoms', body: 'Text, Box, Button, Input, Progress, Loader…' },
  { id: 'themes', label: 'Themes', body: 'lucifer, god, and eight archangel themes.' },
  { id: 'a11y', label: 'Accessibility', body: 'Focus manager, Tab, roles, OSC-8 links.' },
];

let selected = demo ? 'themes' : 'start';

function frame() {
  const topic = topics.find((t) => t.id === selected) ?? topics[0];
  const sidebar = Menu({
    title: 'Help',
    selectedId: selected,
    items: topics.map((t) => ({ id: t.id, label: t.label })),
    width: 22,
  }).plain;

  const main = [
    Breadcrumb({
      items: [
        { id: 'h', label: 'Help' },
        { id: topic.id, label: topic.label },
      ],
    }).output,
    Divider({ width: 40 }).output,
    Text({ children: topic.label, bold: true, variant: 'primary' }).output,
    '',
    Text({ children: topic.body }).output,
    '',
    StatusBar({ left: 'docs', center: topic.id, right: '↑↓', width: 40 }).output,
  ].join('\n');

  return SidebarLayout({
    title: 'HELP',
    sidebar,
    main,
    sidebarWidth: 24,
    width: 72,
  }).output;
}

if (demo || !process.stdin.isTTY) {
  renderToStdout({ output: frame(), plain: frame(), lines: 1 });
  process.exit(0);
}

readline.emitKeypressEvents(process.stdin);
process.stdin.setRawMode(true);
const paint = () => process.stdout.write('\x1b[2J\x1b[H' + frame());
paint();
process.stdin.on('keypress', (_s, key) => {
  if (key?.name === 'q' || (key?.ctrl && key.name === 'c')) process.exit(0);
  const idx = topics.findIndex((t) => t.id === selected);
  if (key?.name === 'up') selected = topics[(idx - 1 + topics.length) % topics.length].id;
  if (key?.name === 'down') selected = topics[(idx + 1) % topics.length].id;
  paint();
});
