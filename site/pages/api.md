---
layout: default
title: API
permalink: /pages/api/
---

# API sketch

```ts
const result = Button({ label: 'Save', variant: 'primary', focused: true });
result.output;    // ANSI string
result.plain;     // no codes
result.role;      // 'button'
result.ariaLabel; // 'Save'
```

Shared `BaseProps`: `theme`, `width`, `focused`, `disabled`, `ariaLabel`, `id`, `focusable`.

## Package exports

```ts
import { Button, setTheme } from 'lucifer-ui';
import { luciferTheme } from 'lucifer-ui/themes';
import { Card } from 'lucifer-ui/molecules';
import { SidebarLayout } from 'lucifer-ui/templates';
import { themeToInkStyles } from 'lucifer-ui/adapters/ink';
```
