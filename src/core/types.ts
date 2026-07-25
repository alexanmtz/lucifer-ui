/**
 * Core types for lucifer-ui design system.
 */

/** Semantic color tokens used across components */
export interface ColorTokens {
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  borderFocus: string;
  text: string;
  textMuted: string;
  textInverse: string;
  primary: string;
  primaryText: string;
  secondary: string;
  secondaryText: string;
  accent: string;
  accentText: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  link: string;
  linkHover: string;
  highlight: string;
  disabled: string;
  disabledText: string;
}

/** Spacing scale (character units for terminal) */
export interface SpacingScale {
  none: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

/** Border style characters (box-drawing) */
export interface BorderChars {
  topLeft: string;
  topRight: string;
  bottomLeft: string;
  bottomRight: string;
  horizontal: string;
  vertical: string;
  cross: string;
  tDown: string;
  tUp: string;
  tRight: string;
  tLeft: string;
}

export type BorderStyle = 'single' | 'double' | 'rounded' | 'heavy' | 'none';

export interface ThemeMeta {
  id: string;
  name: string;
  description: string;
  mode: 'dark' | 'light';
}

export interface Theme {
  meta: ThemeMeta;
  colors: ColorTokens;
  spacing: SpacingScale;
  borders: Record<Exclude<BorderStyle, 'none'>, BorderChars>;
  focusIndicator: string;
  selectionPrefix: string;
  bullet: string;
  checkbox: { checked: string; unchecked: string };
  radio: { selected: string; unselected: string };
}

export type ComponentVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'muted'
  | 'ghost';

export type ComponentSize = 'sm' | 'md' | 'lg';

export interface BaseProps {
  /** Theme override (falls back to global theme) */
  theme?: Theme;
  /** Width in columns */
  width?: number;
  /** Accessible label announced to assistive tools */
  ariaLabel?: string;
  /** Whether the component can receive focus */
  focusable?: boolean;
  /** Whether the component is currently focused */
  focused?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Unique id for focus management */
  id?: string;
}

export interface RenderResult {
  /** ANSI-styled string output */
  output: string;
  /** Plain text without ANSI (for tests / a11y) */
  plain: string;
  /** Number of visual lines */
  lines: number;
  /** Accessible name */
  ariaLabel?: string;
  /** Role for accessibility */
  role?: AriaRole;
}

export type AriaRole =
  | 'text'
  | 'button'
  | 'link'
  | 'textbox'
  | 'checkbox'
  | 'radio'
  | 'list'
  | 'listitem'
  | 'menu'
  | 'menuitem'
  | 'tab'
  | 'tablist'
  | 'tabpanel'
  | 'alert'
  | 'progressbar'
  | 'separator'
  | 'navigation'
  | 'region'
  | 'dialog'
  | 'banner'
  | 'contentinfo'
  | 'main'
  | 'complementary';

export interface FocusableNode {
  id: string;
  role: AriaRole;
  label: string;
  disabled?: boolean;
  activate?: () => void;
  href?: string;
}

export type ThemeChangeListener = (theme: Theme) => void;
