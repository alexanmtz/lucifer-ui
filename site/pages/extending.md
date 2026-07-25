---
layout: default
title: Extending
permalink: /pages/extending/
---

# Extending lucifer-ui

This guide covers custom themes, components, and stories.

---

## Custom themes

Themes are plain objects. Use `createTheme` for defaults (spacing, borders, focus glyphs):

```ts
import { createTheme, registerTheme, setTheme, luciferTheme } from 'lucifer-ui';

const voidTheme = createTheme({
  meta: {
    id: 'void',
    name: 'Void',
    description: 'Near-black monochrome',
    mode: 'dark',
  },
  colors: {
    ...luciferTheme.colors,
    background: '#000000',
    surface: '#0a0a0a',
    primary: '#aaaaaa',
    primaryText: '#000000',
    accent: '#ffffff',
    accentText: '#000000',
    border: '#333333',
    borderFocus: '#ffffff',
  },
});

registerTheme(voidTheme, true); // register + activate
// or: registerTheme(voidTheme); setTheme('void');
```

### Color tokens (required)

| Token | Role |
|-------|------|
| `background` / `surface` / `surfaceAlt` | Layers |
| `border` / `borderFocus` | Chrome + focus ring |
| `text` / `textMuted` / `textInverse` | Typography |
| `primary` / `secondary` / `accent` (+ `*Text`) | Brand |
| `success` / `warning` / `error` / `info` | Status |
| `link` / `linkHover` | Links |
| `highlight` | Selection background |
| `disabled` / `disabledText` | Disabled UI |

### Optional overrides

```ts
createTheme({
  meta: { /* ... */ },
  colors: { /* ... */ },
  focusIndicator: '> ',
  selectionPrefix: '* ',
  bullet: '-',
  checkbox: { checked: '[x]', unchecked: '[ ]' },
  radio: { selected: '(*)', unselected: '( )' },
  spacing: { none: 0, xs: 1, sm: 2, md: 3, lg: 5, xl: 8 },
});
```

---

## Custom atom

Follow the pure-function contract:

```ts
import type { BaseProps, RenderResult } from 'lucifer-ui';
import { getTheme, makeResult, style } from 'lucifer-ui';

export interface TagProps extends BaseProps {
  label: string;
}

export function Tag(props: TagProps): RenderResult {
  const theme = getTheme(props.theme);
  const output = style(`«${props.label}»`, {
    color: theme.colors.accent,
    bold: props.focused,
    dim: props.disabled,
  });
  return makeResult(output, {
    ariaLabel: props.ariaLabel ?? props.label,
    role: 'text',
  });
}
```

Guidelines:

1. Accept `BaseProps` (`theme`, `focused`, `disabled`, `ariaLabel`, `width`, `id`).
2. Resolve theme with `getTheme(props.theme)`.
3. Return `makeResult(output, { ariaLabel, role })`.
4. Prefer `style()` / `variantColors()` over raw chalk for consistency.

---

## Custom molecule

Compose atoms:

```ts
import { Box, Badge, Text, makeResult, getTheme } from 'lucifer-ui';
import type { BaseProps, RenderResult } from 'lucifer-ui';

export function Stat(props: BaseProps & { label: string; value: string }): RenderResult {
  const theme = getTheme(props.theme);
  const body = [
    Text({ children: props.label, theme, variant: 'muted' }).output,
    Text({ children: props.value, theme, bold: true }).output,
  ].join('\n');

  return Box({
    children: body,
    title: 'Stat',
    width: props.width ?? 24,
    theme,
    focused: props.focused,
  });
}
```

---

## Custom template / page

Templates arrange regions; pages are full screens:

```ts
import { HeaderFooterLayout, Card, Button } from 'lucifer-ui';

export function DashboardPage() {
  return HeaderFooterLayout({
    header: 'Dashboard',
    footer: 'q quit',
    children: [
      Card({ title: 'Souls', body: '1,337' }).output,
      Button({ label: 'Refresh' }).output,
    ].join('\n\n'),
  });
}
```

---

## Adding a styleguide story

Stories live in `src/pages/styleguide-data.ts` (or your own explorer):

```ts
import type { Story } from 'lucifer-ui';
import { Tag } from './tag';

export const tagStory: Story = {
  id: 'atom-tag',
  name: 'Tag',
  category: 'atoms',
  description: 'Compact inline label',
  render: (theme) => Tag({ label: 'servant', theme }).output,
};
```

If you fork the styleguide, push the story into `buildStories()`.

---

## Focus / accessibility hooks

Register interactive pieces with `FocusManager`:

```ts
import { createFocusManager, createFocusable } from 'lucifer-ui';

const focus = createFocusManager();
focus.register(
  createFocusable('save', 'button', 'Save', {
    activate: () => save(),
  }),
);
focus.register(
  createFocusable('docs', 'link', 'Documentation', {
    href: 'https://example.com',
    activate: () => openUrl('https://example.com'),
  }),
);

// In your key handler:
focus.handleKey(str, { name: key.name, shift: key.shift });
```

See [accessibility.md](./accessibility.md).

---

## Publishing a theme pack

1. Depend on `lucifer-ui`.
2. Export themes built with `createTheme`.
3. Document: `registerTheme(myTheme)` in the consumer app.

```ts
// my-org-themes
import { createTheme, type Theme } from 'lucifer-ui';
export const brandTheme: Theme = createTheme({ /* ... */ });
```

```ts
// app
import { registerTheme } from 'lucifer-ui';
import { brandTheme } from 'my-org-themes';
registerTheme(brandTheme, true);
```

---

## Testing extensions

```ts
import { describe, it, expect } from 'vitest';
import { Tag } from './tag';
import { luciferTheme } from 'lucifer-ui';

it('renders tag', () => {
  const r = Tag({ label: 'x', theme: luciferTheme });
  expect(r.plain).toContain('x');
  expect(r.ariaLabel).toBe('x');
});
```

Always assert on `.plain` so tests ignore ANSI.
