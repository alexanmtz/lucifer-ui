---
layout: default
title: Molecules
permalink: /pages/components/molecules/
---

# Molecules

Composed components.

| Component | Purpose |
|-----------|---------|
| `Card` | Titled panel |
| `FormField` | Label + input + help/error |
| `Menu` | Selectable list |
| `Alert` | Status banner |
| `Tabs` | Tab list + panel |
| `List` | Ordered / checkable |
| `Breadcrumb` | Path trail |
| `InlineLoader` | One-line in-place loading |
| `Table` | Columns + rows |
| `StatusBar` | Left / center / right chrome |
| `Toast` | Transient feedback |
| `Select` | Dropdown-style select |
| `LogView` | Levelled log (powers Actions panel) |
| `Stepper` | Wizard steps |

```ts
import { Table, Toast, InlineLoader } from 'lucifer-ui';

Table({
  columns: [{ id: 'name', header: 'Name', width: 12 }],
  rows: [{ name: 'Lucifer' }],
});
Toast({ message: 'Saved', variant: 'success' });
InlineLoader({ label: 'Saving…', frame: 2 });
```
