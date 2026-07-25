import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
} from './styleguide-data.js';
import type { Story, StoryAction, StoryCategory, StoryContext, StyleguideFrameOptions } from './styleguide-types.js';
import { listThemes } from '../core/theme-manager.js';
import { style } from '../core/colorize.js';
import { HeaderFooterLayout } from '../templates/header-footer.js';
import { Menu } from '../molecules/menu.js';
import { Text } from '../atoms/text.js';
import { Breadcrumb } from '../molecules/breadcrumb.js';
import { CodeBlock } from '../atoms/code-block.js';
import { LogView } from '../molecules/log-view.js';
import { Divider } from '../atoms/divider.js';
import { Badge } from '../atoms/badge.js';
import type { Theme } from '../core/types.js';

export type { StyleguideFrameOptions } from './styleguide-types.js';

function storiesInCategory(all: Story[], cat: StoryCategory): Story[] {
  return all.filter((s) => s.category === cat);
}

export function createStoryContext(options: {
  theme: Theme;
  state: Record<string, unknown>;
  setState: (patch: Record<string, unknown>) => void;
  action: (name: string, args?: Record<string, unknown>) => void;
  actions: readonly StoryAction[];
}): StoryContext {
  return {
    theme: options.theme,
    state: options.state,
    setState: options.setState,
    action: options.action,
    actions: options.actions,
  };
}

/**
 * Pure frame renderer for the styleguide — composed entirely of lucifer-ui components.
 */
export function renderFrame(options: StyleguideFrameOptions): string {
  const {
    category,
    storyIndex,
    stories,
    theme,
    width,
    interactMode,
    storyState,
    actions,
    showCode = true,
    showActions = true,
    version = '0.2.0',
  } = options;

  const catStories = storiesInCategory(stories, category);
  const story = catStories[storyIndex] ?? catStories[0];
  const themes = listThemes();

  const nav = Menu({
    title: 'Components',
    items: catStories.map((s) => ({
      id: s.id,
      label: s.interactive ? `${s.name} ●` : s.name,
    })),
    selectedId: story?.id,
    theme,
    width: 24,
  });

  const catTabs = CATEGORY_ORDER.map((c) => {
    const label = ` ${CATEGORY_LABELS[c]} `;
    if (c === category) {
      return style(label, {
        color: theme.colors.primaryText,
        background: theme.colors.primary,
        bold: true,
      });
    }
    return style(label, { color: theme.colors.textMuted });
  }).join(style(' ', { color: theme.colors.border }));

  const crumb = Breadcrumb({
    items: [
      { id: 'sg', label: 'Styleguide' },
      { id: 'cat', label: CATEGORY_LABELS[category] },
      { id: 'story', label: story?.name ?? '—' },
    ],
    theme,
  }).output;

  const themeBar = style(
    `Theme: ${theme.meta.name} (${theme.meta.mode})  [${themes.map((t) => t.meta.id).join(' · ')}]`,
    { color: theme.colors.textMuted, dim: true },
  );

  const modeBadge = interactMode
    ? Badge({ label: 'INTERACT', variant: 'warning', theme }).output
    : story?.interactive
      ? Badge({ label: 'interactive', variant: 'info', theme }).output
      : Badge({ label: 'static', variant: 'muted', theme }).output;

  const desc = story
    ? Text({ children: story.description, theme, variant: 'muted' }).output
    : '';

  const ctx = createStoryContext({
    theme,
    state: storyState,
    setState: () => {},
    action: () => {},
    actions,
  });

  const preview = story ? story.render(ctx) : 'No story selected';

  const sections: string[] = [
    catTabs,
    crumb,
    themeBar,
    modeBadge,
    '',
    nav.output,
    '',
    Divider({ width: Math.min(width, 72), theme }).output,
    desc,
    '',
    preview,
  ];

  if (showCode && story?.code) {
    sections.push(
      '',
      Divider({ label: 'code', width: Math.min(width, 72), theme }).output,
      CodeBlock({
        code: story.code,
        title: 'Usage',
        width: Math.min(width, 72),
        theme,
      }).output,
    );
  }

  if (showActions) {
    const entries = actions.slice(-8).map((a, i) => ({
      id: String(i),
      level: 'action' as const,
      message: a.args
        ? `${a.name}  ${JSON.stringify(a.args)}`
        : a.name,
    }));
    sections.push(
      '',
      Divider({ label: 'actions', width: Math.min(width, 72), theme }).output,
      LogView({
        title: 'Actions',
        entries:
          entries.length > 0
            ? entries
            : [{ level: 'debug', message: '(interact to log actions)' }],
        maxEntries: 8,
        width: Math.min(width, 72),
        theme,
      }).output,
    );
  }

  const footer = interactMode
    ? 'INTERACT  type/arrows · Enter activate · Esc exit interact'
    : '↑↓ stories  ←→ categories  i interact  t theme  c/a panels  q quit';

  return HeaderFooterLayout({
    headerLeft: '◆ lucifer-ui',
    header: 'STYLEGUIDE',
    headerRight: `v${version}`,
    footer,
    children: sections.join('\n'),
    width: Math.min(width, 80),
    theme,
  }).output;
}

export { storiesInCategory };
