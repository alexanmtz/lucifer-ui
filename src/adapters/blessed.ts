/**
 * Blessed integration helpers.
 *
 * Map lucifer-ui theme tokens and rendered strings into blessed element styles.
 *
 * @example
 * ```ts
 * import blessed from 'blessed';
 * import { Box, themeToBlessedStyle, setTheme } from 'lucifer-ui';
 *
 * setTheme('lucifer');
 * const screen = blessed.screen();
 * const box = blessed.box({
 *   ...themeToBlessedStyle(),
 *   content: Box({ title: 'Hi', children: 'Hello' }).plain,
 * });
 * screen.append(box);
 * screen.render();
 * ```
 */

import type { Theme } from '../core/types.js';
import { getTheme } from '../core/theme-manager.js';

export interface BlessedStyleBag {
  fg?: string;
  bg?: string;
  border?: { fg?: string };
  focus?: { border?: { fg?: string } };
  style?: {
    fg?: string;
    bg?: string;
    border?: { fg?: string };
    focus?: { border?: { fg?: string } };
  };
}

/**
 * Produce a blessed-compatible style object from the active (or given) theme.
 * Uses hex colors; blessed 0.1.81+ supports them in many terminals.
 */
export function themeToBlessedStyle(theme?: Theme): BlessedStyleBag {
  const t = getTheme(theme);
  return {
    style: {
      fg: t.colors.text,
      bg: t.colors.background,
      border: { fg: t.colors.border },
      focus: { border: { fg: t.colors.borderFocus } },
    },
  };
}

export function themeToBlessedTags(theme?: Theme): Record<string, string> {
  const t = getTheme(theme);
  return {
    primary: t.colors.primary,
    secondary: t.colors.secondary,
    accent: t.colors.accent,
    error: t.colors.error,
    success: t.colors.success,
    warning: t.colors.warning,
    muted: t.colors.textMuted,
  };
}

export const blessedAdapterInfo = {
  name: 'blessed',
  peerDependency: 'blessed@>=0.1.81',
  usage: 'Use .plain for content and themeToBlessedStyle() for element styles.',
} as const;
