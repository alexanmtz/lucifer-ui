import {
  setTheme,
  HeaderFooterLayout,
  Stepper,
  Progress,
  InlineLoader,
  LogView,
  Alert,
  renderToStdout,
} from '../dist/index.js';

setTheme('raphael');

const step = process.argv.includes('--done') ? 'done' : 'deploy';

const body = [
  Stepper({
    steps: [
      { id: 'build', label: 'Build' },
      { id: 'test', label: 'Test' },
      { id: 'deploy', label: 'Deploy' },
      { id: 'done', label: 'Done' },
    ],
    activeId: step,
  }).output,
  '',
  Progress({
    value: step === 'done' ? 1 : 0.66,
    label: 'pipeline',
    variant: step === 'done' ? 'success' : 'primary',
    width: 36,
  }).output,
  '',
  step === 'done'
    ? InlineLoader({ done: true, doneLabel: 'Deployed to production' }).output
    : InlineLoader({ label: 'Pushing images…', frame: 6 }).output,
  '',
  LogView({
    title: 'CI',
    entries: [
      { level: 'info', message: 'npm run build', time: '12:01' },
      { level: 'success', message: 'tests passed (91)', time: '12:02' },
      { level: 'action', message: 'docker push', time: '12:03' },
      step === 'done'
        ? { level: 'success', message: 'release v0.2.0 live', time: '12:04' }
        : { level: 'warn', message: 'waiting for healthcheck', time: '12:04' },
    ],
    width: 48,
  }).output,
  '',
  Alert({
    message: step === 'done' ? 'All green.' : 'Deployment in progress…',
    variant: step === 'done' ? 'success' : 'info',
    width: 48,
  }).output,
].join('\n');

renderToStdout(
  HeaderFooterLayout({
    header: 'deploy',
    footer: 'lucifer-ui pipeline example',
    children: body,
    width: 56,
  }),
);
