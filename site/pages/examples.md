---
layout: default
title: Examples
permalink: /pages/examples/
---

# Examples

Runnable demos in the repo `examples/` folder:

| Example | Description |
|---------|-------------|
| `basic` | Hello composition |
| `chat` | Terminal chat |
| `financial-report` | P&L table + progress |
| `help-docs` | Help browser |
| `lucifer-msdos` | Full MS-DOS Lucifer port (example-only algorithm) |
| `dashboard` | Metrics + loaders |
| `login` | Form + modal |
| `deploy` | CI pipeline UI |
| `file-browser` | Directory list |
| `wizard` | Multi-step onboarding |
| `ink-app` | Ink + React integration |

```bash
npm run build
npm run examples          # smoke all with --demo
node examples/lucifer-msdos/index.mjs
```

The Lucifer MS-DOS example is a **consumer** of the library (not a public export). See `examples/lucifer-msdos/README.md`.
