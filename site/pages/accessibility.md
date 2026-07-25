---
layout: default
title: Accessibility
permalink: /pages/accessibility/
---

# Accessibility

Terminal UIs are not covered by browser ARIA engines, but lucifer-ui still models **roles, labels, focus order, and links** so apps can be keyboard-operable and screen-reader friendly where the host supports it (e.g. macOS VoiceOver + Terminal, Windows Narrator + Windows Terminal).

---

## Principles

1. **Every interactive control is focusable** and has a human-readable label.
2. **Tab / Shift+Tab** move focus; **Enter / Space** activate.
3. **Links** expose `href` and support OSC-8 hyperlinks where the emulator allows click/open.
4. **Components declare `role` + `ariaLabel`** on `RenderResult` for host integrations.

---

## FocusManager

```ts
import {
  createFocusManager,
  createFocusable,
  Button,
  Link,
} from 'lucifer-ui';

const focus = createFocusManager();

focus.register(
  createFocusable('submit', 'button', 'Submit form', {
    activate: () => submit(),
  }),
);

focus.register(
  createFocusable('help', 'link', 'Open documentation', {
    href: 'https://github.com/alexanmtz/lucifer-ui',
    activate: (/* node */) => {
      // open URL via 'open', 'xdg-open', etc.
    },
  }),
);

focus.register(
  createFocusable('disabled-btn', 'button', 'Unavailable', {
    disabled: true,
  }),
);

// Raw mode key handling
focus.handleKey(str, { name: key.name, shift: key.shift, ctrl: key.ctrl });

// Visual focus: re-render with focused: focus.isFocused('submit')
const btn = Button({
  label: 'Submit',
  focused: focus.isFocused('submit'),
});
```

### Keys consumed by `handleKey`

| Key | Action |
|-----|--------|
| `Tab` | Next focusable |
| `Shift+Tab` | Previous focusable |
| `Enter` | Activate |
| `Space` | Activate (button, checkbox, menuitem, tab) |
| `↑` `↓` `←` `→` | Navigate focus ring |
| `o` | Activate when role is `link` |

---

## Roles

Components set a semantic role:

| Role | Components |
|------|------------|
| `button` | Button |
| `textbox` | Input, FormField |
| `link` | Link |
| `menu` / `list` | Menu, List |
| `tablist` | Tabs |
| `alert` | Alert |
| `progressbar` | Progress, Spinner |
| `navigation` | Breadcrumb |
| `dialog` | Modal |
| `region` / `main` | Box, layouts, pages |
| `separator` | Divider |

---

## Links

`Link` renders:

1. Underlined link-colored text.
2. **OSC 8** hyperlink sequences (`ESC]8;;urlBEL`) for clickable terminals (iTerm2, Windows Terminal, VTE, etc.).
3. Optional visible href via `showHref: true`.

```ts
Link({
  label: 'lucifer-msdos',
  href: 'https://github.com/alexanmtz/lucifer-msdos',
  focused: focus.isFocused('msdos'),
});
```

Register the same control in `FocusManager` with `role: 'link'` and an `activate` that opens the URL for keyboard users.

---

## Labels

Prefer explicit labels:

```ts
Input({
  placeholder: 'Email',
  ariaLabel: 'Email address',
});

Button({
  label: 'OK',
  ariaLabel: 'Confirm deletion',
});
```

If omitted, components fall back to visible text (`label`, `title`, `placeholder`, etc.).

---

## Disabled state

Pass `disabled: true` to skip focus (when registered with `disabled: true`) and to dim the control. Disabled links do not emit OSC 8.

---

## Focus indicators

Themes define `focusIndicator` (default `› `). Links and focused chrome use `colors.borderFocus` / `linkHover`. Buttons swap `[ ]` for `« »` when focused.

---

## Testing a11y contracts

```ts
const r = Button({ label: 'Save' });
expect(r.role).toBe('button');
expect(r.ariaLabel).toBe('Save');

const link = Link({ label: 'Docs', href: 'https://example.com' });
expect(link.role).toBe('link');
expect(link.ariaLabel).toMatch(/Docs/);
```

---

## Styleguide keyboard map

`lucifer styleguide` demonstrates the patterns:

| Key | Action |
|-----|--------|
| `↑` `↓` | Stories |
| `←` `→` | Categories |
| `t` / `T` | Next / previous theme |
| `1`–`5` | Jump category |
| `Tab` | Focus ring |
| `q` / `Esc` | Quit |

---

## Host screen readers

- Prefer **plain-text structure** (titles, lists, breadcrumbs) over pure decoration.
- Keep focus order matching visual order.
- Avoid relying only on color; use icons + text for status (`Alert`, `Badge`).
- When integrating with Ink/Blessed, re-announce route/page changes by rewriting the full frame with a clear header.
