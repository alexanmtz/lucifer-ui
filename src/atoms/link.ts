import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export interface LinkProps extends BaseProps {
  label: string;
  href: string;
  showHref?: boolean;
  onOpen?: (href: string) => void;
}

/**
 * Accessible terminal link.
 * Renders with underline + link color. OSC 8 hyperlinks when supported.
 * Focus + Enter/o activates via FocusManager.
 */
export function Link(props: LinkProps): RenderResult {
  const theme = resolveTheme(props);
  const { label, href, showHref = false, focused, disabled, ariaLabel } = props;

  const color = focused ? theme.colors.linkHover : theme.colors.link;
  let text = label;
  if (showHref) {
    text = `${label} (${href})`;
  }

  const styled = style(text, {
    color: disabled ? theme.colors.disabledText : color,
    underline: !disabled,
    bold: focused,
    dim: disabled,
  });

  // OSC 8 hyperlink (iTerm2, VTE, Windows Terminal, etc.)
  const osc8 =
    disabled || !href
      ? styled
      : `\u001b]8;;${href}\u0007${styled}\u001b]8;;\u0007`;

  const focusPrefix = focused ? theme.focusIndicator : '';
  const output = focusPrefix + osc8;

  return makeResult(output, {
    ariaLabel: ariaLabel ?? `${label}, link to ${href}`,
    role: 'link',
  });
}
