---
layout: default
title: Home
---

<div class="hero">

# lucifer-ui

**Terminal UI design library for Node.js** — atomic components, ten celestial themes, interactive styleguide, and real-world examples.

<p class="lead">Inspired by <a href="https://www.lucifer-msdos.com">lucifer-msdos</a>: MS-DOS void, crimson accents, and the teal answer box <code>#00aaab</code>.</p>

<a class="btn" href="{{ '/pages/getting-started/' | relative_url }}">Get started</a>
<a class="btn secondary" href="https://github.com/alexanmtz/lucifer-ui">GitHub</a>

</div>

## Install

```bash
npm i lucifer-ui
npx lucifer styleguide
```

## Features

- **Atomic design** — atoms → molecules → templates → pages
- **Interactive styleguide** — code snippets, Storybook-style actions, live input
- **10 themes** — `lucifer`, `god`, and archangels
- **Loading family** — Spinner, Progress, Loader, InlineLoader, Skeleton
- **Framework-agnostic** — raw Node, [Ink](https://github.com/vadimdemedes/ink), blessed
- **Examples** — chat, financial report, help docs, Lucifer MS-DOS, Ink, and more

## Quick composition

```ts
import { setTheme, Box, Button, Text, renderToStdout } from 'lucifer-ui';

setTheme('lucifer');
renderToStdout(
  Box({
    title: 'LUCIFER',
    width: 40,
    children: [
      Text({ children: 'Do you serve?' }).output,
      Button({ label: 'Yes', focused: true }).output,
    ].join('\\n'),
  }),
);
```
