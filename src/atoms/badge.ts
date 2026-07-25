import type { BaseProps, ComponentVariant, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style, variantColors } from '../core/colorize.js';

export interface BadgeProps extends BaseProps {
  label: string;
  variant?: ComponentVariant;
}

export function Badge(props: BadgeProps): RenderResult {
  const theme = resolveTheme(props);
  const { label, variant = 'info', ariaLabel } = props;
  const vc = variantColors(theme, variant);
  const output = style(` ${label} `, {
    color: vc.fg,
    background: vc.bg,
    bold: true,
  });
  return makeResult(output, {
    ariaLabel: ariaLabel ?? label,
    role: 'text',
  });
}
