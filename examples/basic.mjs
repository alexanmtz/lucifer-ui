/**
 * Minimal example — run: node examples/basic.mjs
 * Requires: npm run build
 */
import {
  setTheme,
  Box,
  Text,
  Button,
  Alert,
  renderToStdout,
  listThemes,
} from '../dist/index.js';

const themeId = process.argv[2] ?? 'lucifer';
setTheme(themeId);

console.log('Themes:', listThemes().map((t) => t.meta.id).join(', '));
console.log('');

renderToStdout(
  Box({
    title: 'LUCIFER UI',
    width: 44,
    children: [
      Text({ children: `Theme: ${themeId}` }).output,
      Text({ children: 'Terminal design system for Node.js', variant: 'muted' }).output,
      '',
      Button({ label: 'Styleguide', focused: true }).output +
        '  ' +
        Button({ label: 'Docs', variant: 'secondary' }).output,
      '',
      Alert({
        message: 'Run: npx lucifer styleguide',
        variant: 'info',
        width: 40,
      }).output,
    ].join('\n'),
  }),
);
