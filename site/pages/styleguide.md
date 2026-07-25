---
layout: default
title: Styleguide
permalink: /pages/styleguide/
---

# Styleguide

Interactive storybook for the terminal. **Chrome is built only from lucifer-ui components** (HeaderFooterLayout, Menu, CodeBlock, LogView, …).

```bash
npx lucifer styleguide
npm run styleguide
```

## Keys

| Key | Action |
|-----|--------|
| `↑` `↓` | Previous / next story |
| `←` `→` | Previous / next category |
| `i` / `Enter` | Enter **interact** mode (interactive stories) |
| `Esc` | Exit interact mode |
| `c` | Toggle code panel |
| `a` | Toggle actions panel |
| `t` / `T` | Next / previous theme |
| `1`–`5` | Jump category |
| `q` | Quit |

## Storybook-style actions

Interactive stories call `ctx.action(name, args)` — the Actions panel (a `LogView`) shows the log, just like Storybook’s Actions addon. Example: Button opens a real `Modal`; confirm logs `confirm { choice: "yes" }`.
