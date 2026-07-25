---
layout: default
title: Getting started
permalink: /pages/getting-started/
---

# Getting started

```bash
npm i lucifer-ui
```

```ts
import { setTheme, Button, renderToStdout } from 'lucifer-ui';

setTheme('lucifer');
renderToStdout(Button({ label: 'Serve', focused: true }));
```

## CLI

```bash
npx lucifer styleguide
npx lucifer styleguide --theme god
npx lucifer themes
```

## Development

```bash
git clone https://github.com/alexanmtz/lucifer-ui
cd lucifer-ui
npm install
npm run build
npm test
npm run styleguide
npm run examples
```

## Next

- [Components]({{ '/pages/components/atoms/' | relative_url }})
- [Styleguide]({{ '/pages/styleguide/' | relative_url }})
- [Examples]({{ '/pages/examples/' | relative_url }})
- [Integration]({{ '/pages/integration/' | relative_url }})
