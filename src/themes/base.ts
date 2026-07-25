import type { SpacingScale, Theme } from '../core/types.js';
import { BORDER_STYLES } from '../core/borders.js';

export const defaultSpacing: SpacingScale = {
  none: 0,
  xs: 1,
  sm: 2,
  md: 4,
  lg: 6,
  xl: 8,
};

export function createTheme(
  partial: Omit<Theme, 'spacing' | 'borders' | 'focusIndicator' | 'selectionPrefix' | 'bullet' | 'checkbox' | 'radio'> &
    Partial<Pick<Theme, 'spacing' | 'borders' | 'focusIndicator' | 'selectionPrefix' | 'bullet' | 'checkbox' | 'radio'>>,
): Theme {
  const {
    spacing = defaultSpacing,
    borders = BORDER_STYLES,
    focusIndicator = '› ',
    selectionPrefix = '▸ ',
    bullet = '•',
    checkbox = { checked: '[✓]', unchecked: '[ ]' },
    radio = { selected: '(●)', unselected: '( )' },
    ...rest
  } = partial;

  return {
    ...rest,
    spacing,
    borders,
    focusIndicator,
    selectionPrefix,
    bullet,
    checkbox,
    radio,
  };
}
