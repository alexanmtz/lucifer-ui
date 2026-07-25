/**
 * Login form + modal confirm — node examples/login.mjs [--demo]
 */
import {
  setTheme,
  HeaderFooterLayout,
  FormField,
  Button,
  Modal,
  Alert,
  Toast,
  renderToStdout,
} from '../dist/index.js';
import readline from 'node:readline';

const demo = process.argv.includes('--demo');
setTheme('uriel');

const state = {
  user: demo ? 'servant' : '',
  pass: demo ? 'void' : '',
  focus: 'user',
  modal: false,
  toast: '',
  error: '',
};

function frame() {
  if (state.modal) {
    return HeaderFooterLayout({
      header: 'login',
      footer: 'y confirm · n cancel',
      children: Modal({
        title: 'Sign in',
        body: `Authenticate as ${state.user || 'anonymous'}?`,
        actions:
          Button({ label: 'Yes', focused: true }).output +
          '  ' +
          Button({ label: 'No', variant: 'ghost' }).output,
        width: 40,
      }).output,
      width: 56,
    }).output;
  }

  return HeaderFooterLayout({
    header: 'login',
    footer: demo ? '--demo' : 'Tab fields · Enter submit · q quit',
    children: [
      FormField({
        label: 'Username',
        value: state.user,
        focused: state.focus === 'user',
        width: 36,
        input: { placeholder: 'servant', cursor: state.focus === 'user' },
      }).output,
      '',
      FormField({
        label: 'Password',
        value: state.pass,
        error: state.error || undefined,
        focused: state.focus === 'pass',
        width: 36,
        input: { password: true, placeholder: '••••', cursor: state.focus === 'pass' },
      }).output,
      '',
      Button({ label: 'Sign in', focused: state.focus === 'btn' }).output,
      state.toast ? '\n' + Toast({ message: state.toast, variant: 'success' }).output : '',
    ].join('\n'),
    width: 56,
  }).output;
}

function submit() {
  if (!state.user || !state.pass) {
    state.error = 'Required';
    return;
  }
  state.error = '';
  state.modal = true;
}

if (demo) {
  submit();
  state.modal = false;
  state.toast = 'Welcome, ' + state.user;
  renderToStdout({ output: frame(), plain: frame(), lines: 1 });
  process.exit(0);
}

if (!process.stdin.isTTY) {
  renderToStdout({ output: frame(), plain: frame(), lines: 1 });
  process.exit(0);
}

readline.emitKeypressEvents(process.stdin);
process.stdin.setRawMode(true);
const paint = () => process.stdout.write('\x1b[2J\x1b[H' + frame());
paint();
process.stdin.on('keypress', (str, key) => {
  if (key?.ctrl && key.name === 'c') process.exit(0);
  if (key?.name === 'q' && !state.modal) process.exit(0);
  if (state.modal) {
    if (key?.name === 'y' || key?.sequence === 'y' || key?.name === 'return') {
      state.modal = false;
      state.toast = 'Welcome, ' + state.user;
      paint();
      return;
    }
    if (key?.name === 'n' || key?.sequence === 'n' || key?.name === 'escape') {
      state.modal = false;
      paint();
      return;
    }
    return;
  }
  if (key?.name === 'tab') {
    state.focus = state.focus === 'user' ? 'pass' : state.focus === 'pass' ? 'btn' : 'user';
    paint();
    return;
  }
  if (key?.name === 'return') {
    if (state.focus === 'btn' || state.focus === 'pass') submit();
    else state.focus = 'pass';
    paint();
    return;
  }
  const field = state.focus === 'pass' ? 'pass' : state.focus === 'user' ? 'user' : null;
  if (!field) return;
  if (key?.name === 'backspace') {
    state[field] = state[field].slice(0, -1);
    paint();
    return;
  }
  if (str && str.length === 1 && str >= ' ') {
    state[field] += str;
    paint();
  }
});
