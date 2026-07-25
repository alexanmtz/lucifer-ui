---
layout: default
title: Themes
permalink: /pages/themes/
---

# Themes

| Id | Mode | Vibe |
|----|------|------|
| `lucifer` | dark | MS-DOS void, crimson + teal |
| `god` | light | Parchment, gold & sky |
| `michael` | dark | Warrior navy / steel |
| `gabriel` | dark | Silver moonlight |
| `raphael` | dark | Healing forest |
| `uriel` | dark | Ember / coal |
| `azrael` | dark | Transition violet |
| `seraphiel` | dark | Rose-gold |
| `metatron` | dark | Amber scribe |
| `sariel` | dark | Cyan moon (msdos teal) |

```ts
import { setTheme, cycleTheme, onThemeChange } from 'lucifer-ui';

setTheme('god');
cycleTheme(1);
onThemeChange((t) => console.log(t.meta.name));
```
