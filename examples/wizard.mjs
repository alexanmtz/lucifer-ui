/**
 * Multi-step wizard — node examples/wizard.mjs [--demo]
 */
import {
  setTheme,
  WizardLayout,
  FormField,
  Text,
  Alert,
  renderToStdout,
} from '../dist/index.js';
import readline from 'node:readline';

const demo = process.argv.includes('--demo');
setTheme('seraphiel');

const steps = [
  { id: 'account', label: 'Account' },
  { id: 'profile', label: 'Profile' },
  { id: 'done', label: 'Done' },
];
let idx = demo ? 2 : 0;
const data = { email: demo ? 'a@void.dev' : '', name: demo ? 'Servant' : '' };

function bodyFor() {
  const id = steps[idx].id;
  if (id === 'account') {
    return FormField({
      label: 'Email',
      value: data.email,
      focused: true,
      width: 36,
      input: { placeholder: 'you@domain', cursor: true },
    }).output;
  }
  if (id === 'profile') {
    return FormField({
      label: 'Display name',
      value: data.name,
      focused: true,
      width: 36,
      input: { placeholder: 'Name', cursor: true },
    }).output;
  }
  return [
    Alert({ message: `Welcome, ${data.name || 'friend'}!`, variant: 'success', width: 40 }).output,
    Text({ children: `Email: ${data.email}`, variant: 'muted' }).output,
  ].join('\n');
}

function frame() {
  return WizardLayout({
    title: 'Onboarding',
    steps,
    activeId: steps[idx].id,
    body: bodyFor(),
    isFirst: idx === 0,
    isLast: idx === steps.length - 1,
    width: 56,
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
process.stdin.on('keypress', (str, key) => {
  if (key?.name === 'q' || (key?.ctrl && key.name === 'c')) process.exit(0);
  if (key?.name === 'right' || (key?.name === 'return' && idx < steps.length - 1)) {
    idx = Math.min(steps.length - 1, idx + 1);
    paint();
    return;
  }
  if (key?.name === 'left') {
    idx = Math.max(0, idx - 1);
    paint();
    return;
  }
  const field = steps[idx].id === 'account' ? 'email' : steps[idx].id === 'profile' ? 'name' : null;
  if (!field) return;
  if (key?.name === 'backspace') {
    data[field] = data[field].slice(0, -1);
    paint();
    return;
  }
  if (str && str.length === 1 && str >= ' ') {
    data[field] += str;
    paint();
  }
});
