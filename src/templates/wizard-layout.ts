import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { HeaderFooterLayout } from './header-footer.js';
import { Stepper, type StepItem } from '../molecules/stepper.js';
import { Button } from '../atoms/button.js';

export interface WizardLayoutProps extends BaseProps {
  title?: string;
  steps: StepItem[];
  activeId: string;
  body: string;
  showActions?: boolean;
  backLabel?: string;
  nextLabel?: string;
  isFirst?: boolean;
  isLast?: boolean;
}

export function WizardLayout(props: WizardLayoutProps): RenderResult {
  const theme = resolveTheme(props);
  const {
    title = 'Wizard',
    steps,
    activeId,
    body,
    showActions = true,
    backLabel = 'Back',
    nextLabel = 'Next',
    isFirst = false,
    isLast = false,
    width = 64,
    ariaLabel,
  } = props;

  const stepper = Stepper({ steps, activeId, theme }).output;
  const actions = showActions
    ? [
        Button({
          label: backLabel,
          variant: 'ghost',
          disabled: isFirst,
          theme,
        }).output,
        '  ',
        Button({
          label: isLast ? 'Finish' : nextLabel,
          variant: 'primary',
          focused: true,
          theme,
        }).output,
      ].join('')
    : '';

  const children = [stepper, '', body, ...(actions ? ['', actions] : [])].join('\n');

  const page = HeaderFooterLayout({
    header: title,
    footer: '← back  → next  |  Esc cancel',
    children,
    width,
    theme,
    ariaLabel: ariaLabel ?? title,
  });

  return makeResult(page.output, {
    ariaLabel: ariaLabel ?? title,
    role: 'region',
  });
}
