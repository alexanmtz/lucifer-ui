# lucifer-ui

**Terminal UI design library for Node.js** — atomic components, ten celestial themes, keyboard accessibility, interactive storybook-style styleguide, and real-world examples.

Inspired by [lucifer-msdos](https://github.com/alexanmtz/lucifer-msdos): the classic MS-DOS void, crimson accents, and that unmistakable teal answer box (`#00aaab`).

[![npm](https://img.shields.io/npm/v/lucifer-ui.svg)](https://www.npmjs.com/package/lucifer-ui)
[![license](https://img.shields.io/npm/l/lucifer-ui.svg)](./LICENSE)
[![docs](https://img.shields.io/badge/docs-GitHub%20Pages-00aaab)](https://alexanmtz.github.io/lucifer-ui/)

```bash
npm i lucifer-ui
npx lucifer styleguide
```

---

## Features

- **Atomic design** — atoms → molecules → templates → pages
- **10 themes** — `lucifer` (dark default), `god` (light), plus archangels
- **Interactive styleguide** — code snippets, Storybook-style **actions**, live form/button demos
- **Loading family** — Spinner, Progress (incl. indeterminate), Loader, InlineLoader, Skeleton
- **Runtime theme switching** — cycle or set by id; subscribe to changes
- **Framework-agnostic** — pure functions returning ANSI strings
- **Integrations** — raw stdout, [Ink](https://github.com/vadimdemedes/ink), [blessed](https://github.com/chjj/blessed)
- **Docs site** — Jekyll under `site/`, deployed via GitHub Pages Actions
- **Examples** — 11 runnable demos including Lucifer MS-DOS and Ink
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

Interactive component explorer (storybook for terminals). Layout chrome uses **only lucifer-ui components** (`HeaderFooterLayout`, `Menu`, `CodeBlock`, `LogView`, …).

```bash
npx lucifer styleguide
npm run styleguide

lucifer styleguide --theme god
lucifer styleguide --story atom-button
lucifer styleguide --dump
lucifer themes
```

| Key | Action |
|-----|--------|
| `↑` `↓` | Previous / next story |
| `←` `→` | Previous / next category |
| `i` / `Enter` | **Interact** mode (type, toggle, open modal) |
| `Esc` | Exit interact mode |
| `c` / `a` | Toggle code / actions panels |
| `t` / `T` | Next / previous theme |
| `1`–`5` | Jump to category |
| `q` | Quit |

Interactive stories log **actions** (like Storybook Actions) — e.g. Button opens a real `Modal`, confirm logs `confirm { choice: "yes" }`.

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

`Text` · `Box` · `Button` · `Input` · `Badge` · `Divider` · `Link` · `Icon` · `Spinner` · `Progress` · `Checkbox` · `Radio` · `Skeleton` · `StatusDot` · `CodeBlock` · `Loader`

### Molecules

`Card` · `FormField` · `Menu` · `Alert` · `Tabs` · `List` · `Breadcrumb` · `InlineLoader` · `Table` · `StatusBar` · `Toast` · `Select` · `LogView` · `Stepper`

### Templates

`SidebarLayout` · `HeaderFooterLayout` · `Modal` · `TwoColumn` · `WizardLayout`

### Pages

`WelcomePage` · styleguide runner (`runStyleguide`)

---

## Examples

```bash
npm run build
npm run examples                 # smoke all demos
node examples/chat.mjs
node examples/financial-report.mjs
node examples/lucifer-msdos/index.mjs
node examples/ink-app/demo.mjs   # Ink adapter helpers (no peers)
# full Ink app (install peers first):
#   cd examples/ink-app && npm i && npx tsx app.tsx
```

| Example | Description |
|---------|-------------|
| `basic` | Hello composition |
| `chat` | Terminal chat |
| `financial-report` | Financial / site report CLI |
| `help-docs` | Help documentation browser |
| `lucifer-msdos` | MS-DOS Lucifer (algorithm lives **only** in this example) |
| `dashboard` | Metrics, loaders, table |
| `login` | Form + modal confirm |
| `deploy` | Pipeline progress |
| `file-browser` | Directory list |
| `wizard` | Multi-step flow |
| `ink-app` | Ink + React integration |

See [examples/README.md](./examples/README.md).

---

## Documentation site (Jekyll + GitHub Pages)

Source: [`site/`](./site/). Local:

```bash
cd site && bundle install && bundle exec jekyll serve
# or: npm run docs:serve
```

**GitHub Pages:** workflow [`.github/workflows/docs.yml`](./.github/workflows/docs.yml) builds and deploys on push to `main` (paths under `site/`). Enable **Settings → Pages → Source: GitHub Actions**. Public URL: `https://alexanmtz.github.io/lucifer-ui/`.

Markdown guides also ship in [`docs/`](./docs/) (integration, extending, accessibility).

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
npm run examples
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
  atoms/        # primitives (+ loader family)
  molecules/    # compositions (+ table, toast, …)
  templates/    # layouts (+ wizard)
  pages/        # welcome + interactive styleguide
  themes/       # 10 color themes
  core/         # focus, render, theme manager
  adapters/     # raw, ink, blessed
  cli/          # lucifer binary
examples/       # 11 runnable demos
site/           # Jekyll docs (GitHub Pages)
docs/           # markdown guides
tests/          # vitest
.github/workflows/docs.yml
bin/lucifer.js
```

---

## License

[Apache-2.0](./LICENSE) — same spirit as [lucifer-msdos](https://github.com/alexanmtz/lucifer-msdos).

---

*There is no religion involved; the name is a joke — just like the original.*
