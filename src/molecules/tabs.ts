import type { BaseProps, RenderResult } from '../core/types.js';
import { resolveTheme, makeResult } from '../core/render.js';
import { style } from '../core/colorize.js';

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface TabsProps extends BaseProps {
  tabs: TabItem[];
  activeId: string;
  panel?: string;
}

export function Tabs(props: TabsProps): RenderResult {
  const theme = resolveTheme(props);
  const { tabs, activeId, panel, width = 48, ariaLabel } = props;

  const tabParts = tabs.map((tab) => {
    const active = tab.id === activeId;
    const label = ` ${tab.label} `;
    if (tab.disabled) {
      return style(label, { color: theme.colors.disabledText, dim: true });
    }
    if (active) {
      return style(label, {
        color: theme.colors.primaryText,
        background: theme.colors.primary,
        bold: true,
      });
    }
    return style(label, { color: theme.colors.textMuted });
  });

  const tabRow = tabParts.join(style('│', { color: theme.colors.border }));
  const underline = style('─'.repeat(width), { color: theme.colors.border });

  const lines = [tabRow, underline];
  if (panel !== undefined) {
    lines.push(panel);
  }

  return makeResult(lines.join('\n'), {
    ariaLabel: ariaLabel ?? 'tabs',
    role: 'tablist',
  });
}
