---
layout: default
title: Templates
permalink: /pages/components/templates/
---

# Templates

| Component | Purpose |
|-----------|---------|
| `SidebarLayout` | Sidebar + main |
| `HeaderFooterLayout` | Page chrome |
| `Modal` | Centered dialog |
| `TwoColumn` | Split layout |
| `WizardLayout` | Stepper + body + actions |

```ts
import { WizardLayout } from 'lucifer-ui';

WizardLayout({
  title: 'Onboarding',
  steps: [
    { id: 'a', label: 'Account' },
    { id: 'b', label: 'Done' },
  ],
  activeId: 'a',
  body: '…',
});
```
