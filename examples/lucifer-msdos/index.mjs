/**
 * Lucifer MS-DOS in the terminal — consumer of lucifer-ui.
 * Algorithm: ./algorithm.mjs (port of https://github.com/alexanmtz/lucifer-msdos)
 *
 * Usage:
 *   node examples/lucifer-msdos/index.mjs
 *   node examples/lucifer-msdos/index.mjs --demo
 *   node examples/lucifer-msdos/index.mjs --locale pt-BR
 */
import {
  setTheme,
  HeaderFooterLayout,
  Box,
  Input,
  Text,
  Alert,
  Loader,
  Badge,
  Divider,
  renderToStdout,
} from '../../dist/index.js';
import readline from 'node:readline';
import { createLuciferState, handleLuciferKey } from './algorithm.mjs';

const demo = process.argv.includes('--demo');
const locale = process.argv.includes('--locale')
  ? process.argv[process.argv.indexOf('--locale') + 1] || 'en-US'
  : 'en-US';

setTheme('lucifer');

let state = createLuciferState({ locale: locale === 'pt-BR' ? 'pt-BR' : 'en-US' });
let animating = false;

function frame() {
  const maskBadge = state.maskActive
    ? Badge({ label: 'MASK', variant: 'warning' }).output
    : Badge({ label: 'ASK', variant: 'info' }).output;

  const answerBox =
    state.phase === 'answered'
      ? Box({
          title: 'ANSWER',
          border: 'double',
          width: 52,
          children: Text({
            children: state.answer,
            color: '#00aaab',
            bold: true,
          }).output,
        }).output
      : animating
        ? Loader({ label: 'Lucifer considers…', frame: 3, width: 52 }).output
        : Box({
            title: 'ANSWER',
            width: 52,
            children: Text({ children: '(awaiting question)', variant: 'muted' }).output,
          }).output;

  const body = [
    Text({
      children: 'L U C I F E R',
      bold: true,
      color: '#c41e3a',
    }).output,
    Text({
      children: 'An algorithm from hell — MS-DOS spirit in your terminal',
      variant: 'muted',
    }).output,
    maskBadge,
    '',
    Divider({ label: 'question', width: 52 }).output,
    Input({
      value: state.visible,
      placeholder: 'Dear Lucifer… (type ; to serve)',
      focused: true,
      cursor: state.phase !== 'answered',
      width: 50,
    }).output,
    '',
    answerBox,
    '',
    state.maskActive
      ? Alert({
          message: 'Mask mode: your keystrokes are the secret answer.',
          variant: 'warning',
          width: 52,
        }).output
      : Text({
          children: 'Tip: ; then type the answer, Enter, finish the polite question, Enter.',
          variant: 'muted',
        }).output,
  ].join('\n');

  return HeaderFooterLayout({
    headerLeft: 'MS-DOS',
    header: 'LUCIFER',
    headerRight: state.locale,
    footer: demo
      ? '--demo'
      : 'type · ; mask · Enter submit · q quit',
    children: body,
    width: 60,
  }).output;
}

function paint() {
  process.stdout.write('\x1b[2J\x1b[H' + frame());
}

/** Scripted demo: mask "Kurt Cobain" then ask a question */
function runDemo() {
  const keys = [
    { sequence: ';' },
    ...'Kurt Cobain'.split('').map((sequence) => ({ sequence })),
    { name: 'return', sequence: '\r' },
    ...' who wrote smells like teen spirit?'.split('').map((sequence) => ({ sequence })),
    { name: 'return', sequence: '\r' },
  ];
  for (const k of keys) {
    state = handleLuciferKey(state, k);
  }
  renderToStdout({ output: frame(), plain: frame(), lines: 1 });
}

if (demo) {
  runDemo();
  process.exit(0);
}

if (!process.stdin.isTTY) {
  renderToStdout({ output: frame(), plain: frame(), lines: 1 });
  process.exit(0);
}

readline.emitKeypressEvents(process.stdin);
process.stdin.setRawMode(true);
paint();

process.stdin.on('keypress', (str, key) => {
  if (key?.ctrl && key.name === 'c') process.exit(0);
  if (key?.name === 'q' && state.phase === 'answered') process.exit(0);
  if (key?.name === 'q' && !state.maskActive && state.visible.length === 0) process.exit(0);

  if (state.phase === 'answered') {
    // reset on any key
    if (key?.name === 'return' || str === 'r') {
      state = createLuciferState({ locale: state.locale });
      paint();
    }
    return;
  }

  const prevPhase = state.phase;
  state = handleLuciferKey(state, {
    name: key?.name,
    sequence: str ?? '',
  });

  if (state.phase === 'answered' && prevPhase !== 'answered') {
    animating = true;
    paint();
    setTimeout(() => {
      animating = false;
      paint();
    }, 400);
    return;
  }
  paint();
});
