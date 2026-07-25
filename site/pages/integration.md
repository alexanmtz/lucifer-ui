---
layout: default
title: Integration
permalink: /pages/integration/
---

# Integrating lucifer-ui

`lucifer-ui` is **framework-agnostic**. Every component is a pure function that returns a `RenderResult`:

```ts
interface RenderResult {
  output: string;  // ANSI-styled string for the terminal
  plain: string;   // no ANSI — tests, blessed content, logs
  lines: number;
  ariaLabel?: string;
  role?: AriaRole;
}
```

You can drop it into any Node.js terminal stack.

---

## 1. Raw Node.js (zero dependencies beyond lucifer-ui)

```ts
import {
  setTheme,
  Box,
  Button,
  Text,
  renderToStdout,
  createFocusManager,
  createFocusable,
} from 'lucifer-ui';

setTheme('lucifer'); // or 'god', 'michael', 'sariel', ...

const ui = Box({
  title: 'Lucifer',
  children: [
    Text({ children: 'Do you serve?' }).output,
    Button({ label: 'Yes', focused: true }).output,
  ].join('\n'),
  width: 40,
});

renderToStdout(ui);

// Keyboard focus
const focus = createFocusManager();
focus.register(
  createFocusable('yes', 'button', 'Yes', {
    activate: () => console.log('activated'),
  }),
);

process.stdin.setRawMode?.(true);
process.stdin.on('data', (buf) => {
  const key = buf.toString();
  if (key === '\t') focus.next();
  if (key === '\r') focus.activate();
  if (key === 'q') process.exit(0);
});
```

---

## 2. Ink (React for CLIs)

Install peers:

```bash
npm i ink react lucifer-ui
```

Ink 4+ passes ANSI through `<Text>`, so you can render `result.output` directly:

```tsx
import React, { useState } from 'react';
import { render, Text as InkBox, Text, useInput } from 'ink';
import {
  Button,
  setTheme,
  cycleTheme,
  themeToInkStyles,
  type RenderResult,
} from 'lucifer-ui';

setTheme('sariel');

function App() {
  const [focused, setFocused] = useState(true);
  const btn: RenderResult = Button({ label: 'Serve Lucifer', focused });
  const styles = themeToInkStyles();

  useInput((input, key) => {
    if (key.tab) setFocused((f) => !f);
    if (input === 't') cycleTheme();
  });

  return (
    <InkBox flexDirection="column">
      <Text>Theme primary: {styles.primary}</Text>
      <Text>{btn.output}</Text>
    </InkBox>
  );
}

render(<App />);
```

Helpers:

| Helper | Purpose |
|--------|---------|
| `toInkProps(result)` | `{ children: result.output }` |
| `themeToInkStyles(theme?)` | Color bag for custom Ink components |

Also available as: `import { ... } from 'lucifer-ui/adapters/ink'`.

---

## 3. Blessed

```bash
npm i blessed lucifer-ui
```

Use **plain** text for `content` (blessed applies its own tags/styles) and map the theme:

```ts
import blessed from 'blessed';
import {
  setTheme,
  Box,
  themeToBlessedStyle,
  onThemeChange,
} from 'lucifer-ui';

setTheme('azrael');

const screen = blessed.screen({ smartCSR: true });
const style = themeToBlessedStyle();

const box = blessed.box({
  top: 'center',
  left: 'center',
  width: 42,
  height: 10,
  tags: false,
  border: { type: 'line' },
  ...style,
  content: Box({
    title: 'Lucifer',
    children: 'Ask any question…',
    width: 40,
  }).plain,
});

screen.append(box);

onThemeChange((theme) => {
  const s = themeToBlessedStyle(theme);
  box.style = s.style!;
  screen.render();
});

screen.key(['q', 'C-c'], () => process.exit(0));
screen.key(['t'], () => {
  // cycle themes from your app
});
screen.render();
```

Helpers:

| Helper | Purpose |
|--------|---------|
| `themeToBlessedStyle(theme?)` | `{ style: { fg, bg, border, focus } }` |
| `themeToBlessedTags(theme?)` | Semantic color map |

Also: `import { ... } from 'lucifer-ui/adapters/blessed'`.

---

## 4. Theme switching at runtime

```ts
import { setTheme, cycleTheme, onThemeChange, listThemes } from 'lucifer-ui';

listThemes().forEach((t) => console.log(t.meta.id, t.meta.mode));

const stop = onThemeChange((theme) => {
  // re-render your UI
  console.log('now using', theme.meta.name);
});

setTheme('god');   // light
setTheme('uriel'); // ember
cycleTheme(1);     // next theme
cycleTheme(-1);    // previous

stop();
```

Wire `t` / `T` in your key handler (the built-in styleguide does this).

---

## 5. Composition pattern

Prefer composing **strings** (or nested `RenderResult.output`) rather than a virtual DOM:

```ts
import { HeaderFooterLayout, FormField, Button, Alert } from 'lucifer-ui';

const page = HeaderFooterLayout({
  header: 'Ask Lucifer',
  footer: 'Enter · submit',
  children: [
    FormField({ label: 'Question', input: { placeholder: 'Dear Lucifer…' } }).output,
    '',
    Button({ label: 'Submit', focused: true }).output,
    '',
    Alert({ message: 'Waiting…', variant: 'info' }).output,
  ].join('\n'),
  width: 60,
});

process.stdout.write(page.output + '\n');
```

---

## 6. TypeScript

The package ships with full `.d.ts` files. Subpath exports:

```ts
import { Button } from 'lucifer-ui';
import { luciferTheme } from 'lucifer-ui/themes';
import { Card } from 'lucifer-ui/molecules';
import { SidebarLayout } from 'lucifer-ui/templates';
```

---

## See also

- [Extending lucifer-ui](./extending.md)
- [Accessibility](./accessibility.md)
