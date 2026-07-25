/**
 * Terminal chat UI — run: node examples/chat.mjs [--demo]
 */
import {
  setTheme,
  HeaderFooterLayout,
  List,
  Input,
  Button,
  StatusBar,
  Text,
  LogView,
  renderToStdout,
} from '../dist/index.js';
import readline from 'node:readline';

const demo = process.argv.includes('--demo');
setTheme('sariel');

const state = {
  messages: [
    { id: '1', label: 'Lucifer: Speak, servant.' },
    { id: '2', label: 'You: What is the meaning of this UI?' },
  ],
  draft: demo ? 'Show me the atoms' : '',
};

function frame() {
  const body = [
    List({
      title: 'Channel #void',
      items: state.messages.map((m) => ({ id: m.id, label: m.label })),
      width: 56,
    }).output,
    '',
    Input({
      value: state.draft,
      placeholder: 'Message…',
      focused: true,
      cursor: true,
      width: 48,
    }).output,
    '  ' + Button({ label: 'Send', focused: false }).output,
    '',
    StatusBar({ left: 'online', center: 'chat', right: `${state.messages.length} msgs`, width: 56 }).output,
  ].join('\n');

  return HeaderFooterLayout({
    header: 'lucifer-chat',
    footer: demo ? '--demo' : 'type · Enter send · q quit',
    children: body,
    width: 60,
  }).output;
}

function send() {
  if (!state.draft.trim()) return;
  const id = String(state.messages.length + 1);
  state.messages.push({ id, label: `You: ${state.draft}` });
  state.messages.push({
    id: id + 'r',
    label: `Lucifer: ${state.draft.length % 2 ? 'Interesting…' : 'The void agrees.'}`,
  });
  state.draft = '';
}

if (demo) {
  send();
  renderToStdout({ output: frame(), plain: frame(), lines: 1 });
  process.exit(0);
}

if (!process.stdin.isTTY) {
  renderToStdout({ output: frame(), plain: frame(), lines: 1 });
  process.exit(0);
}

readline.emitKeypressEvents(process.stdin);
process.stdin.setRawMode(true);
const paint = () => {
  process.stdout.write('\x1b[2J\x1b[H' + frame());
};
paint();
process.stdin.on('keypress', (str, key) => {
  if (key?.ctrl && key.name === 'c') process.exit(0);
  if (key?.name === 'q') process.exit(0);
  if (key?.name === 'return') {
    send();
    paint();
    return;
  }
  if (key?.name === 'backspace') {
    state.draft = state.draft.slice(0, -1);
    paint();
    return;
  }
  if (str && str.length === 1 && str >= ' ') {
    state.draft += str;
    paint();
  }
});
