# lucifer-ui examples

Runnable demos built with the design system. From the repo root:

```bash
npm run build
node examples/basic.mjs
npm run examples          # smoke all demos with --demo
```

| Example | Command | Notes |
|---------|---------|--------|
| basic | `node examples/basic.mjs [theme]` | Hello composition |
| chat | `node examples/chat.mjs` | Chat terminal (`--demo`) |
| financial-report | `node examples/financial-report.mjs` | P&L table + progress |
| help-docs | `node examples/help-docs.mjs` | Help browser (`--demo`) |
| lucifer-msdos | `node examples/lucifer-msdos/index.mjs` | MS-DOS Lucifer port |
| dashboard | `node examples/dashboard.mjs` | Metrics + loaders |
| login | `node examples/login.mjs` | Form + modal (`--demo`) |
| deploy | `node examples/deploy.mjs` | Pipeline progress |
| file-browser | `node examples/file-browser.mjs` | List + breadcrumb |
| wizard | `node examples/wizard.mjs` | Multi-step (`--demo`) |
| ink-app | `npm run example:ink` | Ink + React integration |

Interactive examples accept `--demo` to script a short non-TTY sequence and exit 0 (CI-friendly).
