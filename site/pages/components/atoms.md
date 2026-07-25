---
layout: default
title: Atoms
permalink: /pages/components/atoms/
---

# Atoms

Primitive building blocks. Every component is a pure function returning `{ output, plain, lines, role }`.

| Component | Purpose |
|-----------|---------|
| `Text` | Typography, variants, wrap |
| `Box` | Bordered container |
| `Button` | Pressable actions |
| `Input` | Text field / password |
| `Badge` | Compact status label |
| `Divider` | Horizontal rule |
| `Link` | OSC-8 hyperlink |
| `Icon` | Unicode status glyphs |
| `Spinner` | Loading frames (`dots` / `line` / `arc`) |
| `Progress` | Determinate / indeterminate bar |
| `Checkbox` | Toggle |
| `Radio` | Single select glyph |
| `Skeleton` | In-place placeholder |
| `StatusDot` | Online / busy / error |
| `CodeBlock` | Multi-line code panel |
| `Loader` | General loading block |

```ts
import { Progress, Loader, Checkbox } from 'lucifer-ui';

Progress({ value: 0.7, label: 'HP', variant: 'success' });
Loader({ label: 'Summoning…', value: 0.4, frame: 2 });
Checkbox({ label: 'Remember me', checked: true });
```
