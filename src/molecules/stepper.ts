import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export interface StepItem {
  id: string;
  label: string;
}

export interface StepperProps extends BaseProps {
  steps: StepItem[];
  activeId: string;
  /** horizontal (default) or vertical */
  orientation?: 'horizontal' | 'vertical';
}

export function Stepper(props: StepperProps): RenderResult {
  const theme = resolveTheme(props);
  const { steps, activeId, orientation = 'horizontal', ariaLabel } = props;

  const activeIndex = Math.max(
    0,
    steps.findIndex((s) => s.id === activeId),
  );

  if (orientation === 'vertical') {
    const lines = steps.map((step, i) => {
      const done = i < activeIndex;
      const active = i === activeIndex;
      const mark = done ? '✓' : active ? String(i + 1) : String(i + 1);
      const markStyle = style(`(${mark})`, {
        color: done
          ? theme.colors.success
          : active
            ? theme.colors.primary
            : theme.colors.textMuted,
        bold: active || done,
      });
      const label = style(` ${step.label}`, {
        color: active ? theme.colors.text : theme.colors.textMuted,
        bold: active,
      });
      return markStyle + label;
    });
    return makeResult(lines.join('\n'), {
      ariaLabel: ariaLabel ?? 'steps',
      role: 'navigation',
    });
  }

  const parts = steps.map((step, i) => {
    const done = i < activeIndex;
    const active = i === activeIndex;
    const mark = done ? '✓' : String(i + 1);
    const node = style(` ${mark} ${step.label} `, {
      color: done || active ? theme.colors.primaryText : theme.colors.textMuted,
      background: done || active ? theme.colors.primary : theme.colors.surface,
      bold: active,
    });
    return node;
  });

  const joiner = style(' → ', { color: theme.colors.border });
  return makeResult(parts.join(joiner), {
    ariaLabel: ariaLabel ?? 'steps',
    role: 'navigation',
  });
}
