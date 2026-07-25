# lucifer-ui

**Terminal UI design library for Node.js** — atomic components, ten celestial themes, keyboard accessibility, and an interactive storybook-style styleguide.

Inspired by [lucifer-msdos](https://github.com/alexanmtz/lucifer-msdos): the classic MS-DOS void, crimson accents, and that unmistakable teal answer box (`#00aaab`).

[![npm](https://img.shields.io/npm/v/lucifer-ui.svg)](https://www.npmjs.com/package/lucifer-ui)
[![license](https://img.shields.io/npm/l/lucifer-ui.svg)](./LICENSE)

```bash
npm i lucifer-ui
npx lucifer styleguide
```

---

## Features

- **Atomic design** — atoms → molecules → templates → pages
- **10 themes** — `lucifer` (dark default), `god` (light), plus archangels
- **Runtime theme switching** — cycle or set by id; subscribe to changes
- **Framework-agnostic** — pure functions returning ANSI strings
- **Integrations** — raw stdout, [Ink](https://github.com/vadimdemedes/ink), [blessed](https://github.com/chjj/blessed)
- **Accessibility** — focus manager, Tab navigation, roles, OSC-8 links
- **Styleguide CLI** — `lucifer styleguide` storybook for the terminal
- **TypeScript-first** — full types, dual-ready ESM package
- **Tested** — Vitest with ≥80% coverage thresholds

---

## Quick start

```ts
import {
  setTheme,
  Box,
  Button,
  Text,
  Alert,
  renderToStdout,
} from 'lucifer-ui';

setTheme('lucifer');

renderToStdout(
  Box({
    title: 'LUCIFER',
    width: 40,
    children: [
      Text({ children: 'Do you serve the algorithm?' }).output,
      '',
      Button({ label: 'Yes', focused: true }).output +
        '  ' +
        Button({ label: 'No', variant: 'ghost' }).output,
      '',
      Alert({ message: 'Choose wisely.', variant: 'warning', width: 36 }).output,
    ].join('\n'),
  }),
);
```

---

## Styleguide

Interactive component explorer (storybook for terminals):

```bash
# after install
npx lucifer styleguide

# from this repo
npm run styleguide

# options
lucifer styleguide --theme god
lucifer styleguide --story atom-button
lucifer styleguide --dump          # non-interactive dump
lucifer themes                    # list themes
```

| Key | Action |
|-----|--------|
| `↑` `↓` | Previous / next story |
| `←` `→` | Previous / next category |
| `t` / `T` | Next / previous theme |
| `1`–`5` | Jump to category |
| `q` | Quit |

Categories: **Atoms · Molecules · Templates · Pages · Themes**

---

## Themes

| Id | Mode | Vibe |
|----|------|------|
| `lucifer` | dark | MS-DOS void, crimson + teal `#00aaab` |
| `god` | light | Parchment, gold & sky |
| `michael` | dark | Warrior navy / steel |
| `gabriel` | dark | Silver moonlight |
| `raphael` | dark | Healing forest green |
| `uriel` | dark | Ember / coal flame |
| `azrael` | dark | Transition violet |
| `seraphiel` | dark | Rose-gold seraphim |
| `metatron` | dark | Amber divine scribe |
| `sariel` | dark | Cyan moon (msdos teal) |

```ts
import { setTheme, cycleTheme, onThemeChange, listThemes } from 'lucifer-ui';

setTheme('god');
cycleTheme(1);
onThemeChange((t) => console.log(t.meta.name));
```

---

## Component map

### Atoms

`Text` · `Box` · `Button` · `Input` · `Badge` · `Divider` · `Link` · `Icon` · `Spinner` · `Progress`

### Molecules

`Card` · `FormField` · `Menu` · `Alert` · `Tabs` · `List` · `Breadcrumb`

### Templates

`SidebarLayout` · `HeaderFooterLayout` · `Modal` · `TwoColumn`

### Pages

`WelcomePage` · styleguide runner (`runStyleguide`)

---

## Package exports

```ts
import { Button, setTheme } from 'lucifer-ui';
import { luciferTheme, createTheme } from 'lucifer-ui/themes';
import { Card } from 'lucifer-ui/molecules';
import { SidebarLayout } from 'lucifer-ui/templates';
import { themeToInkStyles } from 'lucifer-ui/adapters/ink';
import { themeToBlessedStyle } from 'lucifer-ui/adapters/blessed';
```

---

## Documentation

| Guide | Description |
|-------|-------------|
| [Integration](./docs/integration.md) | Raw Node, Ink, blessed |
| [Extending](./docs/extending.md) | Custom themes & components |
| [Accessibility](./docs/accessibility.md) | Focus, Tab, links, roles |

---

## API sketch

Every component is a pure function:

```ts
const result = Button({ label: 'Save', variant: 'primary', focused: true });
result.output;    // ANSI string
result.plain;     // no codes — for tests / blessed
result.role;      // 'button'
result.ariaLabel; // 'Save'
```

Shared props (`BaseProps`): `theme`, `width`, `focused`, `disabled`, `ariaLabel`, `id`, `focusable`.

---

## Development

```bash
npm install
npm run build
npm test
npm run test:coverage   # enforces 80% thresholds
npm run styleguide
```

### Publish to npm

```bash
npm run build
npm run test:coverage
npm publish --access public
```

`prepublishOnly` runs build + coverage automatically.

---

## Project layout

```
src/
  atoms/        # primitives
  molecules/    # compositions
  templates/    # layouts
  pages/        # full screens + styleguide
  themes/       # 10 color themes
  core/         # focus, render, theme manager
  adapters/     # raw, ink, blessed
  cli/          # lucifer binary
docs/           # integration, extending, a11y
tests/          # vitest
bin/lucifer.js
```

---

## License

[Apache-2.0](./LICENSE) — same spirit as [lucifer-msdos](https://github.com/alexanmtz/lucifer-msdos).

---

*There is no religion involved; the name is a joke — just like the original.*
