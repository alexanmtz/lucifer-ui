/**
 * Ink integration example — run from repo root:
 *   npm run example:ink
 * or:
 *   cd examples/ink-app && npm i && npx tsx app.tsx
 */
import React, { useState } from 'react';
import { render, Box as InkBox, Text, useInput, useApp } from 'ink';
import {
  setTheme,
  cycleTheme,
  Button,
  Alert,
  Progress,
  themeToInkStyles,
  toInkProps,
  getTheme,
} from '../../dist/index.js';

setTheme('sariel');

function App() {
  const { exit } = useApp();
  const [focused, setFocused] = useState(true);
  const [progress, setProgress] = useState(0.3);
  const [themeName, setThemeName] = useState(getTheme().meta.name);

  const btn = Button({ label: 'Serve Lucifer', focused });
  const alert = Alert({
    message: focused ? 'Button focused — Enter toggles focus' : 'Tab to focus button',
    variant: 'info',
    width: 44,
  });
  const bar = Progress({ value: progress, label: 'faith', width: 24 });
  const styles = themeToInkStyles();

  useInput((input, key) => {
    if (input === 'q' || (key.ctrl && input === 'c')) exit();
    if (key.tab) setFocused((f) => !f);
    if (input === 't') {
      cycleTheme(1);
      setThemeName(getTheme().meta.name);
    }
    if (input === '+' || input === '=') setProgress((p) => Math.min(1, p + 0.1));
    if (input === '-') setProgress((p) => Math.max(0, p - 0.1));
  });

  return (
    <InkBox flexDirection="column" padding={1}>
      <Text bold color={styles.primary}>
        lucifer-ui × Ink
      </Text>
      <Text dimColor>Theme: {themeName} (press t) · primary {styles.primary}</Text>
      <Text>{' '}</Text>
      <Text {...toInkProps(btn)} />
      <Text>{' '}</Text>
      <Text {...toInkProps(bar)} />
      <Text>{' '}</Text>
      <Text {...toInkProps(alert)} />
      <Text dimColor>q quit · Tab focus · +/- progress</Text>
    </InkBox>
  );
}

// Demo / CI: print one frame without full Ink interactive if --demo
if (process.argv.includes('--demo')) {
  const btn = Button({ label: 'Serve Lucifer', focused: true });
  console.log(btn.output);
  console.log(Progress({ value: 0.5, label: 'faith' }).output);
  console.log(Alert({ message: 'Ink adapter demo', variant: 'success' }).output);
  console.log('theme', themeToInkStyles().primary);
  process.exit(0);
}

render(<App />);
