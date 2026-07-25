import type { BaseProps, ComponentSize, ComponentVariant, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style, variantColors } from '../core/colorize.js';
import { centerVisible } from '../core/ansi.js';

export interface ButtonProps extends BaseProps {
  label: string;
  variant?: ComponentVariant;
  size?: ComponentSize;
  active?: boolean;
  onPress?: () => void;
}

const SIZE_PAD: Record<ComponentSize, number> = {
  sm: 1,
  md: 2,
  lg: 3,
};

export function Button(props: ButtonProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    label,
    variant = 'primary',
    size = 'md',
    focused,
    disabled,
    active,
    width,
    ariaLabel,
  } = props;

  const vc = variantColors(theme, disabled ? 'muted' : variant);
  const pad = SIZE_PAD[size];
  const focusBorder = focused || active;

  let inner = `${' '.repeat(pad)}${label}${' '.repeat(pad)}`;
  if (width !== undefined) {
    const target = Math.max(0, width - 2);
    inner = centerVisible(label, target);
  }

  const left = focusBorder ? '«' : '[';
  const right = focusBorder ? '»' : ']';
  const body = `${left}${inner}${right}`;

  const output = style(body, {
    color: disabled ? theme.colors.disabledText : vc.fg,
    background: disabled ? theme.colors.disabled : vc.bg,
    bold: focused || variant === 'primary',
    dim: disabled,
  });

  return makeResult(output, {
    ariaLabel: ariaLabel ?? label,
    role: 'button',
  });
}
