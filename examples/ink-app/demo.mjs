/**
 * CI-friendly Ink adapter smoke test (no ink/react required).
 * Full interactive app: app.tsx (needs ink + react).
 */
import {
  setTheme,
  Button,
  Alert,
  Progress,
  themeToInkStyles,
  toInkProps,
} from '../../dist/index.js';

setTheme('sariel');
const btn = Button({ label: 'Serve Lucifer', focused: true });
const props = toInkProps(btn);
console.log(props.children);
console.log(Progress({ value: 0.5, label: 'faith' }).output);
console.log(Alert({ message: 'Ink adapter demo', variant: 'success' }).output);
console.log('theme', themeToInkStyles().primary);
