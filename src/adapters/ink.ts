/**
 * Ink (React) integration helpers.
 *
 * lucifer-ui is framework-agnostic: components return `{ output, plain }`.
 * With Ink, render the ANSI string via a thin wrapper, or map tokens to Ink styles.
 *
 * @example
 * ```tsx
 * import { Text } from 'ink';
 * import { Button, getTheme } from 'lucifer-ui';
 * import { LuciferText } from 'lucifer-ui/adapters/ink';
 *
 * function App() {
 *   const btn = Button({ label: 'Serve', focused: true });
 *   return <LuciferText>{btn.output}</LuciferText>;
 * }
 * ```
 */

import type { RenderResult, Theme } from '../core/types.js';
import { getTheme } from '../core/theme-manager.js';

/** Props for a minimal Ink-compatible text host (duck-typed to avoid hard React dep) */
export interface LuciferInkTextProps {
  children: string;
}

/**
 * Convert a lucifer RenderResult into a plain object Ink can display.
 * Consumers typically: `<Text>{result.output}</Text>` — Ink 4+ passes ANSI through.
 */
export function toInkProps(result: RenderResult): { children: string } {
  return { children: result.output };
}

/**
 * Map lucifer theme colors to a simple style bag for custom Ink components.
 */
export function themeToInkStyles(theme?: Theme): Record<string, string> {
  const t = getTheme(theme);
  return {
    backgroundColor: t.colors.background,
    color: t.colors.text,
    primary: t.colors.primary,
    secondary: t.colors.secondary,
    accent: t.colors.accent,
    border: t.colors.border,
    muted: t.colors.textMuted,
    error: t.colors.error,
    success: t.colors.success,
    warning: t.colors.warning,
    link: t.colors.link,
  };
}

/**
 * Helper description for documentation / runtime discovery.
 */
export const inkAdapterInfo = {
  name: 'ink',
  peerDependency: 'ink@>=4',
  usage: 'Pass result.output to <Text> or raw stdout; ANSI is preserved.',
} as const;
